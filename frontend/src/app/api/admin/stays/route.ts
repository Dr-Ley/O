import { NextResponse } from "next/server";
import { readSessionToken } from "@/lib/admin/session";
import { seedPartnerStays } from "@/lib/stays/catalog";
import { adminErrorResponse, assertSession, getSupabase, throwIfDbError } from "@/lib/supabase/server";
import { setStayHidden, syncHiddenStays } from "@/lib/visibility";
import type { PartnerStay } from "@/types";

export const runtime = "nodejs";

async function readStays() {
  const supabase = getSupabase();
  const token = await readSessionToken();
  await assertSession(supabase, token);
  const listed = await supabase.rpc("admin_list_stays", { p_token: token });
  if (listed.error) {
    const fallback = await supabase.from("accommodation_partners").select("partner, status");
    if (fallback.error || !fallback.data?.length) return seedPartnerStays;
    const remote = fallback.data.map((row) => ({ ...(row.partner as PartnerStay), status: (row.status as PartnerStay["status"]) ?? (row.partner as PartnerStay).status }));
    const remoteSlugs = new Set(remote.map((item) => item.slug));
    return [...remote, ...seedPartnerStays.filter((item) => !remoteSlugs.has(item.slug))];
  }
  const remote = ((listed.data ?? []) as { partner: PartnerStay; status?: PartnerStay["status"] }[]).map((row) => ({
    ...row.partner,
    status: row.status ?? row.partner.status,
  }));
  if (remote.length === 0) return seedPartnerStays;
  const remoteSlugs = new Set(remote.map((item) => item.slug));
  return [...remote, ...seedPartnerStays.filter((item) => !remoteSlugs.has(item.slug))];
}

export async function GET() {
  try {
    const stays = await readStays();
    await syncHiddenStays(stays);
    return NextResponse.json({ stays });
  } catch (error) {
    return adminErrorResponse(error);
  }
}

export async function POST(request: Request) {
  try {
    const supabase = getSupabase();
    const token = await readSessionToken();
    await assertSession(supabase, token);
    const body = (await request.json()) as { stay?: PartnerStay };
    const stay = body.stay;
    if (!stay?.id || !stay.slug || !stay.name?.trim()) {
      return NextResponse.json({ message: "Add a stay name before saving." }, { status: 400 });
    }
    const { error } = await supabase.rpc("stay_upsert", { p_token: token, p_stay: stay });
    throwIfDbError(error);
    await setStayHidden(stay.slug, stay.status !== "active");
    return NextResponse.json({ stay });
  } catch (error) {
    return adminErrorResponse(error);
  }
}
