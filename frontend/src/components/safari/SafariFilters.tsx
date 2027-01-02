"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";
import type { SafariPackage } from "@/types";
import { SafariPackageCard } from "@/components/safari/SafariPackageCard";

const durations = ["3–5 days", "6–8 days", "9+ days"];
const tap = "transition-transform active:scale-95 motion-reduce:transform-none";
const pill = `flex min-h-11 shrink-0 items-center gap-1 rounded-full border px-4 text-[15px] ${tap}`;
const pillOn = "border-charcoal bg-charcoal font-bold text-white";
const row = "-mx-4 flex gap-2 overflow-x-auto px-4 py-1 [scrollbar-width:none] md:-mx-6 md:px-6";
const grid = "mt-4 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-y-10 lg:grid-cols-4";

function packageIntent(item: SafariPackage) {
  if (item.buyingIntent) return item.buyingIntent;
  if (item.safariType === "Fly-in") return "Fly-in";
  if (item.safariType === "Climbing") return "Climbing";
  if (item.safariType === "Beach" || item.safariType === "Combined") return item.safariType === "Beach" ? "Beach and bush" : "Kenya and Tanzania";
  if (item.duration >= 9) return "Extended Kenya";
  if (item.duration <= 5) return "Short safari";
  return "Kenya circuit";
}

