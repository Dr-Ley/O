"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";
import { DestinationCard, DestinationCardSkeleton } from "@/components/destinations/DestinationCard";
import type { Destination } from "@/types";

const ALL = "All wildlife";
const countries = ["Kenya", "Tanzania"] as const;
const wildlifeFilters = [ALL, "Lion", "Elephant", "Rhino", "Flamingo", "Beach", "Migration"];
const tap = "transition-transform active:scale-95 motion-reduce:transform-none";
const pill = `flex min-h-11 shrink-0 items-center gap-1 rounded-full border px-4 text-[15px] ${tap}`;
const pillOn = "border-charcoal bg-charcoal font-bold text-white";
const row = "-mx-4 flex gap-2 overflow-x-auto px-4 py-1 [scrollbar-width:none] md:-mx-6 md:px-6";
const grid = "mt-4 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-y-10 lg:grid-cols-4";

function matches(destination: Destination, query: string, wildlife: string) {
  const haystack = `${destination.name} ${destination.description} ${destination.wildlife.join(" ")} ${destination.highlights.join(" ")} ${destination.country}`.toLowerCase();
  const term = query.trim().toLowerCase();
  if (term && !haystack.includes(term)) return false;
  if (wildlife === ALL) return true;
  if (wildlife === "Migration") return haystack.includes("migration") || haystack.includes("wildebeest");
  if (wildlife === "Beach") return ["beach", "reef", "dhow"].some((word) => haystack.includes(word));
  return destination.wildlife.some((item) => item.toLowerCase().includes(wildlife.toLowerCase()));
}

export function DestinationExplorer({ destinations }: { destinations: Destination[] }) {
  const [country, setCountry] = useState<Destination["country"] | "">("");
  const [query, setQuery] = useState("");
  const [wildlife, setWildlife] = useState(ALL);
  const [sheet, setSheet] = useState<"all" | "country" | "wildlife">("all");
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const openFromHash = () => {
      const slug = window.location.hash.slice(1);
      const match = destinations.find((item) => item.slug === slug);
      if (!match) return;
      setCountry(match.country);
      setQuery("");
      setWildlife(ALL);
      document.getElementById(slug)?.scrollIntoView({ behavior: "smooth" });
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [destinations]);

  const results = destinations.filter((item) => (!country || item.country === country) && matches(item, query, wildlife));
  const filtered = Boolean(country || query.trim() || wildlife !== ALL);

  function clear() {
    setCountry("");
    setQuery("");
    setWildlife(ALL);
  }
  function openSheet(group: "all" | "country" | "wildlife") {
    setSheet(group);
    dialog.current?.showModal();
  }

  return (
    <section className="mx-auto max-w-7xl px-4 pb-10 pt-6 md:px-6">
      <h2 className="text-2xl font-extrabold tracking-tight md:text-[32px]">{country ? `${country} destinations` : "All destinations"}</h2>
      <p aria-live="polite" className="text-sm text-charcoal/60">{results.length} {results.length === 1 ? "destination" : "destinations"}</p>

      <label className="mt-3 flex items-center gap-2 rounded-full bg-charcoal/5 px-4 py-3 md:max-w-md">
        <Search className="h-5 w-5" aria-hidden />
        <input type="search" aria-label="Search destinations" placeholder="Search parks, wildlife, coast" value={query} onChange={(event) => setQuery(event.target.value)} className="w-full bg-transparent text-base outline-none" />
      </label>

      <div className="sticky top-20 z-20 -mx-4 bg-white px-4 py-2 md:-mx-6 md:px-6">
        {/* <nav aria-label="Countries" className={row}>
          {[{ slug: "", name: "All countries" }, ...countries.map((item) => ({ slug: item, name: item }))].map((item) => (
            <button key={item.slug || "all"} type="button" onClick={() => setCountry(item.slug as Destination["country"] | "")} aria-pressed={country === item.slug} className={`${pill} ${country === item.slug ? pillOn : "border-transparent bg-charcoal/5"}`}>
              {item.name}
            </button>
          ))}
        </nav> */}
        <div className={row}>
          <button type="button" aria-label="All filters" onClick={() => openSheet("all")} className={`${pill} border-charcoal/15`}>
            <SlidersHorizontal className="h-5 w-5" aria-hidden />
          </button>
          {filtered ? <button type="button" onClick={clear} className="min-h-11 shrink-0 px-2 text-[15px] underline underline-offset-4">Clear filters</button> : null}
          <button type="button" onClick={() => openSheet("country")} className={`${pill} ${country ? pillOn : "border-charcoal/15"}`}>
            Country
            <ChevronDown className="h-4 w-4" aria-hidden />
          </button>
          <button type="button" onClick={() => openSheet("wildlife")} className={`${pill} ${wildlife !== ALL ? pillOn : "border-charcoal/15"}`}>
            Wildlife
            <ChevronDown className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>

      {results.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-lg font-bold">Nothing matches yet</p>
          <button type="button" onClick={clear} className={`mt-4 min-h-12 rounded-full bg-charcoal px-6 font-bold text-white ${tap}`}>Show all destinations</button>
        </div>
      ) : (
        <div className={grid}>
          {results.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>
      )}

      <dialog
        ref={dialog}
        aria-label="Filters"
        onClick={(event) => { if (event.target === dialog.current) dialog.current?.close(); }}
        className="m-0 mt-auto max-h-[80dvh] w-full max-w-none rounded-t-3xl bg-white p-0 backdrop:bg-black/40 md:m-auto md:max-w-lg md:rounded-3xl"
      >
        <div className="p-5">
          <div className="flex items-center justify-between">
            <p className="text-xl font-extrabold">Filters</p>
            <button type="button" aria-label="Close filters" onClick={() => dialog.current?.close()} className="grid h-11 w-11 place-items-center"><X aria-hidden /></button>
          </div>
          {sheet === "all" || sheet === "country" ? (
            <fieldset className="mt-4">
              <legend className="mb-2 font-bold">Country</legend>
              <div className="flex flex-wrap gap-2">
                {countries.map((item) => (
                  <button key={item} type="button" aria-pressed={country === item} onClick={() => setCountry(country === item ? "" : item)} className={`${pill} ${country === item ? pillOn : "border-charcoal/15"}`}>
                    {item}
                  </button>
                ))}
              </div>
            </fieldset>
          ) : null}
          {sheet === "all" || sheet === "wildlife" ? (
            <fieldset className="mt-4">
              <legend className="mb-2 font-bold">Wildlife</legend>
              <div className="flex flex-wrap gap-2">
                {wildlifeFilters.map((item) => (
                  <button key={item} type="button" aria-pressed={wildlife === item} onClick={() => setWildlife(item)} className={`${pill} ${wildlife === item ? pillOn : "border-charcoal/15"}`}>
                    {item}
                  </button>
                ))}
              </div>
            </fieldset>
          ) : null}
          <button type="button" onClick={() => dialog.current?.close()} className={`mt-6 min-h-12 w-full rounded-full bg-forest font-bold text-white ${tap}`}>
            Show {results.length} {results.length === 1 ? "destination" : "destinations"}
          </button>
        </div>
      </dialog>
    </section>
  );
}

export function DestinationExplorerSkeleton() {
  return (
    <div role="status" className="mx-auto max-w-7xl px-4 py-6 md:px-6">
      <span className="sr-only">Loading destinations</span>
      <div className={grid}>
        {[0, 1, 2, 3].map((key) => (
          <DestinationCardSkeleton key={key} />
        ))}
      </div>
    </div>
  );
}
