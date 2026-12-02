import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { isManjoQrisConfigured, queryManjoQrisStatus } from "@/lib/manjo";
import { isAdminRole } from "@/modules/admin/domain/types";
import { mapManjoQrisStatus } from "@/modules/payment/domain/status";
import {
  activateSubscription,
  getOrderByOrderId,
  updateOrderByOrderId,
} from "@/modules/payment/infrastructure/order-repository";
import { incrementVoucherUsageInDb } from "@/modules/payment/infrastructure/voucher-repository.server";

export const dynamic = "force-dynamic";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ orderId: string }> },
) {
  try {
    const { orderId } = await context.params;

    const cookieStore = await cookies();
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll: () => cookieStore.getAll(),
          setAll: (toSet) =>
            toSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            ),
        },
      },
    );

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const order = await getOrderByOrderId(orderId);
    if (!order) {
      return NextResponse.json(
        { error: "Pesanan tidak ditemukan." },
        { status: 404 },
      );
    }

    // Cek kepemilikan order (atau admin)
    if (order.user_id !== user.id) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .maybeSingle<{ role?: string | null }>();
      if (!isAdminRole(profile?.role)) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
      }
    }

    const meta = (order.metadata ?? {}) as Record<string, unknown>;
    let currentStatus = order.status;
    let currentPaidAt = order.paid_at ?? null;
    const expiredAt =
      order.expired_at ??
      (typeof meta.expired_date === "string" ? meta.expired_date : null);

    // Jika pending & QRIS & diminta force refresh (atau polling), sinkronisasi ke Manjo QRIS Query API
    const shouldQueryGateway =
      req.nextUrl.searchParams.get("sync") === "1" ||
      req.nextUrl.searchParams.get("sync") === "true";

    if (
      currentStatus === "pending" &&
      shouldQueryGateway &&
      meta.channel === "qris" &&
      isManjoQrisConfigured() &&
      typeof meta.reference_no === "string" &&
      meta.reference_no
    ) {
      try {
        const qRes = await queryManjoQrisStatus({
          originalReferenceNo: meta.reference_no,
          originalPartnerReferenceNo: order.order_id,
          originalExternalId:
            typeof meta.external_id === "string" ? meta.external_id : undefined,
        });
        const mapped = mapManjoQrisStatus(
          qRes.latestTransactionStatus,
          qRes.transactionStatusDesc,
          "query",
        );

        if (mapped !== currentStatus) {
          const paidIso =
            mapped === "paid"
              ? qRes.paidTime ?? new Date().toISOString()
              : undefined;

          await updateOrderByOrderId(order.order_id, {
            status: mapped,
            midtrans_status: `${qRes.latestTransactionStatus}:${qRes.transactionStatusDesc}`,
            ...(paidIso ? { paid_at: paidIso } : {}),
          });

          if (mapped === "paid") {
            await activateSubscription(
              order.user_id,
              order.order_id,
              order.product_id,
            );
            if (order.voucher_code) {
              await incrementVoucherUsageInDb(order.voucher_code);
            }
            currentPaidAt = paidIso ?? new Date().toISOString();
          }

          currentStatus = mapped;
        }
      } catch (err) {
        console.warn("[/api/payment/status] QRIS query warning:", err);
      }
    }

    // Tandai expired jika melewati batas waktu
    if (
      currentStatus === "pending" &&
      expiredAt &&
      Date.now() > new Date(expiredAt).getTime()
    ) {
      await updateOrderByOrderId(order.order_id, {
        status: "expired",
        midtrans_status: "Expired",
      });
      currentStatus = "expired";
    }

    return NextResponse.json({
      orderId: order.order_id,
      productId: order.product_id,
      productName: order.product_name,
      amount: order.amount,
      status: currentStatus,
      paymentMethod: order.payment_method ?? null,
      paidAt: currentPaidAt,
      expiredAt,
      channel: meta.channel === "qris" ? "qris" : "va",
      va:
        meta.channel === "va"
          ? {
              trxId: String(meta.trx_id ?? order.midtrans_transaction_id ?? ""),
              bankCode: String(meta.bank_code ?? ""),
              bankName: String(meta.bank_name ?? ""),
              virtualAccountNo: String(meta.virtual_account_no ?? ""),
              vaType: String(meta.va_type ?? "DYNAMIC"),
            }
          : null,
      qris:
        meta.channel === "qris"
          ? {
              referenceNo: String(
                meta.reference_no ?? order.midtrans_transaction_id ?? "",
              ),
              qrContent: String(meta.qr_content ?? ""),
              qrImage: typeof meta.qr_image === "string" ? meta.qr_image : null,
              merchantName: String(meta.merchant_name ?? "Wiyata Edu"),
            }
          : null,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Internal error";
    console.error("[/api/payment/status]", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

