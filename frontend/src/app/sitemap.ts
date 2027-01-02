import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";
import { loadDestinationCatalog } from "@/lib/destinations/catalog";
import { loadSafariCatalog } from "@/lib/safari/catalog";
import { loadStayCatalog } from "@/lib/stays/catalog";

const routes = [
  "",
  "/destinations",
  "/maasai-mara",
  "/safaris",
  "/accommodations",
  "/plan-safari",
  "/vehicle-hire",
  "/kenya-diani-beach",
  "/fly-in-safaris",
  "/photography-safaris",
  "/luxury-budget-safaris",
  "/kilimanjaro",
  "/mount-kenya",
  "/nairobi-excursions",
  "/cultural-tours",
  "/travel-information",
  "/balloon-safaris",
  "/honeymoon-safaris",
  "/airport-transfers",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = routes.map((path) => ({
    url: `${SITE.domain}${path || "/"}`,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));
  const destinationRoutes = (await loadDestinationCatalog())
    .filter((item) => item.slug !== "maasai-mara")
    .map((item) => ({
      url: `${SITE.domain}/destinations/${item.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }));
  const stayRoutes = (await loadStayCatalog()).map((item) => ({
      url: `${SITE.domain}/accommodations/${item.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    }));
  const packages = (await loadSafariCatalog()).map((item) => ({
    url: `${SITE.domain}/safaris/${item.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));
  return [...staticRoutes, ...destinationRoutes, ...stayRoutes, ...packages];
}
