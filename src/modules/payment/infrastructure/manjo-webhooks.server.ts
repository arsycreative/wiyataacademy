import "server-only";

import { NextRequest, NextResponse } from "next/server";
import {
  isManjoProduction,
  issueManjoInboundB2bToken,
  verifyManjoB2bSignature,
  verifyManjoQrisWebhookSignature,
} from "@/lib/manjo";
import {
  mapManjoQrisStatus,
  mapManjoVaStatus,
} from "@/modules/payment/domain/status";
import {
  activateSubscription,
  getOrderByGatewayTrxId,
  getOrderByOrderId,
  updateOrderByOrderId,
} from "@/modules/payment/infrastructure/order-repository";
import { incrementVoucherUsageInDb } from "@/modules/payment/infrastructure/voucher-repository.server";

interface ManjoVaCallbackPayload {
  trx_id?: unknown;
  paid_at?: unknown;
  amount?: unknown;
  method?: unknown;
  status?: unknown;
  issuer_name?: unknown;
  customer_name?: unknown;
  method_payload?: {
    bank_code?: unknown;
    virtual_account_no?: unknown;
  };
}

/**
 * Handler bersama untuk Manjo Virtual Account Payment Callback.
 * Docs: https://docs.manjo.co.id/docs/va/payment-callback
 */
export async function handleManjoVaCallback(body: Record<string, unknown>) {
  const payload = body as ManjoVaCallbackPayload;
  const trxId = typeof payload.trx_id === "string" ? payload.trx_id.trim() : "";

  if (!trxId) {
    return NextResponse.json(
      { success: false, message: "trx_id is required" },
      { status: 400 },
    );
  }

  const order = await getOrderByGatewayTrxId(trxId);
  if (!order) {
    console.warn("[Manjo VA Callback] Order not found for trx_id:", trxId);
    return NextResponse.json(
      { success: false, message: "Order not found" },
      { status: 404 },
    );
  }

  const meta = (order.metadata ?? {}) as Record<string, unknown>;
  const expectedVaNo =
    typeof meta.virtual_account_no === "string" ? meta.virtual_account_no : "";
  const receivedVaNo =
    typeof payload.method_payload?.virtual_account_no === "string"
      ? payload.method_payload.virtual_account_no.trim()
      : "";

  if (expectedVaNo && receivedVaNo && expectedVaNo !== receivedVaNo) {
    console.warn("[Manjo VA Callback] VA number mismatch:", {
      trxId,
      expectedVaNo,
      receivedVaNo,
    });
    return NextResponse.json(
      { success: false, message: "Virtual account mismatch" },
      { status: 403 },
    );
  }

  const expectedBank =
    typeof meta.bank_code === "string" ? meta.bank_code.toUpperCase() : "";
  const receivedBank =
    typeof payload.method_payload?.bank_code === "string"
      ? payload.method_payload.bank_code.trim().toUpperCase()
      : "";

  if (expectedBank && receivedBank && expectedBank !== receivedBank) {
    console.warn("[Manjo VA Callback] Bank code mismatch:", {
      trxId,
      expectedBank,
      receivedBank,
    });
    return NextResponse.json(
      { success: false, message: "Bank code mismatch" },
      { status: 403 },
    );
  }

  // Idempotensi: transaksi Completed tidak boleh dibuka kembali
  if (order.status === "paid") {
    return NextResponse.json({
      success: true,
      message: "Already completed (idempotent)",
      orderId: order.order_id,
    });
  }

  const rawStatus =
    typeof payload.status === "number" || typeof payload.status === "string"
      ? payload.status
      : 0;
  const { status: mappedStatus, label: statusLabel } = mapManjoVaStatus(rawStatus);

  // Validasi nominal untuk status Completed (5)
  const paidAmount = Number(payload.amount ?? 0);
  if (mappedStatus === "paid" && paidAmount > 0 && paidAmount < order.amount) {
    console.warn("[Manjo VA Callback] Paid amount less than order amount:", {
      trxId,
      paidAmount,
      orderAmount: order.amount,
    });
    return NextResponse.json(
      { success: false, message: "Paid amount mismatch" },
      { status: 400 },
    );
  }

  const paidAtIso =
    mappedStatus === "paid"
      ? typeof payload.paid_at === "string" && payload.paid_at
        ? payload.paid_at
        : new Date().toISOString()
      : undefined;

  const bankTag = receivedBank || expectedBank;
  await updateOrderByOrderId(order.order_id, {
    status: mappedStatus,
    midtrans_transaction_id: trxId,
    midtrans_status: `VA:${rawStatus}:${statusLabel}`,
    payment_method: bankTag
      ? `manjo_va_${bankTag.toLowerCase()}`
      : order.payment_method,
    ...(paidAtIso ? { paid_at: paidAtIso } : {}),
    metadata: {
      ...meta,
      last_callback_at: new Date().toISOString(),
      last_callback_status: rawStatus,
      issuer_name:
        typeof payload.issuer_name === "string" ? payload.issuer_name : undefined,
    },
  });

  if (mappedStatus === "paid") {
    await activateSubscription(order.user_id, order.order_id, order.product_id);
    if (order.voucher_code) {
      await incrementVoucherUsageInDb(order.voucher_code);
    }
    console.info("[Manjo VA Callback] Subscription activated:", {
      orderId: order.order_id,
      trxId,
      userId: order.user_id,
      productId: order.product_id,
    });
  }

  return NextResponse.json({
    success: true,
    message: "Callback processed",
    orderId: order.order_id,
    status: mappedStatus,
  });
}

