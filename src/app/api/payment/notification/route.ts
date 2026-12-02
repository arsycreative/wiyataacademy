import { NextRequest, NextResponse } from "next/server";
import {
  handleManjoQrisNotify,
  handleManjoVaCallback,
} from "@/modules/payment/infrastructure/manjo-webhooks.server";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const body = JSON.parse(rawBody) as Record<string, unknown>;

    if (
      typeof body.originalPartnerReferenceNo === "string" ||
      typeof body.originalReferenceNo === "string"
    ) {
      return await handleManjoQrisNotify(req, rawBody, body);
    }

    if (typeof body.trx_id === "string") {
      return await handleManjoVaCallback(body);
    }

    return NextResponse.json(
      { error: "Format notifikasi Manjo tidak dikenali." },
      { status: 400 },
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Internal error";
    console.error("[/api/payment/notification]", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