export function SafariFilters({ packages }: { packages: SafariPackage[] }) {
  const params = useSearchParams();
  const requestedDestination = params.get("destination");
  const [destination, setDestination] = useState(() =>
    requestedDestination && packages.some((item) => item.destinations.includes(requestedDestination))
      ? requestedDestination
      : "",
  );
  const [duration, setDuration] = useState("");
  const [accommodation, setAccommodation] = useState("");
  const [safariType, setSafariType] = useState(params.get("type") ?? "");
  const [groupStyle, setGroupStyle] = useState("");
  const [country, setCountry] = useState("");
  const [query, setQuery] = useState("");
  const [sheet, setSheet] = useState<"all" | "destination" | "duration" | "type" | "stay" | "style" | "country">("all");
  const dialog = useRef<HTMLDialogElement>(null);

  const destinationOptions = useMemo(
    () => Array.from(new Set(packages.flatMap((item) => item.destinations))),
    [packages],
  );
  const typeOptions = Array.from(new Set(packages.map((item) => item.safariType)));
  const accommodationOptions = Array.from(new Set(packages.map((item) => item.accommodation)));
  const countryOptions = Array.from(new Set(packages.map((item) => item.countryLabel)));

  useEffect(() => {
    if (requestedDestination && destinationOptions.includes(requestedDestination)) {
      setDestination(requestedDestination);
    }
  }, [requestedDestination, destinationOptions]);

  const needle = query.trim().toLowerCase();
  const results = packages.filter((item) => {
    if (destination && !item.destinations.includes(destination)) return false;
    if (duration === "3–5 days" && (item.duration < 3 || item.duration > 5)) return false;
    if (duration === "6–8 days" && (item.duration < 6 || item.duration > 8)) return false;
    if (duration === "9+ days" && item.duration < 9) return false;
    if (accommodation && item.accommodation !== accommodation) return false;
    if (safariType && item.safariType !== safariType) return false;
    if (groupStyle === "Private" && item.groupStyle === "Group") return false;
    if (groupStyle === "Group" && item.groupStyle === "Private") return false;
    if (country && item.countryLabel !== country) return false;
    if (needle && !`${item.title} ${item.destinations.join(" ")} ${item.countryLabel} ${item.safariType}`.toLowerCase().includes(needle)) return false;
    return true;
  });
  const filtered = Boolean(destination || duration || accommodation || safariType || groupStyle || country || needle);

  function clear() {
    setDestination("");
    setDuration("");
    setAccommodation("");
    setSafariType("");
    setGroupStyle("");
    setCountry("");
    setQuery("");
  }
  function openSheet(group: typeof sheet) {
    setSheet(group);
    dialog.current?.showModal();
  }

  const groups = [
    { id: "country" as const, label: "Country", options: countryOptions, selected: country, select: (value: string) => setCountry(country === value ? "" : value) },
    { id: "destination" as const, label: "Destination", options: destinationOptions, selected: destination, select: (value: string) => setDestination(destination === value ? "" : value) },
    { id: "duration" as const, label: "Duration", options: durations, selected: duration, select: (value: string) => setDuration(duration === value ? "" : value) },
    { id: "type" as const, label: "Safari type", options: typeOptions, selected: safariType, select: (value: string) => setSafariType(safariType === value ? "" : value) },
    { id: "stay" as const, label: "Stay", options: accommodationOptions, selected: accommodation, select: (value: string) => setAccommodation(accommodation === value ? "" : value) },
    { id: "style" as const, label: "Private or group", options: ["Private", "Group"], selected: groupStyle, select: (value: string) => setGroupStyle(groupStyle === value ? "" : value) },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 pb-10 pt-6 md:px-6">
      <h2 className="text-2xl font-extrabold tracking-tight md:text-[32px]">{destination ? `Safaris in ${destination}` : "All safari packages"}</h2>
      <p aria-live="polite" className="text-sm text-charcoal/60">{results.length} {results.length === 1 ? "itinerary" : "itineraries"}</p>

      <label className="mt-3 flex items-center gap-2 rounded-full bg-charcoal/5 px-4 py-3 md:max-w-md">
        <Search className="h-5 w-5" aria-hidden />
        <input data-testid="safari-filters" type="search" aria-label="Search safaris" placeholder="Search by name or destination" value={query} onChange={(event) => setQuery(event.target.value)} className="w-full bg-transparent text-base outline-none" />
      </label>

      <div className="sticky top-20 z-20 -mx-4 bg-white px-4 py-2 md:-mx-6 md:px-6">
        {/* <nav aria-label="Destinations" className={row}>
          {["", ...destinationOptions].map((item) => (
            <button key={item || "all"} type="button" data-testid={item ? undefined : "filter-destination"} onClick={() => setDestination(item)} aria-pressed={destination === item} className={`${pill} ${destination === item ? pillOn : "border-transparent bg-charcoal/5"}`}>
              {item || "All"}
            </button>
          ))}
        </nav> */}
        <div className={row}>
          <button type="button" aria-label="All filters" onClick={() => openSheet("all")} className={`${pill} border-charcoal/15`}>
            <SlidersHorizontal className="h-5 w-5" aria-hidden />
          </button>
          {filtered ? <button type="button" onClick={clear} className="min-h-11 shrink-0 px-2 text-[15px] underline underline-offset-4">Clear filters</button> : null}
          {groups.map((group) => (
            <button key={group.id} type="button" onClick={() => openSheet(group.id)} className={`${pill} ${group.selected ? pillOn : "border-charcoal/15"}`}>
              {group.label}
              <ChevronDown className="h-4 w-4" aria-hidden />
            </button>
          ))}
        </div>
      </div>

      {results.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-lg font-bold">Nothing matches yet</p>
          <button type="button" onClick={clear} className={`mt-4 min-h-12 rounded-full bg-charcoal px-6 font-bold text-white ${tap}`}>Show all itineraries</button>
        </div>
      ) : (
        <div className={grid}>
          {results.map((item) => (
            <SafariPackageCard key={item.id} safariPackage={item} />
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
          {groups.filter((group) => sheet === "all" || sheet === group.id).map((group) => (
            <fieldset key={group.id} className="mt-4">
              <legend className="mb-2 font-bold">{group.label}</legend>
              <div className="flex flex-wrap gap-2">
                {group.options.map((value) => (
                  <button key={value} type="button" aria-pressed={group.selected === value} onClick={() => group.select(value)} className={`${pill} ${group.selected === value ? pillOn : "border-charcoal/15"}`}>
                    {value}
                  </button>
                ))}
              </div>
            </fieldset>
          ))}
          <button type="button" onClick={() => dialog.current?.close()} className={`mt-6 min-h-12 w-full rounded-full bg-forest font-bold text-white ${tap}`}>
            Show {results.length} {results.length === 1 ? "itinerary" : "itineraries"}
          </button>
        </div>
      </dialog>
    </section>
  );
}
