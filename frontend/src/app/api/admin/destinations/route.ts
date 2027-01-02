import { NextResponse } from "next/server";
import { destinations } from "@/data/destinations";
import { readSessionToken } from "@/lib/admin/session";
import { loadAdminDestinations } from "@/lib/destinations/catalog";
import { adminErrorResponse, assertSession, getSupabase } from "@/lib/supabase/server";
import { readVisibility, writeVisibility } from "@/lib/visibility";

export const runtime = "nodejs";

export async function GET() {
  try {
    const supabase = getSupabase();
    const token = await readSessionToken();
    await assertSession(supabase, token);
    return NextResponse.json({ destinations: await loadAdminDestinations() });
  } catch (error) {
    return adminErrorResponse(error);
  }
}

export async function POST(request: Request) {
  try {
    const supabase = getSupabase();
    const token = await readSessionToken();
    await assertSession(supabase, token);
    const body = (await request.json()) as { slug?: string; visible?: boolean };
    const slug = body.slug?.trim();
    if (!slug || !destinations.some((item) => item.slug === slug)) {
      return NextResponse.json({ message: "Unknown destination." }, { status: 400 });
    }
    const current = await readVisibility();
    const hidden = new Set(current.hiddenDestinations);
    if (body.visible === false) hidden.add(slug);
    else hidden.delete(slug);
    await writeVisibility({ ...current, hiddenDestinations: [...hidden] });
    return NextResponse.json({ destinations: await loadAdminDestinations() });
  } catch (error) {
    return adminErrorResponse(error);
  }
}
