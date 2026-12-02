import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { WhatsappFloatingButton } from "@/components/layout/whatsapp-floating-button";
import { Button } from "@/components/ui/button";
import { isManjoProduction } from "@/lib/manjo";
import { isAdminRole } from "@/modules/admin/domain/types";
import { getAuthenticatedUser } from "@/modules/auth/infrastructure/profile-repository.server";
import { getOrderByOrderId } from "@/modules/payment/infrastructure/order-repository";
import {
  ManjoPaymentClient,
  type ManjoPaymentViewData,
} from "@/modules/payment/presentation/manjo-payment-client";
import { APP_ROUTES } from "@/shared/constants/app";
import { createSupabaseServerClient } from "@/shared/supabase/server";

export const dynamic = "force-dynamic";

interface PayPageProps {
  params: Promise<{ orderId: string }>;
}

export default async function ManjoPayPage({ params }: PayPageProps) {
  const { orderId } = await params;
  const user = await getAuthenticatedUser();

  if (!user) {
    redirect(
      `${APP_ROUTES.login}?next=${encodeURIComponent(`/payment/pay/${orderId}`)}`,
    );
  }

  const order = await getOrderByOrderId(orderId);
  if (!order) {
    redirect(`/payment/error?order_id=${encodeURIComponent(orderId)}`);
  }

  // Cek kepemilikan atau admin
  if (order.user_id !== user.id) {
    const supabase = await createSupabaseServerClient();
    const { data: profile } = supabase
      ? await supabase
          .from("profiles")
          .select("role")
          .eq("id", user.id)
          .maybeSingle<{ role?: string | null }>()
      : { data: null };

    if (!isAdminRole(profile?.role)) {
      redirect(APP_ROUTES.account);
    }
  }

  if (order.status === "paid") {
    redirect(`/payment/finish?order_id=${encodeURIComponent(order.order_id)}`);
  }

  const meta = (order.metadata ?? {}) as Record<string, unknown>;
  const channel: "va" | "qris" =
    meta.channel === "qris" || order.payment_method === "manjo_qris"
      ? "qris"
      : "va";

  const initialData: ManjoPaymentViewData = {
    orderId: order.order_id,
    productName: order.product_name,
    amount: order.amount,
    status: order.status,
    expiredAt:
      order.expired_at ??
      (typeof meta.expired_date === "string" ? meta.expired_date : null),
    channel,
    va:
      channel === "va"
        ? {
            trxId: String(meta.trx_id ?? order.midtrans_transaction_id ?? ""),
            bankCode: String(meta.bank_code ?? ""),
            bankName: String(meta.bank_name ?? "Virtual Account"),
            virtualAccountNo: String(meta.virtual_account_no ?? ""),
            vaType: String(meta.va_type ?? "DYNAMIC"),
          }
        : null,
    qris:
      channel === "qris"
        ? {
            referenceNo: String(
              meta.reference_no ?? order.midtrans_transaction_id ?? "",
            ),
            qrContent: String(meta.qr_content ?? ""),
            qrImage: typeof meta.qr_image === "string" ? meta.qr_image : null,
            merchantName: String(meta.merchant_name ?? "Wiyata Edu"),
          }
        : null,
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#f8fbff] text-slate-950">
      <SiteHeader />

      <main className="flex flex-1 flex-col items-center justify-center px-4 py-12 sm:px-6">
        <div className="mb-4 w-full max-w-xl">
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="-ml-2 text-blue-700 hover:bg-blue-50"
          >
            <Link href={APP_ROUTES.pricing}>
              <ArrowLeft className="size-4" aria-hidden />
              Kembali ke Pilihan Paket
            </Link>
          </Button>
        </div>

        <ManjoPaymentClient
          initialData={initialData}
          isUat={!isManjoProduction()}
        />
      </main>

      <SiteFooter />
      <WhatsappFloatingButton
        label="Bantuan Pembayaran"
        message={`Halo CS Wiyata Edu, saya butuh bantuan pembayaran Manjo untuk Order ID ${order.order_id}.`}
      />
    </div>
  );
}

