import Link from "next/link";
import { MediaFill } from "@/components/shared/MediaFill";
import type { SafariPackage } from "@/types";
import { coverImage } from "@/lib/utils";

export function SafariPackageCard({ safariPackage }: { safariPackage: SafariPackage }) {
  const { slug, title, duration, destinations, countryLabel, image, imageAlt } = safariPackage;
  const href = `/safaris/${slug}`;
  const price = safariPackage.price?.trim() || "Price on request";

  return (
    <article className="min-w-0">
      <Link href={href} className="block">
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-charcoal/5">
          <MediaFill src={coverImage(image)} alt={imageAlt} sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" />
          <p className="pointer-events-none absolute left-2 top-2 max-w-[90%] truncate rounded-full bg-white px-3 py-1 text-[13px] font-bold text-forest">
            {duration} {Number(duration) === 1 ? "day" : "days"}
          </p>
        </div>
        <div className="mt-2 px-1">
          <h3 className="line-clamp-2 text-base font-bold leading-snug">{title}</h3>
          <p className="truncate text-sm text-charcoal/60">{destinations.join(" · ") || countryLabel}</p>
          <p className="mt-1 text-base font-bold">{price}</p>
        </div>
      </Link>
    </article>
  );
}
