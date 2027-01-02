import Image from "next/image";
import Link from "next/link";
import type { AccommodationOption } from "@/types";

export function AccommodationCard({ stay }: { stay: AccommodationOption }) {
  return (
    <article className="min-w-0">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-charcoal/5">
        <Image src={stay.image} alt={stay.imageAlt} fill className="object-cover" sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" />
        <p className="pointer-events-none absolute left-2 top-2 max-w-[90%] truncate rounded-full bg-white px-3 py-1 text-[13px] font-bold text-forest">{stay.category}</p>
      </div>
      <div className="mt-2 px-1">
        <h3 className="line-clamp-2 text-base font-bold leading-snug">{stay.name}</h3>
        <p className="truncate text-sm text-charcoal/60">{stay.area}</p>
        <p className="mt-1 line-clamp-2 text-sm text-charcoal/70">{stay.summary}</p>
      </div>
    </article>
  );
}

export function AccommodationCardLink({ stay, href }: { stay: AccommodationOption; href: string }) {
  return (
    <Link href={href} className="block">
      <AccommodationCard stay={stay} />
    </Link>
  );
}
