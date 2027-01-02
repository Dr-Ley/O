import { StayCatalog } from "@/components/accommodation/StayCatalog";
import { CatalogHero, catalogFontClass } from "@/components/shared/CatalogHero";
import { getDestination } from "@/data/destinations";
import { loadDestinationCatalog } from "@/lib/destinations/catalog";
import { pageMeta } from "@/lib/metadata";
import { loadStayCatalog } from "@/lib/stays/catalog";

const SITE = "https://www.africanhomeadventure.com";

type Search = { destination?: string; country?: string };

export async function generateMetadata({ searchParams }: { searchParams: Promise<Search> }) {
  const params = await searchParams;
  const destination = params.destination ? getDestination(params.destination) : undefined;
  const country = params.country === "Kenya" || params.country === "Tanzania" ? params.country : undefined;
  const stays = await loadStayCatalog();
  const names = stays.slice(0, 8).map((stay) => stay.name).join(", ");
  return pageMeta({
    title: destination
      ? `${destination.name} lodges, camps and hotels`
      : country
        ? `${country} safari lodges, camps and beach stays`
        : "Safari lodges, tented camps and beach stays in Kenya and Tanzania",
    description: destination
      ? `Book ${destination.name} accommodation with African Home Adventure Safaris, including partner lodges and camps such as ${names}.`
      : `Find Kenya and Tanzania safari accommodation: Muthu Keekorok Lodge, Mara camps, Nairobi hotels and Diani beach stays. ${names}.`,
    path: destination ? `/accommodations?destination=${destination.slug}` : country ? `/accommodations?country=${country}` : "/accommodations",
    image: "/images/accommodation/muthu_keekorok_lodge/1.png",
    keywords: [
      "Kenya safari lodges",
      "Tanzania tented camps",
      "Muthu Keekorok Lodge",
      "Maasai Mara accommodation",
      "Diani beach hotels",
      "African Home Adventure Safaris stays",
    ],
  });
}

export default async function AccommodationsPage({ searchParams }: { searchParams: Promise<Search> }) {
  const params = await searchParams;
  const destination = params.destination ? getDestination(params.destination) : undefined;
  const country = params.country === "Kenya" || params.country === "Tanzania" ? params.country : "";
  const stays = await loadStayCatalog();
  const places = (await loadDestinationCatalog()).map(({ slug, name, country: placeCountry }) => ({ slug, name, country: placeCountry }));
  const listed = stays.filter((stay) => {
    const place = places.find((item) => item.slug === stay.destinationId);
    return (!destination || stay.destinationId === destination.slug) && (!country || place?.country === country);
  });
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Partner safari accommodation",
    itemListElement: listed.map((stay, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "LodgingBusiness",
        name: stay.name,
        description: stay.summary,
        image: new URL(stay.image, SITE).toString(),
        url: `${SITE}/accommodations/${stay.slug}`,
        address: stay.location,
      },
    })),
  };

  return (
    <div className={`${catalogFontClass()} bg-white`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <CatalogHero
        title={destination ? `${destination.name} partner stays` : country ? `${country} partner stays` : "Selected accommodation partners"}
        text="Lodges, camps and coast stays we can request for your dates. Book with us to secure better rates for your stays at these properties."
        image="/images/accommodation/muthu_keekorok_lodge/1.png"
        alt="Muthu Keekorok Lodge in the Maasai Mara"
      />
      <StayCatalog
        key={`${country}-${destination?.slug ?? "all"}`}
        stays={stays}
        places={places}
        initialDestination={destination?.slug ?? ""}
        initialCountry={country || destination?.country || ""}
      />
    </div>
  );
}
