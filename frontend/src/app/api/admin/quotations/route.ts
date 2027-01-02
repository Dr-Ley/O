import { NextResponse } from "next/server";
import { readSessionToken } from "@/lib/admin/session";
import { adminErrorResponse, assertSession, getSupabase, throwIfDbError } from "@/lib/supabase/server";

export const runtime = "nodejs";

export async function GET() {
  try {
    const supabase = getSupabase();
    const token = await readSessionToken();
    await assertSession(supabase, token);
    const { data, error } = await supabase.rpc("admin_list_quotations", { p_token: token });
    throwIfDbError(error);
    return NextResponse.json({ quotations: data ?? [] });
  } catch (error) {
    return adminErrorResponse(error);
  }
}

export async function POST(request: Request) {
  try {
    const supabase = getSupabase();
    const token = await readSessionToken();
    await assertSession(supabase, token);
    const body = (await request.json()) as {
      enquiryId?: string;
      validUntil?: string;
      fxRate?: number;
      fxRecordedOn?: string;
      payload?: Record<string, unknown>;
    };
    const { data, error } = await supabase.rpc("admin_save_quotation", {
      p_token: token,
      p_enquiry_id: body.enquiryId || null,
      p_payload: body.payload ?? {},
      p_valid_until: body.validUntil || null,
      p_fx_rate: body.fxRate ?? null,
      p_fx_recorded_on: body.fxRecordedOn || null,
    });
    throwIfDbError(error);
    await supabase.rpc("record_analytics_event", {
      p_event: "quotation_sent",
      p_path: "/admin",
      p_payload: { quotationId: data, enquiryId: body.enquiryId ?? null },
    });
    return NextResponse.json({ id: data });
  } catch (error) {
    return adminErrorResponse(error);
  }
}

export async function PATCH(request: Request) {
  try {
    const supabase = getSupabase();
    const token = await readSessionToken();
    await assertSession(supabase, token);
    const body = (await request.json()) as { id?: string; validUntil?: string; payload?: Record<string, unknown> };
    if (!body.id) return NextResponse.json({ message: "Choose a quotation to revise." }, { status: 400 });
    const { error } = await supabase.rpc("admin_revise_quotation", {
      p_token: token,
      p_id: body.id,
      p_payload: body.payload ?? {},
      p_valid_until: body.validUntil || null,
    });
    throwIfDbError(error);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return adminErrorResponse(error);
  }
}
