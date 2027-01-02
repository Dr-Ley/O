"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { destinationsWithTours } from "@/data/destinations";

type Destination = Pick<
  ReturnType<typeof destinationsWithTours>[number],
  "id" | "name" | "slug" | "country" | "bestTravelPeriod" | "wildlife"
>;

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

// Case-sensitive on purpose, so the verb "may" is never read as the month.
const MONTH = "(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|June?|July?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\\b";
const QUALIFIER = "(?:(?:early|mid|late)[-\\s]+)?";
const CLAUSE_BREAK = /[.;()]|,?\s*(?=\b(?:except|excluding|avoid|but|outside|although|though|while|whereas|with|after|before)\b)/i;
const NEGATIVE = /\b(?:avoid|except|excluding|outside|not|rain|rains|rainy|wettest|closed)\b/i;

const indexOf = (name: string) => MONTHS.findIndex((m) => m.startsWith(name.slice(0, 3)));

/** Months explicitly named (or ranged) in the text. Nothing is inferred from words like "dry season". */
function monthsFromText(text: string): Set<number> {
  const included = new Set<number>();
  const excluded = new Set<number>();

  for (const clause of text.split(CLAUSE_BREAK)) {
    const target = NEGATIVE.test(clause) ? excluded : included;

    if (/year[-\s]round|all year/i.test(clause)) {
      MONTHS.forEach((_, i) => target.add(i));
    }

    const joiner = /\bbetween\b/i.test(clause)
      ? "(?:and|to|[-–—])"
      : "(?:to|through|until|[-–—])";
    const range = new RegExp(`\\b${MONTH}\\s*${joiner}\\s*${QUALIFIER}${MONTH}`, "g");

    const rest = clause.replace(range, (_, from: string, to: string) => {
      const end = indexOf(to);
      for (let i = indexOf(from); ; i = (i + 1) % 12) {
        target.add(i);
        if (i === end) break;
      }
      return " ";
    });

    for (const match of rest.matchAll(new RegExp(`\\b${MONTH}`, "g"))) {
      target.add(indexOf(match[1]));
    }
  }

  excluded.forEach((i) => included.delete(i));
  return included;
}

export function SeasonPlanner({ destinations }: { destinations: Destination[] }) {
  const [month, setMonth] = useState<number | null>(null);

  const parsed = useMemo(
    () => destinations.map((d) => ({ ...d, months: monthsFromText(d.bestTravelPeriod) })),
    [destinations],
  );

  const matches = month === null ? [] : parsed.filter((d) => d.months.has(month));
  const unlisted = parsed.filter((d) => d.months.size === 0);
  const monthName = month === null ? "" : MONTHS[month];
  const enquiry = (slug: string) => ({ pathname: "/contact", query: { destination: slug, month: monthName } });

  return (
    <div className="overflow-hidden rounded-2xl border border-sand bg-[#faf8f2]">
      <fieldset className="bg-[#183c2b] p-4 sm:p-6">
        <legend className="sr-only">Month you want to travel</legend>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-12">
          {MONTHS.map((name, i) => (
            <label key={name} className="cursor-pointer">
              <input
                type="radio"
                name="travel-month"
                className="peer sr-only"
                checked={month === i}
                onChange={() => setMonth(i)}
              />
              <span className="flex min-h-11 items-center justify-center rounded-lg border border-white/20 text-sm text-white transition-colors hover:border-[#b99a5a] peer-checked:border-[#b99a5a] peer-checked:bg-[#b99a5a] peer-checked:font-semibold peer-checked:text-[#183c2b] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white">
                <span aria-hidden="true">{name.slice(0, 3)}</span>
                <span className="sr-only">{name}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="p-4 sm:p-6">
        <p role="status" className="font-display text-2xl text-[#183c2b]">
          {month === null
            ? "Choose a month to see where to go."
            : matches.length
              ? `${matches.length} ${matches.length === 1 ? "destination suits" : "destinations suit"} ${monthName}`
              : `No destination lists ${monthName} as a best time.`}
        </p>

        {month !== null && (
          <div
            key={month}
            className="motion-safe:transition motion-safe:duration-300 motion-safe:starting:translate-y-2 motion-safe:starting:opacity-0"
          >
            <ul className="mt-3 divide-y divide-sand">
              {matches.map((d) => (
                <li key={d.id} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                  <div>
                    <h3 className="font-display text-xl">
                      {d.name} <span className="font-sans text-sm text-charcoal/70">{d.country}</span>
                    </h3>
                    <p className="mt-1 max-w-prose text-sm text-charcoal/75">{d.bestTravelPeriod}</p>
                    <p className="mt-1 text-sm text-[#7a6030]">{d.wildlife.slice(0, 4).join(", ")}</p>
                  </div>
                  <Link href={enquiry(d.slug)} className="btn shrink-0 border-none bg-[#183c2b] text-white hover:bg-[#24533c]">
                    Enquire about {monthName}
                    <span className="sr-only"> in {d.name}</span>
                  </Link>
                </li>
              ))}
            </ul>

            {unlisted.length > 0 && (
              <p className="mt-3 border-t border-sand pt-4 text-sm leading-relaxed text-charcoal/75">
                Ask us about timing for{" "}
                {unlisted.map((d, i) => (
                  <span key={d.id}>
                    {i > 0 && ", "}
                    <Link href={enquiry(d.slug)} className="font-medium text-[#7a6030] underline underline-offset-4">
                      {d.name}
                    </Link>
                  </span>
                ))}
                .
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}