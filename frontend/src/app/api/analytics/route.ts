import { NextResponse } from "next/server";
import { ANALYTICS_EVENTS } from "@/lib/analytics";
import { getSupabase } from "@/lib/supabase/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { event?: string; path?: string; payload?: Record<string, unknown> };
    if (!body.event || !ANALYTICS_EVENTS.includes(body.event as (typeof ANALYTICS_EVENTS)[number])) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }
    if (body.event === "quotation_sent" || body.event === "booking_confirmed") {
      return NextResponse.json({ ok: false }, { status: 403 });
    }
    const supabase = getSupabase();
    await supabase.rpc("record_analytics_event", {
      p_event: body.event,
      p_path: body.path ?? "",
      p_payload: body.payload ?? {},
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: true });
  }
}
