import { DestinationExplorer } from "@/components/destinations/DestinationExplorer";
import { SeasonPlanner } from "@/components/destinations/SeasonPlanner";
import { SafariPackageCard } from "@/components/safari/SafariPackageCard";
import { CatalogHero, catalogFontClass } from "@/components/shared/CatalogHero";
import { loadDestinationCatalog } from "@/lib/destinations/catalog";
import { loadSafariCatalog } from "@/lib/safari/catalog";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Kenya and Tanzania Safari Destinations",
  description:
    "Explore Maasai Mara, Amboseli, Lake Nakuru, Diani Beach, Serengeti and Ngorongoro — the destinations our safari itineraries visit.",
  path: "/destinations",
  keywords: ["Kenya safari destinations", "Tanzania safari parks", "Maasai Mara", "Serengeti", "Diani Beach"],
});

const FEATURED_SLUGS: string[] = [];

export default async function DestinationsPage() {
  const packages = await loadSafariCatalog();
  const destinations = await loadDestinationCatalog();
  const chosen = FEATURED_SLUGS.flatMap((slug) => packages.find((item) => item.slug === slug) ?? []);
  const featured = [...new Set([...chosen, ...packages])].slice(0, 4);
  const seasonal = destinations.map(({ id, name, slug, country, bestTravelPeriod, wildlife }) => ({
    id, name, slug, country, bestTravelPeriod, wildlife,
  }));

  return (
    <div className={`${catalogFontClass()} bg-white`}>
      <CatalogHero
        title="Where the safari takes you"
        text="The parks and coasts our itineraries actually visit — From reserves, craters and mountains to the Indian Ocean beaches."
        image="/images/wildlife/zebras.png"
        alt="Zebras in the wild"
      />
      <DestinationExplorer destinations={destinations} />
      <section className="mx-auto max-w-7xl px-4 pb-10 md:px-6">
        <h2 className="text-2xl font-extrabold tracking-tight md:text-[32px]">When would you like to go?</h2>
        <p className="mt-2 text-sm text-charcoal/60">Pick a month to see which destinations list it as a good time. Seasons are planning windows, not guarantees of a sighting.</p>
        <div className="mt-6">
          <SeasonPlanner destinations={seasonal} />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-16 md:px-6">
        <h2 className="text-2xl font-extrabold tracking-tight md:text-[32px]">Related safari packages</h2>
        <p className="mt-2 text-sm text-charcoal/60">Indicative outlines that use these destinations. Every one is quoted to your dates.</p>
        <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
          {featured.map((item) => (
            <SafariPackageCard key={item.id} safariPackage={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
