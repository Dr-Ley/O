import { NextResponse } from "next/server";
import { readSessionToken } from "@/lib/admin/session";
import { adminErrorResponse, assertSession, getSupabase, throwIfDbError } from "@/lib/supabase/server";

export const runtime = "nodejs";

export async function GET() {
  try {
    const supabase = getSupabase();
    const token = await readSessionToken();
    await assertSession(supabase, token);
    const { data, error } = await supabase.rpc("admin_list_private_rates", { p_token: token });
    throwIfDbError(error);
    return NextResponse.json({ rates: data ?? [] });
  } catch (error) {
    return adminErrorResponse(error);
  }
}
