"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/shared/SectionHeading";

const monthFlightTips: Record<string, { tip: string; prices: string }> = {
  January: {
    tip: "Post-holiday dip in prices. Good availability.",
    prices: "Moderate",
  },
  February: {
    tip: "Excellent time to book. Lower demand.",
    prices: "Low to Moderate",
  },
  March: {
    tip: "Shoulder season begins. Good deals available.",
    prices: "Low",
  },
  April: {
    tip: "Rainy season = lowest flight prices of the year.",
    prices: "Lowest",
  },
  May: {
    tip: "Continued low season. Great for budget travelers.",
    prices: "Low",
  },
  June: {
    tip: "Prices start rising. Book 3-4 months ahead.",
    prices: "Moderate to High",
  },
  July: {
    tip: "Peak season begins. Book early for best rates.",
    prices: "High",
  },
  August: {
    tip: "Highest demand. Book 4-6 months in advance.",
    prices: "Highest",
  },
  September: {
    tip: "Great migration peak. Still high demand.",
    prices: "High",
  },
  October: {
    tip: "Shoulder season returns. Good value.",
    prices: "Moderate",
  },
  November: {
    tip: "Short rains. Lower prices and fewer crowds.",
    prices: "Moderate",
  },
  December: {
    tip: "Holiday peak. Book well in advance.",
    prices: "High",
  },
};

const MONTHS = Object.keys(monthFlightTips);

export function FlightsMonthSection() {
  const [selectedMonth, setSelectedMonth] = useState("September");
  const data = monthFlightTips[selectedMonth];

  return (
    <section>
      <SectionHeading
        eyebrow="Flights to Nairobi"
        title="Kenya safari flight prices by month"
        description="Round-trip flights to Nairobi for a Maasai Mara or Amboseli fly-in safari change with the month. Pick your travel month, then book a safari or enquire about flights to Wilson Airport."
      />
      <div className="mt-8 flex flex-wrap gap-2">
        {MONTHS.map((month) => {
          const selected = selectedMonth === month;
          return (
            <button
              key={month}
              type="button"
              onClick={() => setSelectedMonth(month)}
              className={
                selected
                  ? "rounded-full bg-forest px-3 py-1.5 text-sm text-cream"
                  : "rounded-full bg-white px-3 py-1.5 text-sm text-charcoal hover:text-forest"
              }
              aria-pressed={selected}
            >
              {month.slice(0, 3)}
            </button>
          );
        })}
      </div>
      <div className="mt-6 max-w-2xl rounded-xl bg-white p-6">
        <h3 className="font-display text-3xl text-charcoal">{selectedMonth} flights to Kenya</h3>
        <p className="mt-2 leading-relaxed text-charcoal/75">{data.tip}</p>
        <p className="mt-4 text-sm font-medium tracking-wide text-forest uppercase">
          Expected flight prices: {data.prices}
        </p>
      </div>
    </section>
  );
}
