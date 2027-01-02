import { Suspense } from "react";
import { SafariFilters } from "@/components/safari/SafariFilters";
import { CatalogHero, catalogFontClass } from "@/components/shared/CatalogHero";
import { loadSafariCatalog } from "@/lib/safari/catalog";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Safari Packages",
  description:
    "Kenya and Tanzania safari itineraries, from a 3-day Maasai Mara journey to Ngorongoro, Serengeti and Diani Beach combinations.",
  path: "/safaris",
  keywords: ["Kenya safari packages", "Tanzania safari itineraries", "Maasai Mara safari", "private safari"],
});

export default async function SafarisPage() {
  const packages = await loadSafariCatalog();
  return (
    <div className={`${catalogFontClass()} bg-white`}>
      <CatalogHero
        title="Safari packages"
        text="Filter by destination, length, accommodation and style. Submit an enquiry for prices and we will get back to you within 2 hours."
        image="/images/wildlife/zebras.png"
        alt="Wildebeest herd on the move"
      />
      <Suspense fallback={<p className="px-4 py-10">Loading itineraries…</p>}>
        <SafariFilters packages={packages} />
      </Suspense>
    </div>
  );
}
