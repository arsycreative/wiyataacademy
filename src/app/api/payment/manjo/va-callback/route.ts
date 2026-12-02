import { NextRequest, NextResponse } from "next/server";
import { handleManjoVaCallback } from "@/modules/payment/infrastructure/manjo-webhooks.server";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Record<string, unknown>;
    return await handleManjoVaCallback(body);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Internal error";
    console.error("[/api/payment/manjo/va-callback]", message);
    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}
