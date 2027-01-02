import { notFound } from "next/navigation";
import { DestinationPageTemplate } from "@/components/templates/DestinationPageTemplate";
import { getDestinationGuide } from "@/data/destination-guides";
import { destinations, getDestination } from "@/data/destinations";
import { loadDestination } from "@/lib/destinations/catalog";
import { loadPackagesForDestination } from "@/lib/safari/catalog";
import { loadStaysForDestination } from "@/lib/stays/catalog";
import { pageMeta } from "@/lib/metadata";

type Params = { slug: string };

export function generateStaticParams() {
  return destinations.filter((item) => item.slug !== "maasai-mara").map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const destination = await loadDestination(slug);
  const guide = getDestinationGuide(slug);
  if (!destination || !guide) return { title: "Destination" };
  return pageMeta({
    title: guide.title,
    description: destination.description,
    path: `/destinations/${slug}`,
    image: destination.image,
  });
}

export default async function DestinationDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  if (slug === "maasai-mara") notFound();
  const destination = await loadDestination(slug);
  const guide = getDestinationGuide(slug);
  if (!destination || !guide) notFound();
  const packages = await loadPackagesForDestination(destination.name);
  const stays = await loadStaysForDestination(destination.id);
  return <DestinationPageTemplate destination={destination} guide={guide} packages={packages} stays={stays} />;
}
