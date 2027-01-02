import { cache } from "react";
import { unstable_noStore as noStore } from "next/cache";
import { safariPackages } from "@/data/safari-packages";
import { extraSafariPackages } from "@/data/safari-packages-extra";
import { getSupabase } from "@/lib/supabase/server";
import { isPublicPackage } from "@/lib/safari/status";
import type { SafariPackage } from "@/types";

export const seedSafariPackages: SafariPackage[] = [...safariPackages, ...extraSafariPackages];

function publicCatalog(packages: SafariPackage[]) {
  return packages.filter(isPublicPackage);
}

function withBuyingIntent(safariPackage: SafariPackage): SafariPackage {
  if (safariPackage.buyingIntent) return safariPackage;
  if (safariPackage.safariType === "Fly-in") return { ...safariPackage, buyingIntent: "Fly-in" };
  if (safariPackage.safariType === "Climbing") return { ...safariPackage, buyingIntent: "Climbing" };
  if (safariPackage.safariType === "Beach") return { ...safariPackage, buyingIntent: "Beach and bush" };
  if (safariPackage.safariType === "Combined") return { ...safariPackage, buyingIntent: "Kenya and Tanzania" };
  if (safariPackage.duration >= 9) return { ...safariPackage, buyingIntent: "Extended Kenya" };
  if (safariPackage.duration <= 5) return { ...safariPackage, buyingIntent: "Short safari" };
  return { ...safariPackage, buyingIntent: "Kenya circuit" };
}

export const loadSafariCatalog = cache(async (): Promise<SafariPackage[]> => {
  noStore();
  try {
    const supabase = getSupabase();
    const ready = await supabase.rpc("safari_catalog_ready");
    if (ready.error || !ready.data) return publicCatalog(seedSafariPackages.map(withBuyingIntent));
    const { data, error } = await supabase
      .from("safari_packages")
      .select("package, sort_order")
      .order("sort_order", { ascending: true });
    if (error || !data) return publicCatalog(seedSafariPackages.map(withBuyingIntent));
    const remote = data.map((row) => row.package as SafariPackage);
    const remoteSlugs = new Set(remote.map((item) => item.slug));
    const extras = seedSafariPackages.filter((item) => !remoteSlugs.has(item.slug));
    return publicCatalog([...remote, ...extras].map(withBuyingIntent));
  } catch {
    return publicCatalog(seedSafariPackages.map(withBuyingIntent));
  }
});

export async function loadPackage(slug: string) {
  const packages = await loadSafariCatalog();
  return packages.find((item) => item.slug === slug);
}

export async function loadPackagesForDestination(destinationName: string) {
  const packages = await loadSafariCatalog();
  return packages.filter((item) => item.destinations.includes(destinationName));
}

export async function loadRelatedPackages(slug: string) {
  const packages = await loadSafariCatalog();
  const current = packages.find((item) => item.slug === slug);
  if (!current) return [];
  return packages
    .filter(
      (item) =>
        item.slug !== slug &&
        (item.countryLabel === current.countryLabel ||
          item.destinations.some((destination) => current.destinations.includes(destination))),
    )
    .slice(0, 3);
}