/**
 * Handler untuk permintaan Access Token B2B inbound dari server Manjo (SNAP BI Service Code 73)
 * sebelum Manjo mengirimkan QRIS MPM Payment Notification.
 * Endpoint: POST /v1.0/access-token/b2b
 */
export async function handleManjoSnapB2bTokenRequest(
  req: NextRequest,
  body: Record<string, unknown>,
) {
  const clientKey = req.headers.get("x-client-key")?.trim() ?? "";
  const timestamp = req.headers.get("x-timestamp")?.trim() ?? "";
  const signature = req.headers.get("x-signature")?.trim() ?? "";
  const grantType = typeof body.grantType === "string" ? body.grantType.trim() : "";

  if (!clientKey || !timestamp || !signature) {
    console.warn("[Manjo B2B Token] Missing required SNAP headers", {
      hasClientKey: Boolean(clientKey),
      hasTimestamp: Boolean(timestamp),
      hasSignature: Boolean(signature),
    });
    return NextResponse.json(
      {
        responseCode: "4007302",
        responseMessage: "Invalid Mandatory Field",
      },
      { status: 400 },
    );
  }

  if (grantType && grantType !== "client_credentials") {
    return NextResponse.json(
      {
        responseCode: "4007301",
        responseMessage: "Unsupported grantType",
      },
      { status: 400 },
    );
  }

  const expectedClientKey = process.env.MANJO_QRIS_CLIENT_KEY?.trim();
  const expectedPartnerId = process.env.MANJO_QRIS_PARTNER_ID?.trim();
  const allowedKeys = [expectedClientKey, expectedPartnerId].filter(Boolean);
  if (allowedKeys.length > 0 && !allowedKeys.includes(clientKey)) {
    console.warn("[Manjo B2B Token] Unknown X-CLIENT-KEY:", clientKey);
    return NextResponse.json(
      {
        responseCode: "4017300",
        responseMessage: "Unauthorized. Unknown Client",
      },
      { status: 401 },
    );
  }

  const signatureOk = verifyManjoB2bSignature({
    clientKey,
    timestamp,
    receivedSignature: signature,
  });

  if (!signatureOk) {
    console.warn("[Manjo B2B Token] Invalid asymmetric X-SIGNATURE", {
      clientKey,
      timestamp,
      sigLen: signature.length,
    });
    return NextResponse.json(
      {
        responseCode: "4017300",
        responseMessage: "Unauthorized. Invalid Signature",
      },
      { status: 401 },
    );
  }

  const ttlSeconds = 900;
  const accessToken = issueManjoInboundB2bToken(clientKey, ttlSeconds);

  console.info("[Manjo B2B Token] Issued B2B token for inbound notify", {
    clientKey,
  });

  return NextResponse.json({
    responseCode: "2007300",
    responseMessage: "Successful",
    accessToken,
    tokenType: "Bearer",
    expiresIn: String(ttlSeconds),
  });
}

/**
 * Handler bersama untuk Manjo QRIS MPM Payment Notification (SNAP BI Service Code 52).
 * Docs: https://docs.manjo.co.id/docs/qris/api-payment-notification
 */
