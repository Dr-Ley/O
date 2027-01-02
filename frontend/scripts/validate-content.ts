import fs from "node:fs";
import path from "node:path";
import { destinationGuides } from "../src/data/destination-guides";
import { destinations } from "../src/data/destinations";
import { partnerStays } from "../src/data/partners";
import { publicRates } from "../src/data/public-rates";
import { extraSafariPackages } from "../src/data/safari-packages-extra";
import { safariPackages } from "../src/data/safari-packages";
import { SITE } from "../src/lib/constants";
import { isRateCurrent } from "../src/lib/rates/publish";
import { isPublicPackage } from "../src/lib/safari/status";

const root = path.join(process.cwd(), "public");
const errors: string[] = [];
const packages = [...safariPackages, ...extraSafariPackages];
const publicPackages = packages.filter(isPublicPackage);

function fail(message: string) {
  errors.push(message);
}

function assetExists(src: string) {
  if (!src.startsWith("/")) return true;
  return fs.existsSync(path.join(root, src.replace(/^\//, "")));
}

if (!SITE.domain.startsWith("https://www.africanhomeadventure.com")) {
  fail(`Canonical host must be https://www.africanhomeadventure.com, found ${SITE.domain}`);
}

for (const destination of destinations) {
  if (!destinationGuides.some((guide) => guide.slug === destination.slug)) {
    fail(`Missing destination guide for ${destination.slug}`);
  }
  if (!assetExists(destination.image)) fail(`Missing destination image ${destination.image}`);
  const expectedHref = destination.slug === "maasai-mara" ? "/maasai-mara" : `/destinations/${destination.slug}`;
  if (destination.href !== expectedHref) fail(`Destination href mismatch for ${destination.slug}`);
}

for (const stay of partnerStays) {
  if (!stay.description.trim()) fail(`Missing accommodation description for ${stay.slug}`);
  if (!destinations.some((destination) => destination.id === stay.destinationId)) {
    fail(`Accommodation ${stay.slug} is missing a destination relationship`);
  }
  if (!assetExists(stay.image)) fail(`Missing accommodation image ${stay.image}`);
  if (!stay.gallery?.length) fail(`Accommodation ${stay.slug} is missing a gallery`);
  for (const image of stay.gallery ?? []) {
    if (!assetExists(image.src)) fail(`Missing accommodation gallery image ${image.src}`);
  }
  if (!stay.policies?.length) fail(`Accommodation ${stay.slug} is missing policies`);
  if (!stay.reviews) fail(`Accommodation ${stay.slug} is missing reviews`);
}

for (const rate of publicRates) {
  if (rate.rateType !== "rack" && rate.rateType !== "resident") fail(`Private rate type leaked into public rates: ${rate.id}`);
  if (rate.publication !== "public") fail(`Non-public rate in public-rates: ${rate.id}`);
  if (rate.audience === "resident" && rate.rateType !== "resident") fail(`Resident audience on a non-resident rate: ${rate.id}`);
}

const today = new Date().toISOString().slice(0, 10);
for (const rate of publicRates.filter((item) => item.validUntil < today)) {
  if (isRateCurrent(rate, today)) fail(`Expired rate still treated as current: ${rate.id}`);
}

for (const safariPackage of packages) {
  if (safariPackage.itinerary.length === 0) fail(`Package without itinerary: ${safariPackage.slug}`);
  if (safariPackage.itinerary.some((day) => day.description.trim().split(/\s+/).length < 12)) {
    fail(`Thin itinerary day on ${safariPackage.slug}`);
  }
  const uniquePins = new Set(safariPackage.mapPoints.map((point) => `${point.coordinates.lat},${point.coordinates.lng}`));
  if (safariPackage.mapPoints.length > 1 && uniquePins.size < 2) {
    fail(`Stacked map pins on ${safariPackage.slug}`);
  }
  if (!assetExists(typeof safariPackage.image === "string" ? safariPackage.image : safariPackage.image[0])) {
    fail(`Missing package image for ${safariPackage.slug}`);
  }
  for (const destinationName of safariPackage.destinations) {
    if (!destinations.some((destination) => destination.name === destinationName)) {
      fail(`Package ${safariPackage.slug} references unknown destination ${destinationName}`);
    }
  }
}

for (const safariPackage of packages.filter((item) => !isPublicPackage(item))) {
  if (publicPackages.includes(safariPackage)) fail(`Draft or archived package is public: ${safariPackage.slug}`);
}

const requiredPages = [
  "src/app/accommodations/page.tsx",
  "src/app/accommodations/[slug]/page.tsx",
  "src/app/admin/accommodations/page.tsx",
  "src/app/destinations/[slug]/page.tsx",
  "src/app/travel-information/page.tsx",
  "src/app/balloon-safaris/page.tsx",
  "src/app/kilimanjaro/page.tsx",
  "src/app/mount-kenya/page.tsx",
  "src/app/nairobi-excursions/page.tsx",
  "src/app/cultural-tours/page.tsx",
  "src/app/honeymoon-safaris/page.tsx",
  "src/app/airport-transfers/page.tsx",
];
for (const file of requiredPages) {
  if (!fs.existsSync(path.join(process.cwd(), file))) fail(`Missing page ${file}`);
}

const maraStays = partnerStays.filter((stay) => stay.destinationId === "maasai-mara");
if (maraStays.some((stay) => stay.destinationId !== "maasai-mara")) fail("Mara stays leaked to another destination");

if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log(`Validated ${publicPackages.length} public packages, ${partnerStays.length} stays, ${destinations.length} destinations.`);
