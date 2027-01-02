import type { PartnerStay } from "@/types";
import { destinations } from "@/data/destinations";

export const stayCategories = [
  "Budget camping",
  "Tented camp",
  "Mid-range lodge",
  "Luxury lodge",
  "Luxury tented camp",
  "Beach resort",
  "Mixed",
] as const;

export const propertyTypes = ["Tented camp", "Permanent lodge", "Beach resort", "City hotel", "Villa"] as const;
export const budgetLevels = ["Budget", "Mid-range", "Luxury"] as const;
export const stayStatuses = ["active", "draft"] as const;
export const destinationIds = destinations.map((item) => item.slug);

const placeholder = "/images/accommodation/lodge.jpg";

export function blankStay(): PartnerStay {
  return {
    id: crypto.randomUUID(),
    slug: "",
    name: "New stay",
    destinationId: "maasai-mara",
    location: "Maasai Mara",
    serviceArea: "Maasai Mara",
    category: "Tented camp",
    propertyType: "Tented camp",
    budgetLevel: "Mid-range",
    mealPlans: ["Full board"],
    familySuitable: true,
    honeymoonSuitable: false,
    image: placeholder,
    imageAlt: "Safari lodge",
    gallery: [{ src: placeholder, alt: "Safari lodge" }],
    summary: "A short line for the stay card.",
    description: "Describe the property, who it suits, and what is confirmed on quotation.",
    rooms: ["Double or twin"],
    facilities: ["Meal plan as quoted"],
    seasons: "Open according to the partner calendar.",
    policies: ["The property is a selected partner. African Home Adventure Safaris does not own or operate it."],
    importantInformation: ["The named stay is confirmed on the quotation."],
    accessibility: ["Ask for current access details before travel."],
    reviews: [],
    status: "draft",
    priceLabel: "",
  };
}

function slugify(title: string) {
  return title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "") || "stay";
}

function uniqueSlug(title: string, existing: PartnerStay[], currentId: string) {
  const base = slugify(title);
  const taken = new Set(existing.filter((item) => item.id !== currentId).map((item) => item.slug));
  if (!taken.has(base)) return base;
  let count = 2;
  while (taken.has(`${base}-${count}`)) count += 1;
  return `${base}-${count}`;
}

function clean(items: string[]) {
  return items.map((item) => item.trim()).filter(Boolean);
}

export function prepareStay(input: PartnerStay, isNew: boolean, existing: PartnerStay[]): PartnerStay {
  const name = input.name.trim();
  if (!name) throw new Error("Add a stay name before saving.");
  const gallery = (input.gallery ?? [])
    .filter((item) => item.src.trim())
    .map((item) => ({ src: item.src.trim(), alt: item.alt.trim() || name }));
  if (gallery.length === 0) throw new Error("Add at least one image.");
  const slug = isNew || !input.slug.trim() ? uniqueSlug(name, existing, input.id) : input.slug.trim();
  return {
    ...input,
    id: input.id || slug,
    name,
    slug,
    location: input.location.trim(),
    serviceArea: input.serviceArea.trim(),
    summary: input.summary.trim(),
    description: input.description.trim(),
    image: gallery[0].src,
    imageAlt: gallery[0].alt,
    gallery,
    mealPlans: clean(input.mealPlans),
    rooms: clean(input.rooms),
    facilities: clean(input.facilities),
    policies: clean(input.policies ?? []),
    importantInformation: clean(input.importantInformation ?? []),
    accessibility: clean(input.accessibility ?? []),
    reviews: input.reviews ?? [],
    seasons: input.seasons.trim(),
    priceLabel: input.priceLabel?.trim() ?? "",
  };
}
