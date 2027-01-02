import { cache } from "react";
import { unstable_noStore as noStore } from "next/cache";
import { destinations } from "@/data/destinations";
import { readVisibility } from "@/lib/visibility";
import type { Destination } from "@/types";

export const loadDestinationCatalog = cache(async (): Promise<Destination[]> => {
  noStore();
  const { hiddenDestinations } = await readVisibility();
  const hidden = new Set(hiddenDestinations);
  return destinations
    .filter((destination) => !hidden.has(destination.slug))
    .map((destination) => ({ ...destination, status: "active" as const }));
});

export async function loadDestination(slug: string) {
  const catalog = await loadDestinationCatalog();
  return catalog.find((item) => item.slug === slug);
}

export async function loadAdminDestinations() {
  const { hiddenDestinations } = await readVisibility();
  const hidden = new Set(hiddenDestinations);
  return destinations.map((destination) => ({
    ...destination,
    status: hidden.has(destination.slug) ? ("draft" as const) : ("active" as const),
  }));
}
