import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import {
  createManjoDynamicVa,
  createManjoQrisMpm,
  isManjoQrisConfigured,
  isManjoVaConfigured,
} from "@/lib/manjo";
import { getProduct } from "@/modules/payment/domain/products";
import {
  activateSubscription,
  createOrder,
  hasActiveSubscription,
} from "@/modules/payment/infrastructure/order-repository";
import {
  incrementVoucherUsageInDb,
  validateVoucherInDb,
} from "@/modules/payment/infrastructure/voucher-repository.server";

export const dynamic = "force-dynamic";

function resolveAppOrigin(req: NextRequest): string {
  const configured = process.env.NEXT_PUBLIC_APP_URL?.trim().replace(/\/+$/, "");
  if (configured) return configured;
  return req.nextUrl.origin;
}

function parseManjoQrisExpireDate(raw: string | null, fallbackSec: number): string {
  // Format Manjo: yyyyMMddHHmmss (WIB +07:00)
  if (raw && /^\d{14}$/.test(raw)) {
    const yyyy = raw.slice(0, 4);
    const mm = raw.slice(4, 6);
    const dd = raw.slice(6, 8);
    const hh = raw.slice(8, 10);
    const mi = raw.slice(10, 12);
    const ss = raw.slice(12, 14);
    const parsed = new Date(`${yyyy}-${mm}-${dd}T${hh}:${mi}:${ss}+07:00`);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toISOString();
    }
  }
  return new Date(Date.now() + fallbackSec * 1000).toISOString();
}

