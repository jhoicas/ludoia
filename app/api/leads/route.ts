import { NextResponse } from "next/server";
import { allow } from "@/lib/rate-limit";
import { LeadSchema, saveLead } from "@/lib/leads";

export async function POST(req: Request) {
  if (!allow(req, "leads", 5)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }
  const parsed = LeadSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_input" }, { status: 400 });
  }
  if (parsed.data.website) return NextResponse.json({ ok: true });
  try {
    await saveLead(parsed.data);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[leads] No se pudo guardar:", error);
    return NextResponse.json({ error: "not_saved" }, { status: 500 });
  }
}
