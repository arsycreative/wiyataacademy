import { NextRequest, NextResponse } from "next/server";
import { handleManjoSnapB2bTokenRequest } from "@/modules/payment/infrastructure/manjo-webhooks.server";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const body = rawBody.trim() ? (JSON.parse(rawBody) as Record<string, unknown>) : {};
    return await handleManjoSnapB2bTokenRequest(req, body);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Internal error";
    console.error("[/v1.0/access-token/b2b]", message);
    return NextResponse.json(
      { responseCode: "5007300", responseMessage: message },
      { status: 500 },
    );
  }
}
