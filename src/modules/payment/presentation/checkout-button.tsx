"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Building2,
  CheckCircle2,
  CreditCard,
  Loader2,
  QrCode,
  ShieldCheck,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useSupabaseAuth } from "@/modules/auth/presentation/use-supabase-auth";
import type { ProductId } from "@/modules/payment/domain/products";
import { APP_ROUTES } from "@/shared/constants/app";
import { toast } from "@/shared/stores/toast-store";

interface ManjoBankItem {
  bank_code: string;
  bank_name: string;
  va_type?: string[];
}

const FALLBACK_BANKS: ManjoBankItem[] = [
  { bank_code: "BMRI", bank_name: "Bank Mandiri" },
  { bank_code: "BRIN", bank_name: "Bank Rakyat Indonesia (BRI)" },
  { bank_code: "BNIA", bank_name: "Bank CIMB Niaga" },
  { bank_code: "BBBA", bank_name: "Bank Permata" },
  { bank_code: "BSYI", bank_name: "Bank Syariah Indonesia (BSI)" },
];

interface CheckoutButtonProps {
  productId: ProductId;
  productName?: string;
  amountDisplay?: string;
  voucherCode?: string;
  disabled?: boolean;
  className?: string;
  variant?: "default" | "secondary" | "outline";
  children?: React.ReactNode;
}