export async function handleManjoQrisNotify(
  req: NextRequest,
  rawBody: string,
  body: Record<string, unknown>,
) {
  const clientSecret = process.env.MANJO_QRIS_CLIENT_SECRET?.trim();
  const aspiDevSecret = !isManjoProduction()
    ? process.env.ASPI_DEVSITE_CLIENT_SECRET?.trim()
    : undefined;
  const signature = req.headers.get("x-signature") ?? "";
  const timestamp = req.headers.get("x-timestamp") ?? "";
  const authHeader = req.headers.get("authorization") ?? "";
  const accessToken = authHeader.replace(/^Bearer\s+/i, "").trim();

  const secretsToTry = [clientSecret, aspiDevSecret].filter(
    (s): s is string => Boolean(s),
  );

  if (secretsToTry.length > 0 && signature) {
    const candidatePaths = [
      req.nextUrl.pathname,
      "/v1.0/qr/qr-mpm-notify",
      "/api/v1.0/qr/qr-mpm-notify",
      "/api/payment/manjo/qris-notify",
    ];
    const verified = secretsToTry.some((secret) =>
      candidatePaths.some((endpointPath) =>
        verifyManjoQrisWebhookSignature({
          httpMethod: "POST",
          endpointPath,
          accessToken,
          rawOrMinifiedBody: rawBody,
          timestamp,
          receivedSignature: signature,
          clientSecret: secret,
        }),
      ),
    );

    if (!verified) {
      console.warn("[Manjo QRIS Notify] Invalid X-SIGNATURE", {
        pathname: req.nextUrl.pathname,
        timestamp,
        hasToken: Boolean(accessToken),
      });
      return NextResponse.json(
        {
          responseCode: "4015200",
          responseMessage: "Unauthorized. Invalid signature",
        },
        { status: 401 },
      );
    }
  }

  // Validasi format field SNAP BI (Service Code 52 -> 4005200 Invalid Field Format)
  if (
    timestamp &&
    !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(
      timestamp.trim(),
    )
  ) {
    return NextResponse.json(
      {
        responseCode: "4005200",
        responseMessage: "Invalid Field Format X-TIMESTAMP",
      },
      { status: 400 },
    );
  }

  if (body.amount !== undefined) {
    const amt = body.amount as Record<string, unknown> | null;
    const val = typeof amt?.value === "string" ? amt.value.trim() : "";
    const cur = typeof amt?.currency === "string" ? amt.currency.trim() : "";
    if (!amt || typeof amt !== "object" || !/^\d+\.\d{2}$/.test(val) || !/^[A-Z]{3}$/.test(cur)) {
      return NextResponse.json(
        {
          responseCode: "4005200",
          responseMessage: "Invalid Field Format amount",
        },
        { status: 400 },
      );
    }
  }

  if (
    body.latestTransactionStatus !== undefined &&
    (typeof body.latestTransactionStatus !== "string" ||
      !/^\d{2}$/.test(body.latestTransactionStatus.trim()))
  ) {
    return NextResponse.json(
      {
        responseCode: "4005200",
        responseMessage: "Invalid Field Format latestTransactionStatus",
      },
      { status: 400 },
    );
  }

  const partnerRefNo =
    typeof body.originalPartnerReferenceNo === "string"
      ? body.originalPartnerReferenceNo.trim()
      : "";
  const originalRefNo =
    typeof body.originalReferenceNo === "string"
      ? body.originalReferenceNo.trim()
      : "";

  if (!partnerRefNo && !originalRefNo) {
    return NextResponse.json(
      {
        responseCode: "4005202",
        responseMessage: "Invalid Mandatory Field originalPartnerReferenceNo",
      },
      { status: 400 },
    );
  }

  const order =
    (partnerRefNo ? await getOrderByOrderId(partnerRefNo) : null) ??
    (originalRefNo ? await getOrderByGatewayTrxId(originalRefNo) : null);

  if (!order) {
    // Pada environment UAT/devsite, izinkan simulasi ASPI Client Simulator dengan dummy referenceNo
    if (!isManjoProduction() && !partnerRefNo.startsWith("WIYATA-")) {
      return NextResponse.json({
        responseCode: "2005200",
        responseMessage: "Request has been processed successfully",
      });
    }

    console.warn("[Manjo QRIS Notify] Order not found:", {
      partnerRefNo,
      originalRefNo,
    });
    return NextResponse.json(
      {
        responseCode: "4045201",
        responseMessage: "Transaction Not Found",
      },
      { status: 404 },
    );
  }

  if (order.status === "paid") {
    return NextResponse.json({
      responseCode: "2005200",
      responseMessage: "Successful",
    });
  }

  const statusCode =
    typeof body.latestTransactionStatus === "string"
      ? body.latestTransactionStatus
      : typeof body.transactionStatus === "string"
        ? body.transactionStatus
        : "";
  const statusDesc =
    typeof body.transactionStatusDesc === "string"
      ? body.transactionStatusDesc
      : "";

  const mappedStatus = mapManjoQrisStatus(statusCode, statusDesc, "notify");
  const additionalInfo = (body.additionalInfo ?? {}) as Record<string, unknown>;
  const meta = (order.metadata ?? {}) as Record<string, unknown>;

  const paidAtIso =
    mappedStatus === "paid"
      ? typeof additionalInfo.trxTime === "string" && additionalInfo.trxTime
        ? additionalInfo.trxTime
        : new Date().toISOString()
      : undefined;

  await updateOrderByOrderId(order.order_id, {
    status: mappedStatus,
    midtrans_transaction_id: originalRefNo || order.midtrans_transaction_id,
    midtrans_status: `QRIS:${statusCode}:${statusDesc || mappedStatus}`,
    payment_method: "manjo_qris",
    ...(paidAtIso ? { paid_at: paidAtIso } : {}),
    metadata: {
      ...meta,
      last_notify_at: new Date().toISOString(),
      rrn: typeof additionalInfo.rrn === "string" ? additionalInfo.rrn : undefined,
      issuer_name:
        typeof additionalInfo.issuerName === "string"
          ? additionalInfo.issuerName
          : undefined,
    },
  });

  if (mappedStatus === "paid") {
    await activateSubscription(order.user_id, order.order_id, order.product_id);
    if (order.voucher_code) {
      await incrementVoucherUsageInDb(order.voucher_code);
    }
    console.info("[Manjo QRIS Notify] Subscription activated:", {
      orderId: order.order_id,
      originalRefNo,
      userId: order.user_id,
      productId: order.product_id,
    });
  }

  return NextResponse.json({
    responseCode: "2005200",
    responseMessage: "Successful",
  });
}

