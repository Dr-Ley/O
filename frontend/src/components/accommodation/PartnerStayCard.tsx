"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { PartnerStay } from "@/types";
import { stayPriceLabel } from "@/lib/rates/publish";

export function PartnerStayCard({ stay }: { stay: PartnerStay }) {
  const photos = stay.gallery.length ? stay.gallery.slice(0, 5) : [{ src: stay.image, alt: stay.imageAlt }];
  const [slide, setSlide] = useState(0);
  const tripadvisor = stay.reviews.find((review) => review.source === "Tripadvisor");
  const href = `/accommodations/${stay.slug}`;

  return (
    <article className="min-w-0">
      <div className="relative overflow-hidden rounded-2xl bg-charcoal/5">
        <div
          onScroll={(event) => setSlide(Math.round(event.currentTarget.scrollLeft / event.currentTarget.clientWidth))}
          className="flex aspect-square snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]"
        >
          {photos.map((photo) => (
            <Link key={photo.src} href={href} className="relative h-full w-full shrink-0 snap-center">
              <Image src={photo.src} alt={photo.alt} fill className="object-cover" sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" />
            </Link>
          ))}
        </div>
        <p className="pointer-events-none absolute left-2 top-2 max-w-[90%] truncate rounded-full bg-white px-3 py-1 text-[13px] font-bold text-forest">{stay.category}</p>
        {photos.length > 1 ? (
          <div aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 flex gap-1">
            {photos.map((_, position) => (
              <span key={position} className={`h-1.5 rounded-full shadow transition-all ${position === slide ? "w-4 bg-white" : "w-1.5 bg-white/60"}`} />
            ))}
          </div>
        ) : null}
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
