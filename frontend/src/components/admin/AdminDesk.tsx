"use client";

import { FormEvent, useEffect, useState } from "react";
import { ResidencyToggle } from "@/components/forms/ResidencyToggle";
import { partnerStays } from "@/data/partners";
import { publicRates } from "@/data/public-rates";
import type { EnquiryStatus } from "@/types";

type Enquiry = {
  id: string;
  reference: string;
  kind: string;
  status: EnquiryStatus;
  fields: Record<string, unknown>;
  created_at: string;
};

type Quotation = {
  id: string;
  enquiry_id: string | null;
  status: string;
  valid_until: string | null;
  payload: Record<string, unknown>;
  created_at: string;
};

const statuses: EnquiryStatus[] = ["new", "contacted", "quoted", "follow-up", "converted", "lost"];

export function AdminDesk() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [quotations, setQuotations] = useState<Quotation[]>([]);
  const [privateRates, setPrivateRates] = useState<unknown[]>([]);
  const [selected, setSelected] = useState<Enquiry | null>(null);
  const [message, setMessage] = useState("");
  const [quote, setQuote] = useState({
    supplierAvailability: "",
    nationality: "",
    residency: "international",
    travelDates: "",
    occupancy: "",
    frozenRates: "",
    parkFees: "",
    transport: "",
    extras: "",
    currency: "USD",
    fxRate: "",
    fxRecordedOn: "",
    validUntil: "",
  });

  useEffect(() => {
    void refresh();
  }, []);

  async function refresh() {
    const [enquiryRes, quoteRes, rateRes] = await Promise.all([
      fetch("/api/admin/enquiries"),
      fetch("/api/admin/quotations"),
      fetch("/api/admin/private-rates"),
    ]);
    const enquiryPayload = (await enquiryRes.json().catch(() => ({}))) as { enquiries?: Enquiry[]; message?: string };
    const quotePayload = (await quoteRes.json().catch(() => ({}))) as { quotations?: Quotation[] };
    const ratePayload = (await rateRes.json().catch(() => ({}))) as { rates?: unknown[] };
    if (!enquiryRes.ok) {
      setMessage(enquiryPayload.message ?? "The enquiry inbox needs the platform migration.");
      return;
    }
    setEnquiries(enquiryPayload.enquiries ?? []);
    setQuotations(quotePayload.quotations ?? []);
    setPrivateRates(ratePayload.rates ?? []);
  }

  async function updateStatus(id: string, status: EnquiryStatus) {
    const response = await fetch("/api/admin/enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (!response.ok) {
      const payload = (await response.json().catch(() => ({}))) as { message?: string };
      setMessage(payload.message ?? "Status could not be updated.");
      return;
    }
    await refresh();
  }

  async function saveQuotation(event: FormEvent) {
    event.preventDefault();
    if (!selected) return;
    const payload = {
      ...quote,
      frozenAt: new Date().toISOString(),
      enquiryReference: selected.reference,
      note: "Rates are frozen on this quotation even if supplier sheets later change. Final confirmation still depends on supplier availability.",
    };
    const response = await fetch("/api/admin/quotations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        enquiryId: selected.id,
        validUntil: quote.validUntil || null,
        fxRate: quote.fxRate ? Number(quote.fxRate) : null,
        fxRecordedOn: quote.fxRecordedOn || null,
        payload,
      }),
    });
    const result = (await response.json().catch(() => ({}))) as { message?: string };
    if (!response.ok) {
      setMessage(result.message ?? "The quotation could not be saved.");
      return;
    }
    setMessage("Quotation saved with frozen rates.");
    await refresh();
  }

  return (
    <div className="mt-8 space-y-8">
      {message ? <p className="rounded-xl bg-white px-4 py-3 text-sm">{message}</p> : null}
      <section className="rounded-xl border border-sand bg-white">
        <div className="border-b border-sand px-4 py-4">
          <h2 className="font-display text-3xl">Enquiry inbox</h2>
        </div>
        <ul>
          {enquiries.map((enquiry) => (
            <li key={enquiry.id} className="border-b border-sand px-4 py-4 last:border-b-0">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button type="button" className="text-left" onClick={() => setSelected(enquiry)}>
                  <p className="font-medium">{enquiry.reference} · {enquiry.kind}</p>
                  <p className="text-sm text-charcoal/60">
                    {String(enquiry.fields.name ?? enquiry.fields.email ?? "No name")} · {enquiry.status}
                  </p>
                </button>
                <select
                  className="rounded-md border border-sand px-2 py-1 text-sm"
                  value={enquiry.status}
                  onChange={(event) => void updateStatus(enquiry.id, event.target.value as EnquiryStatus)}
                >
                  {statuses.map((status) => (
                    <option key={status}>{status}</option>
                  ))}
                </select>
              </div>
            </li>
          ))}
        </ul>
        {enquiries.length === 0 ? <p className="px-4 py-6 text-sm text-charcoal/60">No enquiries yet.</p> : null}
      </section>

      {selected ? (
        <section className="rounded-xl border border-sand bg-white p-5">
          <h2 className="font-display text-3xl">Quotation for {selected.reference}</h2>
          <p className="mt-2 text-sm text-charcoal/70">
            Record supplier availability, occupancy, park fees, transport, extras, exchange-rate date and validity. Rates entered here stay frozen on this record.
          </p>
          <pre className="mt-4 overflow-x-auto rounded-lg bg-cream p-3 text-xs">{JSON.stringify(selected.fields, null, 2)}</pre>
          <form className="mt-4 grid gap-3 md:grid-cols-2" onSubmit={(event) => void saveQuotation(event)}>
            {(
              [
                ["supplierAvailability", "Supplier availability confirmation"],
                ["nationality", "Nationality"],
                ["travelDates", "Travel dates"],
                ["occupancy", "Room allocation and occupancy"],
                ["frozenRates", "Frozen supplier or public rates"],
                ["parkFees", "Park fees"],
                ["transport", "Transport"],
                ["extras", "Optional activities"],
                ["fxRate", "Exchange rate"],
                ["fxRecordedOn", "Exchange-rate date"],
                ["validUntil", "Quotation validity"],
              ] as const
            ).map(([key, label]) => (
              <label key={key} className="text-sm">
                {label}
                <input
                  className="mt-1 w-full rounded-md border border-sand px-3 py-2"
                  value={quote[key]}
                  onChange={(event) => setQuote({ ...quote, [key]: event.target.value })}
                />
              </label>
            ))}
            <div className="text-sm">
              <p>Rate type</p>
              <div className="mt-1">
                <ResidencyToggle
                  value={quote.residency === "resident" ? "resident" : "international"}
                  onChange={(residency) => setQuote({ ...quote, residency })}
                />
              </div>
            </div>
            <div className="md:col-span-2">
              <button type="submit" className="rounded-full bg-forest px-4 py-2 text-sm text-cream">
                Save quotation
              </button>
            </div>
          </form>
        </section>
      ) : null}

      <section className="rounded-xl border border-sand bg-white p-5">
        <h2 className="font-display text-3xl">Quotations</h2>
        <ul className="mt-4 space-y-3">
          {quotations.map((item) => (
            <li key={item.id} className="rounded-lg border border-sand p-3 text-sm">
              <p className="font-medium">{item.id.slice(0, 8)} · {item.status}</p>
              <p className="text-charcoal/60">Valid until {item.valid_until ?? "not set"}</p>
            </li>
          ))}
        </ul>
        {quotations.length === 0 ? <p className="mt-3 text-sm text-charcoal/60">No quotations yet.</p> : null}
      </section>

      <section className="rounded-xl border border-sand bg-white p-5">
        <h2 className="font-display text-3xl">Partners and rates</h2>
        <p className="mt-2 text-sm text-charcoal/70">Public rack and resident figures are listed below. Contract, STO and net rates stay in the private table and are not shown on the public site.</p>
        <ul className="mt-4 grid gap-2 md:grid-cols-2">
          {partnerStays.map((stay) => (
            <li key={stay.id} className="rounded-lg border border-sand p-3 text-sm">
              <p className="font-medium">{stay.name}</p>
              <p className="text-charcoal/60">{stay.location} · {stay.status}</p>
            </li>
          ))}
        </ul>
        <h3 className="mt-6 font-display text-2xl">Public rates on file</h3>
        <ul className="mt-3 space-y-2 text-sm">
          {publicRates.map((rate) => (
            <li key={rate.id}>
              {rate.propertyId}: {rate.currency} {rate.amount} · {rate.audience} · {rate.validFrom} to {rate.validUntil}
            </li>
          ))}
        </ul>
        <h3 className="mt-6 font-display text-2xl">Private rates</h3>
        <p className="mt-2 text-sm text-charcoal/70">{privateRates.length} private rate records. These are admin-only.</p>
      </section>
    </div>
  );
}
