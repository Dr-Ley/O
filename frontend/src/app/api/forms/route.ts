import { NextResponse } from "next/server";
import { hasPassportFields } from "@/lib/enquiry";
import { resendConfig } from "@/lib/supabase/env";
import { getSupabase, isMissingSchema } from "@/lib/supabase/server";
import {
  bookingEnquirySchema,
  contactSchema,
  newsletterSchema,
  partnershipSchema,
  plannerSchema,
  vehicleEnquirySchema,
} from "@/lib/validations";

export const runtime = "nodejs";

const recipient = "info@africahomeadventure.com";

const subjects: Record<string, string> = {
  contact: "New contact message",
  vehicle: "New safari vehicle enquiry",
  partnership: "New partnership enquiry",
  booking: "New safari quotation request",
  accommodation: "New stay quotation request",
  newsletter: "New safari notes signup",
  planner: "New custom safari request",
};

const schemas = {
  contact: contactSchema,
  vehicle: vehicleEnquirySchema,
  partnership: partnershipSchema,
  booking: bookingEnquirySchema,
  accommodation: bookingEnquirySchema,
  newsletter: newsletterSchema,
  planner: plannerSchema,
} as const;

const hits = new Map<string, number[]>();

function clientIp(request: Request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "local";
}

function rateLimited(ip: string) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const recent = (hits.get(ip) ?? []).filter((stamp) => now - stamp < windowMs);
  if (recent.length >= 8) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

function lines(fields: Record<string, unknown>) {
  return Object.entries(fields)
    .filter(([, value]) => value !== undefined && value !== "")
    .map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(", ") : typeof value === "object" ? JSON.stringify(value) : String(value)}`)
    .join("\n");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { kind?: string; fields?: Record<string, unknown> };
    const kind = body.kind ?? "";
    const fields = { ...(body.fields ?? {}) };
    if (!subjects[kind] || !(kind in schemas)) return NextResponse.json({ message: "Unknown form." }, { status: 400 });
    if (typeof fields.website === "string" && fields.website.trim()) {
      return NextResponse.json({ sent: true, reference: "AHA-OK" });
    }
    if (hasPassportFields(fields)) {
      return NextResponse.json({ message: "Please do not send passport details on this form." }, { status: 400 });
    }
    if (rateLimited(clientIp(request))) {
      return NextResponse.json({ message: "Please wait a few minutes before sending another request." }, { status: 429 });
    }

    const parsed = schemas[kind as keyof typeof schemas].safeParse(fields);
    if (!parsed.success) {
      return NextResponse.json({ message: parsed.error.issues[0]?.message ?? "Check the form and try again." }, { status: 400 });
    }

    const payload: Record<string, unknown> = { ...fields, ...parsed.data };
    delete payload.website;

    const supabase = getSupabase();
    let reference = "";
    const enquiry = await supabase.rpc("submit_enquiry", { p_kind: kind, p_fields: payload });
    if (!enquiry.error && typeof enquiry.data === "string") {
      reference = enquiry.data;
    } else {
      const saved = await supabase.rpc("submit_form", { p_kind: kind === "accommodation" ? "booking" : kind, p_fields: payload });
      if (saved.error) {
        const message = isMissingSchema(saved.error)
          ? "The form tables are not in Supabase yet. Run frontend/supabase/forms.sql and the platform migration."
          : saved.error.message;
        return NextResponse.json({ message }, { status: 503 });
      }
      reference = `AHA-${Date.now().toString(36).toUpperCase()}`;
    }

    try {
      await supabase.rpc("record_analytics_event", {
        p_event: "enquiry_submit",
        p_path: typeof payload.sourceUrl === "string" ? payload.sourceUrl : "",
        p_payload: { kind, reference },
      });
    } catch {
      // Lead save is the required path.
    }

    const { apiKey, from } = resendConfig();
    if (!apiKey) {
      return NextResponse.json({ sent: true, saved: true, emailed: false, reference });
    }
    const email = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [recipient],
        reply_to: typeof payload.email === "string" ? payload.email : undefined,
        subject: `${subjects[kind]}${reference ? ` · ${reference}` : ""}`,
        text: lines({ reference, ...payload }),
      }),
    });
    if (!email.ok) {
      return NextResponse.json({ sent: true, saved: true, emailed: false, reference });
    }
    return NextResponse.json({ sent: true, saved: true, emailed: true, reference });
  } catch (error) {
    const message = error instanceof Error ? error.message : "The form could not be sent.";
    return NextResponse.json({ message }, { status: 500 });
  }
}
