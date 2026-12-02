-- Migration 006: Index tambahan untuk lookup callback Manjo VA & QRIS
-- Opsional & non-breaking terhadap skema tabel orders yang sudah ada.

CREATE INDEX IF NOT EXISTS orders_gateway_trx_id_idx
  ON public.orders (midtrans_transaction_id)
  WHERE midtrans_transaction_id IS NOT NULL;

CREATE INDEX IF NOT EXISTS orders_manjo_va_no_idx
  ON public.orders ((metadata ->> 'virtual_account_no'))
  WHERE (metadata ->> 'virtual_account_no') IS NOT NULL;

