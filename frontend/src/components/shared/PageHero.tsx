import { CatalogHero } from "@/components/shared/CatalogHero";

export function PageHero({
  title,
  text,
  image,
  alt,
}: {
  title: string;
  text: string;
  image: string;
  alt: string;
}) {
  return <CatalogHero title={title} text={text} image={image} alt={alt} />;
}
