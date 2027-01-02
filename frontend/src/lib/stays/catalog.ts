import { cache } from "react";
import { unstable_noStore as noStore } from "next/cache";
import { partnerStays } from "@/data/partners";
import { getSupabase } from "@/lib/supabase/server";
import { readVisibility } from "@/lib/visibility";
import type { PartnerStay } from "@/types";

export const seedPartnerStays = partnerStays;

function isPublicStay(stay: PartnerStay, hidden: Set<string>) {
  return stay.status === "active" && !hidden.has(stay.slug);
}

function sortStays(stays: PartnerStay[]) {
  return [...stays].sort((a, b) => {
    if (a.slug === "enchoro") return -1;
    if (b.slug === "enchoro") return 1;
    return 0;
  });
}

function withDefaults(stay: PartnerStay): PartnerStay {
  const seed = seedPartnerStays.find((item) => item.slug === stay.slug);
  const remoteGallery = stay.gallery?.length ? stay.gallery : [];
  const seedGallery = seed?.gallery ?? [];
  const gallery =
    seedGallery.length > remoteGallery.length && seedGallery.some((item) => item.src.includes("/images/accommodation/"))
      ? seedGallery
      : remoteGallery.length
        ? remoteGallery
        : [{ src: stay.image, alt: stay.imageAlt }];
  return {
    ...stay,
    gallery,
    image: gallery[0]?.src || stay.image || "",
    imageAlt: gallery[0]?.alt || stay.imageAlt,
    policies: stay.policies ?? [],
    importantInformation: stay.importantInformation ?? [],
    accessibility: stay.accessibility ?? [],
    reviews: stay.reviews ?? [],
    priceLabel: stay.priceLabel ?? "",
    status: stay.status ?? "active",
  };
}

async function loadStayIndex(supabase: ReturnType<typeof getSupabase>) {
  const indexed = await supabase.rpc("public_stay_index");
  if (indexed.error || !Array.isArray(indexed.data)) return null;
  return indexed.data as { slug: string; status: string }[];
}

export const loadStayCatalog = cache(async (): Promise<PartnerStay[]> => {
  noStore();
  const hidden = new Set((await readVisibility()).hiddenStays);
  try {
    const supabase = getSupabase();
    const [{ data, error }, index] = await Promise.all([
      supabase.from("accommodation_partners").select("slug, partner, status"),
      loadStayIndex(supabase),
    ]);
    if (error) {
      return sortStays(seedPartnerStays.map(withDefaults).filter((item) => isPublicStay(item, hidden)));
    }

    const remoteRows = data ?? [];
    const remote = remoteRows
      .filter((row) => (row.status ?? "active") === "active")
      .map((row) => withDefaults({ ...(row.partner as PartnerStay), status: (row.status as PartnerStay["status"]) ?? (row.partner as PartnerStay).status }));

    for (const row of index ?? []) {
      if (row.status !== "active") hidden.add(row.slug);
    }
    for (const stay of remote) {
      if (stay.status !== "active") hidden.add(stay.slug);
    }

    const knownSlugs = new Set([
      ...remoteRows.map((row) => row.slug as string),
      ...(index ?? []).map((row) => row.slug),
      ...hidden,
    ]);

    if (remoteRows.length === 0 && !index) {
      return sortStays(seedPartnerStays.map(withDefaults).filter((item) => isPublicStay(item, hidden)));
    }

    const extras = seedPartnerStays
      .filter((item) => !knownSlugs.has(item.slug))
      .map(withDefaults);

    return sortStays([...remote, ...extras].filter((item) => isPublicStay(item, hidden)));
  } catch {
    return sortStays(seedPartnerStays.map(withDefaults).filter((item) => isPublicStay(item, hidden)));
  }
});

export async function loadStay(slug: string) {
  const stays = await loadStayCatalog();
  return stays.find((item) => item.slug === slug);
}

export async function loadStaysForDestination(destinationId: string) {
  const stays = await loadStayCatalog();
  return stays.filter((item) => item.destinationId === destinationId);
}
