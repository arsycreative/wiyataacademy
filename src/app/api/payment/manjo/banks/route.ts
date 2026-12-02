import { NextResponse } from "next/server";
import {
  fetchManjoVaBankList,
  isManjoProduction,
  isManjoQrisConfigured,
  isManjoVaConfigured,
} from "@/lib/manjo";

export const dynamic = "force-dynamic";

export async function GET() {
  const vaConfigured = isManjoVaConfigured();
  const qrisConfigured = isManjoQrisConfigured();
  const { banks, source } = await fetchManjoVaBankList();

  return NextResponse.json({
    environment: isManjoProduction() ? "production" : "uat",
    vaConfigured,
    qrisConfigured,
    banks,
    source,
  });
}

