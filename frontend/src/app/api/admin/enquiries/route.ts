import { NextResponse } from "next/server";
import { readSessionToken } from "@/lib/admin/session";
import { adminErrorResponse, assertSession, getSupabase, throwIfDbError } from "@/lib/supabase/server";

export const runtime = "nodejs";

export async function GET() {
  try {
    const supabase = getSupabase();
    const token = await readSessionToken();
    await assertSession(supabase, token);
    const { data, error } = await supabase.rpc("admin_list_enquiries", { p_token: token });
    throwIfDbError(error);
    return NextResponse.json({ enquiries: data ?? [] });
  } catch (error) {
    return adminErrorResponse(error);
  }
}

export async function PATCH(request: Request) {
  try {
    const supabase = getSupabase();
    const token = await readSessionToken();
    await assertSession(supabase, token);
    const body = (await request.json()) as { id?: string; status?: string };
    if (!body.id || !body.status) return NextResponse.json({ message: "Choose an enquiry and a status." }, { status: 400 });
    const { error } = await supabase.rpc("admin_update_enquiry", { p_token: token, p_id: body.id, p_status: body.status });
    throwIfDbError(error);
    if (body.status === "converted") {
      await supabase.rpc("record_analytics_event", {
        p_event: "booking_confirmed",
        p_path: "/admin",
        p_payload: { enquiryId: body.id },
      });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    return adminErrorResponse(error);
  }
}