export function CheckoutButton({
  productId,
  productName = "Paket Belajar",
  amountDisplay,
  voucherCode,
  disabled = false,
  className,
  variant = "default",
  children,
}: CheckoutButtonProps) {
  const router = useRouter();
  const { user, isLoading: isAuthLoading } = useSupabaseAuth();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [channel, setChannel] = useState<"va" | "qris">("va");
  const [selectedBank, setSelectedBank] = useState<string>("BMRI");
  const [customerPhone, setCustomerPhone] = useState<string>("");

  const [banks, setBanks] = useState<ManjoBankItem[]>(FALLBACK_BANKS);
  const [vaConfigured, setVaConfigured] = useState(true);
  const [qrisConfigured, setQrisConfigured] = useState(false);
  const [envMode, setEnvMode] = useState<"uat" | "production">("uat");

  // Muat konfigurasi channel & daftar bank Manjo saat modal dibuka
  useEffect(() => {
    if (!isModalOpen) return;
    let active = true;

    fetch("/api/payment/manjo/banks")
      .then((res) => res.json())
      .then(
        (data: {
          environment?: "uat" | "production";
          vaConfigured?: boolean;
          qrisConfigured?: boolean;
          banks?: ManjoBankItem[];
        }) => {
          if (!active) return;
          if (data.environment) setEnvMode(data.environment);
          if (typeof data.vaConfigured === "boolean") {
            setVaConfigured(data.vaConfigured);
          }
          if (typeof data.qrisConfigured === "boolean") {
            setQrisConfigured(data.qrisConfigured);
          }
          if (Array.isArray(data.banks) && data.banks.length > 0) {
            setBanks(data.banks);
            if (!data.banks.some((b) => b.bank_code === selectedBank)) {
              setSelectedBank(data.banks[0].bank_code);
            }
          }
        },
      )
      .catch(() => {
        // Tetap gunakan FALLBACK_BANKS
      });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isSubmitting) {
        setIsModalOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      active = false;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isModalOpen, isSubmitting, selectedBank]);

  const submitOrder = useCallback(
    async (chosenChannel: "va" | "qris", chosenBank?: string) => {
      setIsSubmitting(true);
      try {
        const res = await fetch("/api/payment/create", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            productId,
            paymentChannel: chosenChannel,
            ...(chosenChannel === "va" ? { bankCode: chosenBank ?? selectedBank } : {}),
            ...(customerPhone.trim() ? { customerPhone: customerPhone.trim() } : {}),
            ...(voucherCode ? { voucherCode } : {}),
          }),
        });

        const data = (await res.json()) as {
          orderId?: string;
          payUrl?: string;
          freeActivation?: boolean;
          error?: string;
        };

        if (!res.ok) {
          throw new Error(
            data.error ?? "Gagal memproses transaksi Manjo. Silakan coba lagi.",
          );
        }

        if (data.freeActivation) {
          toast.success(
            `Kode promo 100% berhasil! Akses ${productName} langsung aktif.`,
          );
          setIsModalOpen(false);
          router.push(
            `/payment/finish?order_id=${encodeURIComponent(data.orderId ?? "")}`,
          );
          return;
        }

        if (!data.payUrl) {
          throw new Error("URL halaman pembayaran tidak tersedia.");
        }

        toast.success("Instruksi pembayaran berhasil dibuat.");
        setIsModalOpen(false);
        router.push(data.payUrl);
      } catch (err) {
        const msg =
          err instanceof Error ? err.message : "Terjadi kesalahan sistem.";
        toast.error(msg);
      } finally {
        setIsSubmitting(false);
      }
    },
    [productId, productName, voucherCode, selectedBank, customerPhone, router],
  );

  const handleOpenCheckout = useCallback(() => {
    if (isAuthLoading) return;
    if (!user) {
      toast.info(
        "Silakan masuk atau daftar akun terlebih dahulu untuk melanjutkan pembayaran.",
      );
      router.push(
        `${APP_ROUTES.login}?next=${encodeURIComponent(window.location.pathname)}`,
      );
      return;
    }

    // Jika nominal sudah Rp 0 (voucher 100%), langsung aktivasi tanpa pilih bank
    if (amountDisplay === "Rp 0" || amountDisplay === "GRATIS") {
      void submitOrder("va");
      return;
    }

    setIsModalOpen(true);
  }, [isAuthLoading, user, router, amountDisplay, submitOrder]);

  return (
    <>
      <Button
        type="button"
        onClick={handleOpenCheckout}
        disabled={disabled || isSubmitting || isAuthLoading}
        variant={variant}
        className={cn("gap-2 font-semibold", className)}
      >
        {isSubmitting && !isModalOpen ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden />
            <span>Memproses...</span>
          </>
        ) : (
          <>
            <CreditCard className="size-4" aria-hidden />
            {children ?? (
              <span>
                Beli Sekarang {amountDisplay ? `• ${amountDisplay}` : ""}
              </span>
            )}
          </>
        )}
      </Button>

      {/* Modal Pemilihan Metode Pembayaran Manjo */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="manjo-checkout-title"
          onClick={() => {
            if (!isSubmitting) setIsModalOpen(false);
          }}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Modal */}
            <div className="flex items-start justify-between border-b border-slate-100 px-6 py-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3
                    id="manjo-checkout-title"
                    className="text-base font-bold text-slate-950"
                  >
                    Pilih Metode Pembayaran
                  </h3>
                  {envMode === "uat" && (
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-800">
                      UAT
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs text-slate-500">
                  {productName}{" "}
                  {amountDisplay ? (
                    <strong className="text-slate-800">• {amountDisplay}</strong>
                  ) : null}
                </p>
              </div>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => setIsModalOpen(false)}
                aria-label="Tutup modal pembayaran"
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Body Modal */}
            <div className="space-y-5 px-6 py-5">
              {/* Pilihan Channel: Virtual Account vs QRIS */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setChannel("va")}
                  className={cn(
                    "flex flex-col items-start gap-1.5 rounded-xl border-2 p-3.5 text-left transition",
                    channel === "va"
                      ? "border-blue-600 bg-blue-50/60"
                      : "border-slate-200 bg-white hover:border-slate-300",
                  )}
                >
                  <div className="flex w-full items-center justify-between">
                    <Building2
                      className={cn(
                        "size-5",
                        channel === "va" ? "text-blue-600" : "text-slate-500",
                      )}
                      aria-hidden
                    />
                    {vaConfigured && (
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                        Aktif
                      </span>
                    )}
                  </div>
                  <span className="text-sm font-bold text-slate-900">
                    Virtual Account
                  </span>
                  <span className="text-[11px] text-slate-500">
                    Mandiri, BRI, CIMB, Permata, BSI
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setChannel("qris")}
                  className={cn(
                    "flex flex-col items-start gap-1.5 rounded-xl border-2 p-3.5 text-left transition",
                    channel === "qris"
                      ? "border-blue-600 bg-blue-50/60"
                      : "border-slate-200 bg-white hover:border-slate-300",
                  )}
                >
                  <div className="flex w-full items-center justify-between">
                    <QrCode
                      className={cn(
                        "size-5",
                        channel === "qris" ? "text-blue-600" : "text-slate-500",
                      )}
                      aria-hidden
                    />
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[10px] font-bold",
                        qrisConfigured
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-slate-100 text-slate-500",
                      )}
                    >
                      {qrisConfigured ? "Aktif" : "Segera"}
                    </span>
                  </div>
                  <span className="text-sm font-bold text-slate-900">QRIS</span>
                  <span className="text-[11px] text-slate-500">
                    Scan E-Wallet &amp; m-Banking
                  </span>
                </button>
              </div>

              {/* Detail Channel: Bank VA */}
              {channel === "va" ? (
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Pilih Bank Virtual Account (Dynamic Close Amount)
                  </p>
                  <div className="grid gap-2">
                    {banks.map((bank) => {
                      const isSelected = selectedBank === bank.bank_code;
                      return (
                        <button
                          key={bank.bank_code}
                          type="button"
                          onClick={() => setSelectedBank(bank.bank_code)}
                          className={cn(
                            "flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition",
                            isSelected
                              ? "border-blue-600 bg-blue-50/70 ring-1 ring-blue-600/20"
                              : "border-slate-200 bg-white hover:bg-slate-50",
                          )}
                        >
                          <div className="flex items-center gap-3">
                            <span className="inline-flex w-14 items-center justify-center rounded-lg bg-slate-100 px-2 py-1 font-mono text-[11px] font-bold text-slate-700">
                              {bank.bank_code}
                            </span>
                            <span className="text-sm font-semibold text-slate-900">
                              {bank.bank_name}
                            </span>
                          </div>
                          {isSelected && (
                            <CheckCircle2
                              className="size-4 shrink-0 text-blue-600"
                              aria-hidden
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <div>
                    <label
                      htmlFor="manjo-va-phone"
                      className="block text-xs font-medium text-slate-600"
                    >
                      Nomor HP / WhatsApp (Opsional)
                    </label>
                    <input
                      id="manjo-va-phone"
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="Contoh: 08123456789"
                      className="mt-1 h-10 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-xs leading-relaxed text-slate-600">
                  {qrisConfigured ? (
                    <p>
                      Kode <strong>QRIS dinamis</strong> dengan nominal tepat akan
                      dibuat otomatis oleh Manjo. Anda tinggal memindai kode QR
                      menggunakan BCA Mobile, Livin&apos;, BRImo, GoPay, OVO, DANA,
                      atau ShopeePay.
                    </p>
                  ) : (
                    <p className="text-amber-800">
                      Kredensial <strong>Manjo QRIS SNAP</strong> (Client Key,
                      Client Secret, Partner ID, Merchant ID) belum diisi di server
                      UAT. Silakan gunakan metode <strong>Virtual Account</strong>{" "}
                      atau lengkapi kredensial QRIS di file environment.
                    </p>
                  )}
                </div>
              )}

              <div className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-[11px] text-slate-500">
                <ShieldCheck className="size-4 shrink-0 text-emerald-600" aria-hidden />
                <span>
                  Pembayaran diproses aman oleh <strong>Manjo Payment Gateway</strong>.
                  Nominal dikunci otomatis sesuai tagihan.
                </span>
              </div>
            </div>

            {/* Footer Modal */}
            <div className="flex items-center justify-end gap-2.5 border-t border-slate-100 bg-slate-50/60 px-6 py-4">
              <Button
                type="button"
                variant="outline"
                disabled={isSubmitting}
                onClick={() => setIsModalOpen(false)}
                className="border-slate-200 text-xs text-slate-700"
              >
                Batal
              </Button>
              <Button
                type="button"
                disabled={
                  isSubmitting || (channel === "qris" && !qrisConfigured)
                }
                onClick={() => void submitOrder(channel, selectedBank)}
                className="gap-2 bg-blue-600 text-xs font-semibold text-white hover:bg-blue-700"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden />
                    <span>Membuat Tagihan...</span>
                  </>
                ) : (
                  <span>
                    Buat {channel === "va" ? "Nomor VA" : "Kode QRIS"} Sekarang
                  </span>
                )}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
