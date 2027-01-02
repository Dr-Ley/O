"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type MouseEvent } from "react";
import { ChevronDown, Plus, Search, SlidersHorizontal, X } from "lucide-react";
import type { PartnerStay } from "@/types";
import { stayPriceLabel } from "@/lib/rates/publish";

type Place = { slug: string; name: string; country: "Kenya" | "Tanzania" };
type Group = "country" | "destination" | "type" | "meal";

const tap = "transition-transform active:scale-95 motion-reduce:transform-none";
const pill = `flex min-h-11 shrink-0 items-center gap-1 rounded-full border px-4 text-[15px] ${tap}`;
const pillOn = "border-charcoal bg-charcoal font-bold text-white";
const row = "-mx-4 flex gap-2 overflow-x-auto px-4 py-1 [scrollbar-width:none] md:-mx-6 md:px-6";
const unique = (values: string[]) => [...new Set(values)].sort();
const toggle = (list: string[], value: string) => (list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
const countries = ["Kenya", "Tanzania"] as const;

function StayCard({ stay, eager }: { stay: PartnerStay; eager: boolean }) {
  const [photo, setPhoto] = useState(0);
  const images = stay.gallery.length ? stay.gallery.slice(0, 5) : [{ src: stay.image, alt: stay.imageAlt }];
  const href = `/accommodations/${stay.slug}`;
  const tripadvisor = stay.reviews.find((review) => review.source === "Tripadvisor");

  return (
    <article className="min-w-0">
      <div className="relative overflow-hidden rounded-2xl bg-charcoal/5">
        <div
          onScroll={(event) => setPhoto(Math.round(event.currentTarget.scrollLeft / event.currentTarget.clientWidth))}
          className="flex aspect-square snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]"
        >
          {images.map((image, position) => (
            <Link key={position} href={href} className="relative h-full w-full shrink-0 snap-center">
              <Image src={image.src} alt={image.alt || stay.name} fill priority={eager && position === 0} className="object-cover" sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" />
            </Link>
          ))}
        </div>
        <p className="pointer-events-none absolute left-2 top-2 max-w-[90%] truncate rounded-full bg-white px-3 py-1 text-[13px] font-bold text-forest">{stay.category}</p>
        {images.length > 1 ? (
          <div aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 flex gap-1">
            {images.map((_, position) => (
              <span key={position} className={`h-1.5 rounded-full shadow transition-all ${position === photo ? "w-4 bg-white" : "w-1.5 bg-white/60"}`} />
            ))}
          </div>
        ) : null}
        <Link href={`${href}#enquiry`} aria-label={`Enquire about ${stay.name}`} className={`absolute bottom-2 right-2 grid h-11 w-11 place-items-center rounded-full bg-white text-charcoal shadow-lg ${tap}`}>
          <Plus className="h-5 w-5" aria-hidden />
        </Link>
      </div>
      <Link href={href} className="mt-2 block px-1">
        <h3 className="line-clamp-2 text-base font-bold leading-snug">{stay.name}</h3>
        <p className="truncate text-sm text-charcoal/60">{stay.location}</p>
        {tripadvisor ? <p className="text-sm text-charcoal/60">Tripadvisor {tripadvisor.score}/5</p> : null}
        <p className="mt-1 text-base font-bold">{stayPriceLabel(stay)}</p>
      </Link>
    </article>
  );
}

export function StayCatalog({
  stays,
  places,
  initialDestination,
  initialCountry = "",
}: {
  stays: PartnerStay[];
  places: Place[];
  initialDestination: string;
  initialCountry?: string;
}) {
  const [country, setCountry] = useState(initialCountry);
  const [destination, setDestination] = useState(initialDestination);
  const [types, setTypes] = useState<string[]>([]);
  const [meals, setMeals] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const [sheet, setSheet] = useState<Group | "all">("all");
  const dialog = useRef<HTMLDialogElement>(null);
  const top = useRef<HTMLElement>(null);

  const placeBySlug = Object.fromEntries(places.map((place) => [place.slug, place]));
  const needle = query.trim().toLowerCase();
  const results = stays.filter((stay) => {
    if (stay.status !== "active") return false;
    const place = placeBySlug[stay.destinationId];
    return (
      (!country || place?.country === country) &&
      (!destination || stay.destinationId === destination) &&
      (!types.length || types.includes(stay.category)) &&
      (!meals.length || stay.mealPlans.some((plan) => meals.includes(plan))) &&
      (!needle || `${stay.name} ${stay.location} ${stay.category} ${place?.country ?? ""}`.toLowerCase().includes(needle))
    );
  });
  const available = places.filter((place) => stays.some((stay) => stay.destinationId === place.slug) && (!country || place.country === country));
  const destinationName = places.find((place) => place.slug === destination)?.name;
  const filtered = Boolean(country || destination || types.length || meals.length || needle);

  function catalogUrl(nextCountry: string, nextDestination: string) {
    const params = new URLSearchParams();
    if (nextCountry) params.set("country", nextCountry);
    if (nextDestination) params.set("destination", nextDestination);
    const queryString = params.toString();
    return queryString ? `/accommodations?${queryString}` : "/accommodations";
  }
  function chooseCountry(next: string) {
    const keepDestination = destination && placeBySlug[destination]?.country === next ? destination : next ? "" : destination;
    setCountry(next);
    setDestination(keepDestination);
    window.history.replaceState(null, "", catalogUrl(next, keepDestination));
  }
  function choose(slug: string) {
    const nextCountry = slug ? placeBySlug[slug]?.country ?? country : country;
    setDestination(slug);
    if (slug) setCountry(nextCountry);
    window.history.replaceState(null, "", catalogUrl(slug ? nextCountry : country, slug));
  }
  function pick(event: MouseEvent, slug: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    choose(slug);
  }
  function clear() {
    setCountry("");
    setDestination("");
    setTypes([]);
    setMeals([]);
    setQuery("");
    window.history.replaceState(null, "", "/accommodations");
  }
  function openSheet(group: Group | "all") {
    setSheet(group);
    dialog.current?.showModal();
  }

  const groups = [
    { id: "country" as const, label: "Country", options: countries.map((value) => [value, value] as [string, string]), selected: [country], select: (value: string) => chooseCountry(value === country ? "" : value) },
    { id: "destination" as const, label: "Destination", options: available.map((place) => [place.slug, place.name] as [string, string]), selected: [destination], select: (value: string) => choose(value === destination ? "" : value) },
    { id: "type" as const, label: "Stay type", options: unique(stays.map((stay) => stay.category)).map((value) => [value, value] as [string, string]), selected: types, select: (value: string) => setTypes(toggle(types, value)) },
    { id: "meal" as const, label: "Meal plan", options: unique(stays.flatMap((stay) => stay.mealPlans)).map((value) => [value, value] as [string, string]), selected: meals, select: (value: string) => setMeals(toggle(meals, value)) },
  ];
  const grid = "mt-4 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-y-10 lg:grid-cols-4";
  const heading = destinationName ? `Stays in ${destinationName}` : country ? `Stays in ${country}` : "All stays";

  return (
    <section ref={top} className="mx-auto max-w-7xl scroll-mt-20 px-4 pb-10 pt-6 md:px-6">
      <h2 className="text-2xl font-extrabold tracking-tight md:text-[32px]">{heading}</h2>
      <p aria-live="polite" className="text-sm text-charcoal/60">{results.length} {results.length === 1 ? "stay" : "stays"}</p>

      <label className="mt-3 flex items-center gap-2 rounded-full bg-charcoal/5 px-4 py-3 md:max-w-md">
        <Search className="h-5 w-5" aria-hidden />
        <input type="search" aria-label="Search stays" placeholder="Search by name, place or country" value={query} onChange={(event) => setQuery(event.target.value)} className="w-full bg-transparent text-base outline-none" />
      </label>

      <div className="sticky top-20 z-20 -mx-4 bg-white px-4 py-2 md:-mx-6 md:px-6">
        {/* <nav aria-label="Countries" className={row}>
          {[{ slug: "", name: "All countries" }, ...countries.map((item) => ({ slug: item, name: item }))].map((item) => (
            <button key={item.slug || "all-countries"} type="button" onClick={() => chooseCountry(item.slug)} aria-pressed={country === item.slug} className={`${pill} ${country === item.slug ? pillOn : "border-transparent bg-charcoal/5"}`}>
              {item.name}
            </button>
          ))}
        </nav>
        <nav aria-label="Destinations" className={row}>
          {[{ slug: "", name: "All" }, ...available].map((place) => (
            <a key={place.slug || "all"} href={place.slug ? `/accommodations?destination=${place.slug}` : "/accommodations"} onClick={(event) => pick(event, place.slug)} aria-current={destination === place.slug ? "true" : undefined} className={`${pill} ${destination === place.slug ? pillOn : "border-transparent bg-charcoal/5"}`}>
              {place.name}
            </a>
          ))}
        </nav> */}
        <div className={row}>
          <button type="button" aria-label="All filters" onClick={() => openSheet("all")} className={`${pill} border-charcoal/15`}>
            <SlidersHorizontal className="h-5 w-5" aria-hidden />
          </button>
          {filtered ? <button type="button" onClick={clear} className="min-h-11 shrink-0 px-2 text-[15px] underline underline-offset-4">Clear filters</button> : null}
          {groups.map((group) => (
            <button key={group.id} type="button" onClick={() => openSheet(group.id)} className={`${pill} ${group.selected.some(Boolean) ? pillOn : "border-charcoal/15"}`}>
              {group.label}
              <ChevronDown className="h-4 w-4" aria-hidden />
            </button>
          ))}
        </div>
      </div>

      {results.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-lg font-bold">Nothing matches yet</p>
          <button type="button" onClick={clear} className={`mt-4 min-h-12 rounded-full bg-charcoal px-6 font-bold text-white ${tap}`}>Show all stays</button>
        </div>
      ) : (
        <>
          <div className={grid}>
            {results.slice(0, 4).map((stay, index) => <StayCard key={stay.id} stay={stay} eager={index < 2} />)}
          </div>
          {results.length > 4 ? (
            <>
              <div className="relative -mx-4 my-8 flex h-[60svh] max-h-[34rem] items-end justify-center overflow-hidden md:mx-0 md:my-10 md:rounded-3xl">
                <Image src="/images/destinations/group-joining.png" alt="" fill className="object-cover" sizes="100vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="relative px-6 pb-8 text-center text-white">
                  <p className="text-4xl font-extrabold leading-none tracking-tight md:text-6xl">Where to next?</p>
                  <button type="button" onClick={() => { top.current?.scrollIntoView({ behavior: "smooth" }); openSheet("destination"); }} className={`mt-4 min-h-12 rounded-full bg-white px-8 font-bold text-charcoal ${tap}`}>
                    Choose a destination
                  </button>
                </div>
              </div>
              <div className={grid}>
                {results.slice(4).map((stay) => <StayCard key={stay.id} stay={stay} eager={false} />)}
              </div>
            </>
          ) : null}
        </>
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
                {group.options.map(([value, label]) => (
                  <button key={value} type="button" aria-pressed={group.selected.includes(value)} onClick={() => group.select(value)} className={`${pill} ${group.selected.includes(value) ? pillOn : "border-charcoal/15"}`}>
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>
          ))}
          <button type="button" onClick={() => dialog.current?.close()} className={`mt-6 min-h-12 w-full rounded-full bg-forest font-bold text-white ${tap}`}>
            Show {results.length} {results.length === 1 ? "stay" : "stays"}
          </button>
        </div>
      </dialog>
    </section>
  );
}
