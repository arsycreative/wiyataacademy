import { NextRequest, NextResponse } from "next/server";
import { handleManjoQrisNotify } from "@/modules/payment/infrastructure/manjo-webhooks.server";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const body = JSON.parse(rawBody) as Record<string, unknown>;
    return await handleManjoQrisNotify(req, rawBody, body);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Internal error";
    console.error("[/api/payment/manjo/qris-notify]", message);
    return NextResponse.json(
      { responseCode: "5005200", responseMessage: message },
      { status: 500 },
    );
  }
}