export async function POST(req: NextRequest) {
  try {
    // ── 1. Auth Supabase ───────────────────────────────────────────────────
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

    // ── 2. Validasi body & produk ──────────────────────────────────────────
    const body = (await req.json()) as {
      productId?: unknown;
      voucherCode?: unknown;
      paymentChannel?: unknown;
      bankCode?: unknown;
      customerPhone?: unknown;
    };

    const productId = typeof body.productId === "string" ? body.productId : "";
    const rawVoucherCode =
      typeof body.voucherCode === "string" ? body.voucherCode.trim() : "";
    const paymentChannel =
      body.paymentChannel === "qris" ? "qris" : "va";
    const bankCode =
      typeof body.bankCode === "string" && body.bankCode.trim()
        ? body.bankCode.trim().toUpperCase()
        : "BMRI";
    const customerPhone =
      typeof body.customerPhone === "string" ? body.customerPhone.trim() : "";

    const product = getProduct(productId);
    if (!product) {
      return NextResponse.json({ error: "Produk tidak ditemukan." }, { status: 400 });
    }

    // ── 3. Cek apakah sudah memiliki akses ─────────────────────────────────
    const alreadyOwned = await hasActiveSubscription(user.id, productId);
    if (alreadyOwned) {
      return NextResponse.json(
        { error: "Kamu sudah memiliki akses ke produk ini." },
        { status: 409 },
      );
    }

    // ── 4. Validasi kode promo (opsional) ──────────────────────────────────
    let finalAmount = product.price;
    let discountAmount = 0;
    let appliedVoucherCode: string | null = null;

    if (rawVoucherCode) {
      const voucherRes = await validateVoucherInDb(rawVoucherCode, product.id);
      if (!voucherRes.valid) {
        return NextResponse.json({ error: voucherRes.error }, { status: 400 });
      }
      finalAmount = voucherRes.finalPrice;
      discountAmount = voucherRes.discountAmount;
      appliedVoucherCode = voucherRes.code;
    }

    const timestamp = Date.now();
    const orderId = `WA-${productId.toUpperCase()}-${user.id.slice(0, 8)}-${timestamp}`;

    // ── 4b. Aktivasi instan bila diskon 100% (finalAmount === 0) ───────────
    if (finalAmount === 0 && appliedVoucherCode) {
      await createOrder({
        user_id: user.id,
        order_id: orderId,
        product_id: product.id,
        product_name: product.name,
        amount: 0,
        original_amount: product.price,
        discount_amount: discountAmount,
        voucher_code: appliedVoucherCode,
        status: "paid",
        payment_method: "voucher_100",
        midtrans_status: "free_voucher",
        paid_at: new Date().toISOString(),
        metadata: {
          gateway: "voucher",
          user_email: user.email ?? "",
          free_via_voucher: true,
        },
      });

      await activateSubscription(user.id, orderId, product.id);
      await incrementVoucherUsageInDb(appliedVoucherCode);

      return NextResponse.json({ freeActivation: true, orderId });
    }

    const customerName =
      (user.user_metadata?.full_name as string | undefined)?.trim() ||
      user.email?.split("@")[0] ||
      "Siswa Wiyata Edu";

    const appOrigin = resolveAppOrigin(req);

    // ── 5A. Jalur Pembayaran: Manjo Virtual Account (Dynamic Close Amount) ─
    if (paymentChannel === "va") {
      if (!isManjoVaConfigured()) {
        return NextResponse.json(
          {
            error:
              "Manjo Virtual Account belum dikonfigurasi. Pastikan MANJO_VA_API_KEY dan MANJO_VA_BASE_URL sudah diisi.",
          },
          { status: 503 },
        );
      }

      const callbackUrl = `${appOrigin}/api/payment/manjo/va-callback`;
      const vaRes = await createManjoDynamicVa({
        amount: finalAmount,
        bankCode,
        customerName,
        accountEmail: user.email ?? undefined,
        accountPhone: customerPhone || undefined,
        callbackUrl,
        expiryHours: 24,
      });

      await createOrder({
        user_id: user.id,
        order_id: orderId,
        product_id: product.id,
        product_name: product.name,
        amount: finalAmount,
        ...(appliedVoucherCode
          ? {
              original_amount: product.price,
              discount_amount: discountAmount,
              voucher_code: appliedVoucherCode,
            }
          : {}),
        status: "pending",
        payment_method: `manjo_va_${vaRes.bankCode.toLowerCase()}`,
        midtrans_transaction_id: vaRes.trxId,
        midtrans_status: vaRes.status,
        expired_at: vaRes.expiredDate,
        metadata: {
          gateway: "manjo",
          channel: "va",
          trx_id: vaRes.trxId,
          va_type: vaRes.type,
          bank_code: vaRes.bankCode,
          bank_name: vaRes.bankName,
          virtual_account_no: vaRes.virtualAccountNo,
          expired_date: vaRes.expiredDate,
          callback_url: vaRes.callbackUrl,
          customer_name: customerName,
          user_email: user.email ?? "",
        },
      });

      return NextResponse.json({
        orderId,
        channel: "va",
        payUrl: `/payment/pay/${encodeURIComponent(orderId)}`,
        trxId: vaRes.trxId,
        bankCode: vaRes.bankCode,
        bankName: vaRes.bankName,
        virtualAccountNo: vaRes.virtualAccountNo,
        amount: finalAmount,
        expiredAt: vaRes.expiredDate,
      });
    }

    // ── 5B. Jalur Pembayaran: Manjo QRIS MPM (SNAP BI) ─────────────────────
    if (!isManjoQrisConfigured()) {
      return NextResponse.json(
        {
          error:
            "Manjo QRIS SNAP belum aktif. Lengkapi MANJO_QRIS_CLIENT_KEY, MANJO_QRIS_CLIENT_SECRET, MANJO_QRIS_PARTNER_ID, dan MANJO_QRIS_MERCHANT_ID terlebih dahulu.",
        },
        { status: 503 },
      );
    }

    const qrisRes = await createManjoQrisMpm({
      partnerReferenceNo: orderId,
      amount: finalAmount,
      prodDesc: `${product.name} - Wiyata Edu`,
      validityPeriodSeconds: 3600,
    });

    const expiredAtIso = parseManjoQrisExpireDate(
      qrisRes.expireDate,
      qrisRes.expiryDurationSeconds,
    );

    await createOrder({
      user_id: user.id,
      order_id: orderId,
      product_id: product.id,
      product_name: product.name,
      amount: finalAmount,
      ...(appliedVoucherCode
        ? {
            original_amount: product.price,
            discount_amount: discountAmount,
            voucher_code: appliedVoucherCode,
          }
        : {}),
      status: "pending",
      payment_method: "manjo_qris",
      midtrans_transaction_id: qrisRes.referenceNo || orderId,
      midtrans_status: "Pending",
      expired_at: expiredAtIso,
      metadata: {
        gateway: "manjo",
        channel: "qris",
        trx_id: qrisRes.referenceNo,
        reference_no: qrisRes.referenceNo,
        partner_reference_no: qrisRes.partnerReferenceNo,
        external_id: qrisRes.externalId,
        qr_content: qrisRes.qrContent,
        qr_url: qrisRes.qrUrl,
        qr_image: qrisRes.qrImage,
        merchant_name: qrisRes.merchantName,
        expired_date: expiredAtIso,
        customer_name: customerName,
        user_email: user.email ?? "",
      },
    });

    return NextResponse.json({
      orderId,
      channel: "qris",
      payUrl: `/payment/pay/${encodeURIComponent(orderId)}`,
      referenceNo: qrisRes.referenceNo,
      qrContent: qrisRes.qrContent,
      qrImage: qrisRes.qrImage,
      amount: finalAmount,
      expiredAt: expiredAtIso,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Internal error";
    console.error("[/api/payment/create]", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

