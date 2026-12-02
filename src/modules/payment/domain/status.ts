export type OrderStatus =
  | "pending"
  | "paid"
  | "failed"
  | "expired"
  | "cancelled"
  | "refunded";

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending: "Menunggu",
  paid: "Lunas",
  failed: "Gagal",
  expired: "Kedaluwarsa",
  cancelled: "Dibatalkan",
  refunded: "Refund",
};

/**
 * Memetakan status numerik callback Manjo Virtual Account ke status internal Wiyata Edu.
 * Docs: https://docs.manjo.co.id/docs/va/payment-callback
 *  0 = Pending, 1 = Reject, 2 = Cancel, 3 = Expired, 4 = Obscure, 5 = Completed
 */
export function mapManjoVaStatus(statusCode: number | string): {
  status: OrderStatus;
  label: string;
} {
  const numeric = typeof statusCode === "string" ? Number(statusCode) : statusCode;

  switch (numeric) {
    case 5:
      return { status: "paid", label: "Completed" };
    case 1:
      return { status: "failed", label: "Reject" };
    case 2:
      return { status: "cancelled", label: "Cancel" };
    case 3:
      return { status: "expired", label: "Expired" };
    case 4:
      return { status: "pending", label: "Obscure" };
    case 0:
    default:
      return { status: "pending", label: "Pending" };
  }
}

/**
 * Memetakan status transaksi Manjo QRIS SNAP (Query API & Payment Notification) ke status internal.
 * Query API (Service 51):
 *   00 = Success, 01 = Initiated, 02 = Paying, 03 = Pending, 04 = Refunded, 05 = Canceled, 06 = Failed, 07 = Not found
 * Notification API (Service 52):
 *   00 = Success, 03 = Paid, 04 = Pending, 05 = Refunded, 06 = Cancelled, 01 = Failed, 02 = Not Found
 *   (Juga cek `transactionStatusDesc` karena contoh payload Manjo dapat mengirim `SUCCESS`.)
 */
export function mapManjoQrisStatus(
  statusCode: string,
  statusDesc?: string,
  source: "query" | "notify" = "query",
): OrderStatus {
  const code = statusCode.trim();
  const desc = (statusDesc ?? "").trim().toUpperCase();

  if (desc === "SUCCESS" || desc === "PAID" || desc === "COMPLETED") {
    return "paid";
  }
  if (desc === "REFUNDED" || desc === "REFUND") {
    return "refunded";
  }
  if (desc === "CANCELED" || desc === "CANCELLED") {
    return "cancelled";
  }
  if (desc === "EXPIRED") {
    return "expired";
  }
  if (desc === "FAILED" || desc === "REJECT" || desc === "REJECTED") {
    return "failed";
  }

  if (source === "notify") {
    switch (code) {
      case "00":
      case "03":
        return "paid";
      case "04":
        return "pending";
      case "05":
        return "refunded";
      case "06":
        return "cancelled";
      case "01":
      case "02":
        return "failed";
      default:
        return "pending";
    }
  }

  // Query API (Service Code 51)
  switch (code) {
    case "00":
      return "paid";
    case "01":
    case "02":
    case "03":
      return "pending";
    case "04":
      return "refunded";
    case "05":
      return "cancelled";
    case "06":
    case "07":
      return "failed";
    default:
      return "pending";
  }
}
