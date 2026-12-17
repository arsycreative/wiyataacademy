import { NextRequest, NextResponse } from "next/server";
import { handleManjoQrisNotify } from "@/modules/payment/infrastructure/manjo-webhooks.server";

export const dynamic = "force-dynamic";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers":
    "Content-Type, Authorization, Authorization-Customer, X-TIMESTAMP, X-SIGNATURE, ORIGIN, X-PARTNER-ID, X-EXTERNAL-ID, X-IP-ADDRESS, X-DEVICE-ID, CHANNEL-ID, X-LATITUDE, X-LONGITUDE",
};

function withCors(res: NextResponse): NextResponse {
  for (const [k, v] of Object.entries(CORS_HEADERS)) {
    res.headers.set(k, v);
  }
  return res;
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const body = JSON.parse(rawBody) as Record<string, unknown>;
    return withCors(await handleManjoQrisNotify(req, rawBody, body));
  } catch (err) {
    const message = err instanceof Error ? err.message : "Internal error";
    console.error("[/v1.0/qr/qr-mpm-notify]", message);
    return withCors(
      NextResponse.json(
        { responseCode: "5005200", responseMessage: message },
        { status: 500 },
      ),
    );
  }
}
