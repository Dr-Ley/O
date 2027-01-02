import Image from "next/image";
import Link from "next/link";
import { destinationHref } from "@/data/destinations";
import type { Destination } from "@/types";

export function DestinationCard({ destination }: { destination: Destination }) {
  const href = destinationHref(destination);
  return (
    <article id={destination.slug} className="min-w-0 scroll-mt-28">
      <Link href={href} className="block">
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-charcoal/5">
          <Image
            src={destination.image}
            alt={destination.imageAlt}
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
          />
          {destination.badge ? (
            <p className="pointer-events-none absolute left-2 top-2 max-w-[90%] truncate rounded-full bg-white px-3 py-1 text-[13px] font-bold text-forest">
              {destination.badge}
            </p>
          ) : (
            <p className="pointer-events-none absolute left-2 top-2 max-w-[90%] truncate rounded-full bg-white px-3 py-1 text-[13px] font-bold text-forest">
              {destination.country}
            </p>
          )}
        </div>
        <div className="mt-2 px-1">
          <h3 className="line-clamp-2 text-base font-bold leading-snug">{destination.name}</h3>
          <p className="truncate text-sm text-charcoal/60">{destination.region}</p>
          <p className="mt-1 line-clamp-2 text-sm text-charcoal/70">{destination.cardText}</p>
        </div>
      </Link>
    </article>
  );
}

export function DestinationCardSkeleton() {
  return (
    <div aria-hidden="true" className="min-w-0 motion-safe:animate-pulse">
      <div className="aspect-square rounded-2xl bg-charcoal/10" />
      <div className="mt-2 h-4 w-2/3 rounded bg-charcoal/10" />
      <div className="mt-2 h-3 w-1/2 rounded bg-charcoal/10" />
    </div>
  );
}
