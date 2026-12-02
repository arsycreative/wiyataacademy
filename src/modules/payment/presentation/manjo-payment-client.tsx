"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import QRCode from "qrcode";
import {
  AlertCircle,
  Building2,
  Check,
  Clock,
  Copy,
  Download,
  Loader2,
  QrCode,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { APP_ROUTES } from "@/shared/constants/app";
import { toast } from "@/shared/stores/toast-store";

export interface ManjoPaymentViewData {
  orderId: string;
  productName: string;
  amount: number;
  status: string;
  expiredAt: string | null;
  channel: "va" | "qris";
  va: {
    trxId: string;
    bankCode: string;
    bankName: string;
    virtualAccountNo: string;
    vaType: string;
  } | null;
  qris: {
    referenceNo: string;
    qrContent: string;
    qrImage: string | null;
    merchantName: string;
  } | null;
}

interface ManjoPaymentClientProps {
  initialData: ManjoPaymentViewData;
  isUat: boolean;
}

function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

function formatCountdown(msLeft: number): string {
  if (msLeft <= 0) return "00:00:00";
  const totalSec = Math.floor(msLeft / 1000);
  const hours = Math.floor(totalSec / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return [hours, minutes, seconds]
    .map((v) => String(v).padStart(2, "0"))
    .join(":");
}

export function ManjoPaymentClient({
  initialData,
  isUat,
}: ManjoPaymentClientProps) {
  const router = useRouter();
  const [data, setData] = useState<ManjoPaymentViewData>(initialData);
  const [isChecking, setIsChecking] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [generatedQrDataUrl, setGeneratedQrDataUrl] = useState<string | null>(
    null,
  );
  const qrDataUrl =
    data.qris?.qrImage && data.qris.qrImage.startsWith("data:image")
      ? data.qris.qrImage
      : generatedQrDataUrl;
  const [msLeft, setMsLeft] = useState<number>(() => {
    if (!initialData.expiredAt) return 0;
    return Math.max(0, new Date(initialData.expiredAt).getTime() - Date.now());
  });

  // Render QRIS string menjadi gambar QR siap scan di browser
  useEffect(() => {
    if (data.channel !== "qris" || !data.qris?.qrContent) return;
    if (data.qris.qrImage && data.qris.qrImage.startsWith("data:image")) {
      return;
    }

    let mounted = true;
    QRCode.toDataURL(data.qris.qrContent, {
      width: 280,
      margin: 2,
      color: { dark: "#0f172a", light: "#ffffff" },
    })
      .then((url) => {
        if (mounted) setGeneratedQrDataUrl(url);
      })
      .catch(() => {
        // Fallback tampilkan raw string
      });

    return () => {
      mounted = false;
    };
  }, [data.channel, data.qris?.qrContent, data.qris?.qrImage]);

  // Hitung mundur batas waktu pembayaran
  useEffect(() => {
    if (!data.expiredAt || data.status !== "pending") return;
    const expiryMs = new Date(data.expiredAt).getTime();

    const tick = () => {
      setMsLeft(Math.max(0, expiryMs - Date.now()));
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [data.expiredAt, data.status]);

  const checkStatus = useCallback(
    async (manual = false) => {
      if (manual) setIsChecking(true);
      try {
        const res = await fetch(
          `/api/payment/status/${encodeURIComponent(data.orderId)}?sync=1`,
          { cache: "no-store" },
        );
        if (!res.ok) return;
        const fresh = (await res.json()) as Partial<ManjoPaymentViewData>;
        if (!fresh.status) return;

        setData((prev) => ({
          ...prev,
          status: fresh.status ?? prev.status,
        }));

        if (fresh.status === "paid") {
          toast.success(
            `Pembayaran terverifikasi! Akses ${data.productName} telah aktif.`,
          );
          router.replace(
            `/payment/finish?order_id=${encodeURIComponent(data.orderId)}`,
          );
          return;
        }

        if (
          fresh.status === "failed" ||
          fresh.status === "cancelled" ||
          fresh.status === "expired"
        ) {
          if (manual) {
            toast.error(`Status pembayaran: ${fresh.status}.`);
          }
          router.replace(
            `/payment/error?order_id=${encodeURIComponent(data.orderId)}`,
          );
          return;
        }

        if (manual) {
          toast.info("Pembayaran masih menunggu pelunasan.");
        }
      } catch {
        if (manual) {
          toast.error("Gagal memeriksa status pembayaran.");
        }
      } finally {
        if (manual) setIsChecking(false);
      }
    },
    [data.orderId, data.productName, router],
  );

  // Auto-polling status setiap 5 detik saat status masih pending
  useEffect(() => {
    if (data.status === "paid") {
      router.replace(
        `/payment/finish?order_id=${encodeURIComponent(data.orderId)}`,
      );
      return;
    }
    if (data.status !== "pending") return;

    const timer = window.setInterval(() => {
      void checkStatus(false);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [data.status, data.orderId, checkStatus, router]);

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      toast.success(`${label} berhasil disalin.`);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      toast.error("Gagal menyalin ke clipboard.");
    }
  };

  return (
    <div className="w-full max-w-xl rounded-2xl border border-blue-100 bg-white p-6 shadow-xl shadow-blue-500/5 sm:p-8">
      {/* Header Status */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-5">
        <div className="flex items-center gap-2.5">
          <div className="flex size-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            {data.channel === "va" ? (
              <Building2 className="size-5" aria-hidden />
            ) : (
              <QrCode className="size-5" aria-hidden />
            )}
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              {data.channel === "va"
                ? "Manjo Virtual Account"
                : "Manjo QRIS MPM"}
            </p>
            <h1 className="text-lg font-bold text-slate-950">
              Selesaikan Pembayaran
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {isUat && (
            <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-bold text-amber-800">
              Mode UAT
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
            <Clock className="size-3.5" aria-hidden />
            {data.expiredAt ? formatCountdown(msLeft) : "Menunggu"}
          </span>
        </div>
      </div>

      {/* Ringkasan Paket & Nominal */}
      <div className="mt-5 rounded-xl border border-slate-100 bg-slate-50/80 p-4">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>Order ID</span>
          <span className="font-mono font-semibold text-slate-800">
            {data.orderId}
          </span>
        </div>
        <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
          <span>Paket Belajar</span>
          <span className="font-semibold text-slate-900">{data.productName}</span>
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-slate-200/70 pt-3">
          <span className="text-xs font-semibold text-slate-600">
            Total Tagihan (Nominal Tetap)
          </span>
          <div className="flex items-center gap-2">
            <span className="text-lg font-extrabold text-blue-700">
              {formatRupiah(data.amount)}
            </span>
            <button
              type="button"
              onClick={() => void handleCopy("Nominal", String(data.amount))}
              className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
              title="Salin nominal"
            >
              {copiedField === "Nominal" ? (
                <Check className="size-3.5 text-emerald-600" />
              ) : (
                <Copy className="size-3.5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Konten Instruksi VA */}
      {data.channel === "va" && data.va && (
        <div className="mt-6 space-y-5">
          <div className="rounded-2xl border-2 border-blue-200 bg-blue-50/40 p-5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-600">Bank Tujuan</span>
              <span className="rounded-full bg-white px-2.5 py-0.5 font-bold text-blue-700 shadow-2xs">
                {data.va.bankName} ({data.va.bankCode})
              </span>
            </div>

            <p className="mt-4 text-xs font-medium text-slate-500">
              Nomor Virtual Account (Sekali Pakai • Close Amount)
            </p>
            <div className="mt-1.5 flex items-center justify-between gap-3 rounded-xl border border-blue-200/80 bg-white px-4 py-3">
              <span className="font-mono text-xl font-extrabold tracking-wider text-slate-950 sm:text-2xl">
                {data.va.virtualAccountNo}
              </span>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() =>
                  void handleCopy("Nomor VA", data.va!.virtualAccountNo)
                }
                className="shrink-0 gap-1.5 border-blue-200 text-xs font-semibold text-blue-700 hover:bg-blue-50"
              >
                {copiedField === "Nomor VA" ? (
                  <>
                    <Check className="size-3.5 text-emerald-600" />
                    Tersalin
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5" />
                    Salin
                  </>
                )}
              </Button>
            </div>

            {data.va.trxId && (
              <p className="mt-2.5 text-[11px] text-slate-500">
                ID Transaksi Manjo:{" "}
                <span className="font-mono text-slate-700">{data.va.trxId}</span>
              </p>
            )}
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-white p-4 text-xs text-slate-600">
            <p className="font-bold text-slate-900">Cara Pembayaran Virtual Account:</p>
            <ol className="mt-2 list-decimal space-y-1.5 pl-4 leading-relaxed">
              <li>
                Buka aplikasi Mobile Banking atau ATM <strong>{data.va.bankName}</strong>.
              </li>
              <li>
                Pilih menu <strong>Transfer / Pembayaran Virtual Account</strong>.
              </li>
              <li>
                Masukkan nomor VA <strong>{data.va.virtualAccountNo}</strong>.
              </li>
              <li>
                Nominal <strong>{formatRupiah(data.amount)}</strong> akan muncul otomatis
                (Close Amount). Konfirmasi dan selesaikan pembayaran.
              </li>
            </ol>
          </div>
        </div>
      )}

      {/* Konten Instruksi QRIS */}
      {data.channel === "qris" && data.qris && (
        <div className="mt-6 space-y-5">
          <div className="flex flex-col items-center rounded-2xl border-2 border-blue-200 bg-blue-50/30 p-6 text-center">
            <p className="text-xs font-semibold text-slate-600">
              Scan QRIS menggunakan aplikasi E-Wallet atau Mobile Banking
            </p>

            {qrDataUrl ? (
              <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={qrDataUrl}
                  alt={`QRIS pembayaran ${data.orderId}`}
                  className="size-64 object-contain"
                />
              </div>
            ) : (
              <div className="mt-4 flex size-64 items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white text-xs text-slate-400">
                Memuat kode QRIS...
              </div>
            )}

            <p className="mt-3 text-xs font-bold text-slate-900">
              {data.qris.merchantName}
            </p>
            {data.qris.referenceNo && (
              <p className="mt-0.5 font-mono text-[11px] text-slate-500">
                Ref: {data.qris.referenceNo}
              </p>
            )}

            {qrDataUrl && (
              <a
                href={qrDataUrl}
                download={`QRIS-${data.orderId}.png`}
                className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-white px-3 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-50"
              >
                <Download className="size-3.5" />
                Simpan Gambar QRIS
              </a>
            )}
          </div>
        </div>
      )}

      {/* Pesan Status jika tidak ada detail VA/QRIS */}
      {!data.va && !data.qris && (
        <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-800">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
          <p>
            Detail instruksi pembayaran tidak tersedia untuk transaksi ini. Silakan
            buat transaksi baru dari halaman Paket Belajar.
          </p>
        </div>
      )}

      {/* Aksi Cek Status & Kembali */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Button
          type="button"
          onClick={() => void checkStatus(true)}
          disabled={isChecking}
          className="flex-1 gap-2 bg-blue-600 font-semibold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700"
        >
          {isChecking ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden />
              <span>Memeriksa Status...</span>
            </>
          ) : (
            <>
              <RefreshCw className="size-4" aria-hidden />
              <span>Saya Sudah Bayar — Cek Status</span>
            </>
          )}
        </Button>

        <Button
          asChild
          variant="outline"
          className="border-slate-200 text-slate-700 hover:bg-slate-50"
        >
          <Link href={APP_ROUTES.account}>Lihat di Akun Saya</Link>
        </Button>
      </div>

      <div className="mt-5 flex items-center justify-center gap-2 border-t border-slate-100 pt-4 text-[11px] text-slate-500">
        <ShieldCheck className="size-3.5 text-emerald-600" aria-hidden />
        <span>
          Halaman ini otomatis mengecek status pembayaran setiap 5 detik.
        </span>
      </div>
    </div>
  );
}
