import { Star } from "lucide-react";
import type { StayReview } from "@/types";

function Stars({ value, scale }: { value: number; scale: 5 | 10 }) {
  const filled = scale === 10 ? value / 2 : value;
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${value} out of ${scale}`}>
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          className={`h-4 w-4 ${index < Math.round(filled) ? "fill-gold text-gold" : "text-sand"}`}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

export function StayReviews({ reviews }: { reviews: StayReview[] }) {
  if (reviews.length === 0) {
    return <p className="mt-3 text-sm text-charcoal/70">No public Tripadvisor or Expedia score was confirmed for this stay.</p>;
  }
  return (
    <ul className="mt-4 grid gap-4 md:grid-cols-2">
      {reviews.map((review) => (
        <li key={`${review.source}-${review.url}`} className="rounded-xl border border-sand bg-white p-4">
          <p className="text-sm font-bold text-forest">{review.source}</p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <Stars value={review.score} scale={review.scale} />
            <span className="font-medium">
              {review.score}/{review.scale}
            </span>
            {review.reviewCount ? <span className="text-sm text-charcoal/60">{review.reviewCount.toLocaleString("en-GB")} reviews</span> : null}
          </div>
          {review.stars ? <p className="mt-2 text-sm text-charcoal/70">{review.stars}-star property class</p> : null}
          <a href={review.url} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm text-forest underline">
            Open the {review.source} listing
          </a>
          <p className="mt-2 text-xs text-charcoal/50">Checked {review.checkedOn}. Public scores change.</p>
        </li>
      ))}
    </ul>
  );
}
