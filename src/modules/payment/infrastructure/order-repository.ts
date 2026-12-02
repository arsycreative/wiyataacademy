import { createSupabaseAdminClient } from "@/shared/supabase/admin";

/** Supabase Admin client (service role) — server-side only */
function getAdminClient() {
  const client = createSupabaseAdminClient({ allowAnonFallback: true });
  if (!client) {
    throw new Error(
      "[Supabase Admin] NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY is missing.",
    );
  }
  return client;
}

export interface OrderRecord {
  id?: string;
  user_id: string;
  order_id: string;
  product_id: string;
  product_name: string;
  amount: number;
  original_amount?: number | null;
  discount_amount?: number;
  voucher_code?: string | null;
  status: string;
  payment_method?: string;
  /** Menyimpan ID transaksi eksternal gateway (Manjo trx_id / referenceNo) */
  midtrans_transaction_id?: string;
  /** Menyimpan status mentah dari payment gateway (Manjo status) */
  midtrans_status?: string;
  snap_token?: string;
  snap_redirect_url?: string;
  paid_at?: string;
  expired_at?: string | null;
  created_at?: string;
  metadata?: Record<string, unknown>;
}

export async function createOrder(order: OrderRecord): Promise<void> {
  const admin = getAdminClient();
  const { error } = await admin.from("orders").insert(order);
  if (error) throw new Error(`[DB] createOrder failed: ${error.message}`);
}

export async function updateOrderByOrderId(
  orderId: string,
  patch: Partial<OrderRecord>,
): Promise<void> {
  const admin = getAdminClient();
  const { error } = await admin
    .from("orders")
    .update({ ...patch, updated_at: new Date().toISOString() })
    .eq("order_id", orderId);
  if (error) throw new Error(`[DB] updateOrder failed: ${error.message}`);
}

export async function getOrderByOrderId(
  orderId: string,
): Promise<OrderRecord | null> {
  const admin = getAdminClient();
  const { data, error } = await admin
    .from("orders")
    .select("*")
    .eq("order_id", orderId)
    .maybeSingle();
  if (error || !data) return null;
  return data as OrderRecord;
}

/**
 * Mencari order berdasarkan ID transaksi gateway (Manjo VA `trx_id` atau QRIS `referenceNo`).
 */
export async function getOrderByGatewayTrxId(
  trxId: string,
): Promise<OrderRecord | null> {
  if (!trxId) return null;
  const admin = getAdminClient();

  const { data: byCol } = await admin
    .from("orders")
    .select("*")
    .eq("midtrans_transaction_id", trxId)
    .maybeSingle();

  if (byCol) return byCol as OrderRecord;

  const { data: byMeta } = await admin
    .from("orders")
    .select("*")
    .contains("metadata", { trx_id: trxId })
    .maybeSingle();

  return (byMeta as OrderRecord | null) ?? null;
}

export async function getUserOrders(userId: string): Promise<OrderRecord[]> {
  const admin = getAdminClient();
  const { data, error } = await admin
    .from("orders")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  if (error) return [];
  return (data ?? []) as OrderRecord[];
}

export async function activateSubscription(
  userId: string,
  orderId: string,
  productId: string,
): Promise<void> {
  const admin = getAdminClient();
  const { error } = await admin.from("subscriptions").upsert(
    {
      user_id: userId,
      order_id: orderId,
      product_id: productId,
      plan: "lifetime",
      status: "active",
      starts_at: new Date().toISOString(),
      expires_at: null,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id,product_id" },
  );
  if (error)
    throw new Error(`[DB] activateSubscription failed: ${error.message}`);
}

export async function hasActiveSubscription(
  userId: string,
  productId: string,
): Promise<boolean> {
  const admin = getAdminClient();
  const { data } = await admin
    .from("subscriptions")
    .select("id")
    .eq("user_id", userId)
    .eq("product_id", productId)
    .eq("status", "active")
    .maybeSingle();
  return !!data;
}
