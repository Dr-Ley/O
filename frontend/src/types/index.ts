export type ImageSource = string | readonly string[];

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Destination {
  id: string;
  name: string;
  country: "Kenya" | "Tanzania";
  slug: string;
  region: string;
  description: string;
  cardText: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  wildlife: string[];
  bestTravelPeriod: string;
  href: string;
  homeOrder?: number;
  badge?: string;
  coordinates: Coordinates;
  kind?: "park" | "conservancy" | "region" | "coast" | "city" | "hub" | "mountain";
  gettingThere?: string;
  nearby?: string[];
  status?: "active" | "draft";
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  location: string;
  image: ImageSource;
  imageAlt?: string;
  meals?: string;
  accommodation?: string;
}

export type AccommodationCategory =
  | "Budget camping"
  | "Tented camp"
  | "Mid-range lodge"
  | "Luxury lodge"
  | "Luxury tented camp"
  | "Beach resort"
  | "Mixed";

export type SafariType =
  | "Wildlife"
  | "Combined"
  | "Beach"
  | "Fly-in"
  | "Photography"
  | "Luxury"
  | "Climbing";

export type SafariStatus = "draft" | "active" | "seasonal" | "enquiry-only" | "archived";

export type BuyingIntent =
  | "Short safari"
  | "Kenya circuit"
  | "Extended Kenya"
  | "Tanzania safari"
  | "Kenya and Tanzania"
  | "Fly-in"
  | "Beach and bush"
  | "Honeymoon"
  | "Cultural"
  | "Climbing";

export interface SafariPackage {
  id: string;
  slug: string;
  title: string;
  duration: number;
  destinations: string[];
  status?: SafariStatus;
  buyingIntent?: BuyingIntent;
  startLocation?: string;
  endLocation?: string;
  countries?: string[];
  borderCrossing?: string;
  stayOptions?: AccommodationCategory[];
  countryLabel: string;
  category: SafariCategory;
  safariType: SafariType;
  groupStyle: "Private" | "Group" | "Private or group";
  accommodation: AccommodationCategory;
  accommodationNote: string;
  description: string;
  summary: string;
  image: ImageSource;
  imageAlt: string;
  gallery: { src: ImageSource; alt: string }[];
  price?: string;
  priceNote: string;
  highlights: string[];
  faqs: FaqItem[];
  itinerary: ItineraryDay[];
  wildlife: string[];
  transport: string;
  included: string[];
  excluded: string[];
  mapPoints: { name: string; coordinates: Coordinates }[];
}

export type SafariCategory =
  | "Wildlife safari"
  | "Combined safari"
  | "Beach combination"
  | "Fly-in safari"
  | "Photography safari";

export interface VehicleOption {
  id: string;
  name: string;
  image: string;
  imageAlt: string;
  summary: string;
  passengers: string;
  roof: string;
  luggage: string;
  bestFor: string;
}

export interface AccommodationOption {
  id: string;
  name: string;
  category: string;
  image: string;
  imageAlt: string;
  area: string;
  summary: string;
}

export type PartnerBudget = "Budget" | "Mid-range" | "Luxury";
export type RateType = "rack" | "resident" | "sto" | "contract" | "net";
export type RateAudience = "international" | "resident" | "all";
export type EnquiryStatus = "new" | "contacted" | "quoted" | "follow-up" | "converted" | "lost";

export interface StayReview {
  source: "Tripadvisor" | "Expedia";
  score: number;
  scale: 5 | 10;
  reviewCount?: number;
  stars?: number;
  url: string;
  checkedOn: string;
}

export interface PartnerStay {
  id: string;
  slug: string;
  name: string;
  destinationId: string;
  location: string;
  serviceArea: string;
  category: AccommodationCategory;
  propertyType: "Tented camp" | "Permanent lodge" | "Beach resort" | "City hotel" | "Villa";
  budgetLevel: PartnerBudget;
  mealPlans: string[];
  familySuitable: boolean;
  honeymoonSuitable: boolean;
  image: string;
  imageAlt: string;
  gallery: { src: string; alt: string }[];
  summary: string;
  description: string;
  rooms: string[];
  facilities: string[];
  seasons: string;
  policies: string[];
  importantInformation: string[];
  accessibility: string[];
  reviews: StayReview[];
  status: "active" | "draft";
  priceLabel?: string;
}

export interface PublicRate {
  id: string;
  propertyId: string;
  rateType: Extract<RateType, "rack" | "resident">;
  audience: RateAudience;
  currency: "USD" | "KES";
  amount: number;
  occupancy: string;
  mealPlan: string;
  season: string;
  validFrom: string;
  validUntil: string;
  publication: "public";
  source: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  origin: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface NavGroup {
  label: string;
  href: string;
  links: NavLink[];
}
