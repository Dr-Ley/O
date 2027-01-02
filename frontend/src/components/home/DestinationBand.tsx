"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DestinationCard } from "@/components/destinations/DestinationCard";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import type { Destination } from "@/types";

const PREVIEW_COUNT = 4;

export function DestinationBand({
  title,
  text,
  country,
  destinations,
  tone = "cream",
}: {
  title: string;
  text: string;
  country: "Kenya" | "Tanzania";
  destinations: Destination[];
  tone?: "cream" | "white";
}) {
  const [expanded, setExpanded] = useState(false);
  const items = destinations
    .filter((item) => item.country === country)
    .sort((a, b) => (a.homeOrder ?? 1000) - (b.homeOrder ?? 1000) || a.name.localeCompare(b.name));

  if (items.length === 0) return null;

  const visible = expanded ? items : items.slice(0, PREVIEW_COUNT);
  const hasMore = items.length > PREVIEW_COUNT;

  return (
    <section
      className={tone === "white" ? "bg-white py-20 md:py-24" : "bg-cream py-20 md:py-24"}
    >
      <Container>
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <SectionHeading title={title} description={text} />
          </div>

          <Link
            href="/destinations"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-forest transition-colors hover:text-[#7a6030] motion-reduce:transition-none"
          >
            All destinations
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
          {visible.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>

        {hasMore ? (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-forest px-6 text-sm font-bold text-forest transition-colors hover:bg-forest hover:text-white"
            >
              {expanded ? "See less" : "See more"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
