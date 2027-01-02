import type { PartnerStay } from "@/types";
import { stayProfiles } from "@/data/stay-profiles";

const tent = "/images/accommodation/luxury-tent.jpg";
const lodge = "/images/accommodation/lodge.jpg";
const tented = "/images/accommodation/tented-camp.jpg";

const galleryFolders: Record<string, string[]> = {
  "mara-intrepids": numbered("/images/accommodation/mara_intrepids_camp", 17, { 1: "jpg" }),
  "mara-elatia": numbered("/images/accommodation/mara_elatia_camp", 14),
  "mara-engai": numbered("/images/accommodation/mara_engai_lodge", 10, {}, "jpg"),
  enchoro: numbered("/images/accommodation/enchoro_wildlife_camp", 21),
  "zebra-plains-mara": numbered("/images/accommodation/zebra_plains_mara", 10),
  "nyati-amboseli": numbered("/images/accommodation/nyati_safari_camp", 14),
  "samburu-intrepids": numbered("/images/accommodation/samburu_intrepids", 12),
  "rift-valley-lodge": numbered("/images/accommodation/great_rift_valley_lodge", 13),
  "naivasha-country-club": [
    "/images/accommodation/lake_naivasha_country_club/1.jpg",
    "/images/accommodation/lake_naivasha_country_club/2.jpg",
    "/images/accommodation/lake_naivasha_country_club/3.jpg",
    "/images/accommodation/lake_naivasha_country_club/4.jpg",
    "/images/accommodation/lake_naivasha_country_club/5.jpg",
    "/images/accommodation/lake_naivasha_country_club/6.jpg",
    "/images/accommodation/lake_naivasha_country_club/7.jpg",
    "/images/accommodation/lake_naivasha_country_club/8.jpg",
    "/images/accommodation/lake_naivasha_country_club/9.jpg",
    "/images/accommodation/lake_naivasha_country_club/10.jpg",
    "/images/accommodation/lake_naivasha_country_club/11.jpg",
    "/images/accommodation/lake_naivasha_country_club/12.jpg",
    "/images/accommodation/lake_naivasha_country_club/13.jpg",
    "/images/accommodation/lake_naivasha_country_club/14.jpg",
    "/images/accommodation/lake_naivasha_country_club/16.png",
    "/images/accommodation/lake_naivasha_country_club/17.png",
    "/images/accommodation/lake_naivasha_country_club/20.png",
  ],
  "lion-hill": [
    "/images/accommodation/sarova_lion_hill_lodge/1.jpg",
    "/images/accommodation/sarova_lion_hill_lodge/2.jpg",
    "/images/accommodation/sarova_lion_hill_lodge/3.jpg",
    "/images/accommodation/sarova_lion_hill_lodge/4.jpg",
    "/images/accommodation/sarova_lion_hill_lodge/5.jpg",
    "/images/accommodation/sarova_lion_hill_lodge/6.jpg",
    "/images/accommodation/sarova_lion_hill_lodge/7.jpg",
    "/images/accommodation/sarova_lion_hill_lodge/8.jpg",
    "/images/accommodation/sarova_lion_hill_lodge/9.png",
    "/images/accommodation/sarova_lion_hill_lodge/10.png",
    "/images/accommodation/sarova_lion_hill_lodge/11.png",
    "/images/accommodation/sarova_lion_hill_lodge/12.png",
    "/images/accommodation/sarova_lion_hill_lodge/13.png",
  ],
  treetops: numbered("/images/accommodation/treetops_lodge", 12),
  "sovereign-suites": [
    "/images/accommodation/muthu_sovereign_suites/11962674.jpg",
    "/images/accommodation/muthu_sovereign_suites/443561377.jpg",
    "/images/accommodation/muthu_sovereign_suites/443561386.jpg",
    "/images/accommodation/muthu_sovereign_suites/443561390.jpg",
    "/images/accommodation/muthu_sovereign_suites/443562734.jpg",
    "/images/accommodation/muthu_sovereign_suites/443564290.jpg",
    "/images/accommodation/muthu_sovereign_suites/443564293.jpg",
    "/images/accommodation/muthu_sovereign_suites/473468195.jpg",
  ],
  keekorok: numbered("/images/accommodation/muthu_keekorok_lodge", 8),
};

const galleryAlts: Record<string, string[]> = {
  keekorok: [
    "Muthu Keekorok Lodge main building and lawn in the Maasai Mara National Reserve",
    "Guest bedroom with mosquito net at Muthu Keekorok Lodge",
    "Stone-and-timber guest wing at Muthu Keekorok Lodge",
    "Lodge bedroom with terracotta floor at Muthu Keekorok Lodge",
    "Lounge and dining area at Muthu Keekorok Lodge",
    "Buffet dessert table at Muthu Keekorok Lodge",
    "Swimming pool and garden at Muthu Keekorok Lodge",
    "En-suite bathroom at Muthu Keekorok Lodge",
  ],
};

function numbered(folder: string, count: number, overrides: Record<number, string> = {}, fallback = "png") {
  return Array.from({ length: count }, (_, index) => {
    const n = index + 1;
    return `${folder}/${n}.${overrides[n] ?? fallback}`;
  });
}

export const partnerStays: PartnerStay[] = [
  stay("mara-intrepids", "Mara Intrepids Camp", "maasai-mara", "Maasai Mara National Reserve", "Maasai Mara", "Luxury tented camp", "Tented camp", "Luxury", ["Full board", "Game package"], true, true, "/images/accommodation/Mara-intrepidsjpg.jpg", "Luxury tent interior used for Mara Intrepids; the photograph is a camp interior, not a labelled exterior", "A luxury tented camp in the Mara for travellers who want a higher-service stay and airstrip access.", "Heritage Hotels property used as a selected Mara partner. Opening dates and any renovation windows are confirmed on enquiry."),
  stay("mara-elatia", "Mara Elatia Camp", "maasai-mara", "Maasai Mara", "Maasai Mara", "Tented camp", "Tented camp", "Mid-range", ["Game package"], true, true, tent, "Canvas safari tent in warm evening light, used when a labelled Elatia photograph is not in the library", "A tented Mara camp with a game-package rhythm, suitable for couples and small families.", "Selected partner. Game drives and airstrip arrangements are confirmed with the camp on quotation."),
  stay("keekorok", "Muthu Keekorok Lodge", "maasai-mara", "Maasai Mara National Reserve", "Maasai Mara", "Mid-range lodge", "Permanent lodge", "Mid-range", ["Full board"], true, false, "/images/accommodation/muthu_keekorok_lodge/1.png", "Muthu Keekorok Lodge main building and lawn in the Maasai Mara National Reserve", "A long-established Mara lodge inside the reserve, practical for first visits and families.", "Selected partner lodge. Room category and game-drive arrangements are named on the quotation."),
  stay("mara-engai", "Mara Engai Lodge", "maasai-mara", "Maasai Mara", "Maasai Mara", "Mid-range lodge", "Permanent lodge", "Mid-range", ["Full board", "Game package"], true, true, lodge, "Lodge landscape used until a labelled Mara Engai photograph is available", "A Mara lodge offering full-board and game-package stays, including a flying package on request.", "Selected partner. Public prices appear only when a current public rate is approved."),
  stay("enchoro", "Enchoro Wildlife Camp", "maasai-mara", "Maasai Mara area", "Maasai Mara", "Tented camp", "Tented camp", "Budget", ["Full board"], true, false, "/images/accommodation/enchoro-wildlife-camp.jpg", "Tent at Enchoro Wildlife Camp", "A practical tented camp used on shorter Mara itineraries when the quotation names this partner.", "Existing accommodation partner. Confirm tent category and meal plan on the quotation."),
  stay("zebra-plains-mara", "Zebra Plains Mara", "maasai-mara", "Maasai Mara conservancy area", "Maasai Mara", "Tented camp", "Tented camp", "Mid-range", ["Full board", "Game package"], true, true, tented, "Tented camp setting in the Mara ecosystem", "A conservancy-side Mara camp for travellers who want fewer vehicles at a sighting.", "Selected partner. Conservancy fees and game-package inclusions are confirmed on quotation."),
  stay("nyati-amboseli", "Nyati Safari Camp", "amboseli", "Amboseli National Park", "Amboseli", "Tented camp", "Tented camp", "Mid-range", ["Full board"], true, true, "/images/destinations/elephant-in-amboseli.png", "Elephants in Amboseli, used until a labelled Nyati Safari Camp photograph is available", "A tented Amboseli camp named on current itinerary outlines. The camp is confirmed on the quotation before travel.", "Selected partner used on Amboseli outlines. Park fees are separate from the camp rate."),
  stay("samburu-intrepids", "Samburu Intrepids", "samburu", "Samburu National Reserve", "Samburu", "Luxury tented camp", "Tented camp", "Luxury", ["Full board", "Game package"], true, true, tent, "Luxury tented camp interior used as a stand-in for Samburu Intrepids", "A tented camp on the Ewaso Nyiro, used when a Samburu itinerary needs a full-board partner stay.", "Selected partner. Reserve fees are separate from the lodge rate."),
  stay("rift-valley-lodge", "Great Rift Valley Lodge", "lake-naivasha", "Lake Naivasha", "Lake Naivasha and Lake Nakuru access", "Mid-range lodge", "Permanent lodge", "Mid-range", ["Full board"], true, true, lodge, "Lodge beside the Rift Valley lakes", "A Naivasha lodge used as a circuit stop, not as a lodge inside Lake Nakuru National Park.", "Selected partner. Confirm room type and whether the night is a park day or a lake day."),
  stay("naivasha-country-club", "Lake Naivasha Country Club", "lake-naivasha", "Lake Naivasha", "Lake Naivasha", "Mid-range lodge", "Permanent lodge", "Mid-range", ["Full board"], true, true, "/images/destinations/giraffe-in-lake-naivasha.png", "Giraffe near Lake Naivasha, illustrating the lake stay rather than a labelled hotel exterior", "A lakeside Naivasha stay for circuits that include Hell's Gate or a night between parks.", "Selected Muthu partner. Rates are confirmed on quotation."),
  stay("lion-hill", "Sarova Lion Hill Lodge", "lake-nakuru", "Lake Nakuru", "Lake Nakuru", "Mid-range lodge", "Permanent lodge", "Mid-range", ["Full board"], true, false, "/images/accommodation/lake-nakuru-sopa-lodge.png", "Lodge pool and thatched roof in the Nakuru area; this is not a labelled Lion Hill photograph", "A Nakuru lodge used when the itinerary needs a permanent room after the park day.", "Selected partner. Park fees are separate."),
  stay("treetops", "Treetops Lodge", "aberdares", "Aberdare National Park", "Aberdares and Nyeri", "Mid-range lodge", "Permanent lodge", "Mid-range", ["Full board"], false, true, "/images/destinations/aberdares-treetops.jpg", "Treetops Lodge on stilts in the Aberdares", "The well-known Aberdare tree lodge, reached as part of a Nyeri and park circuit.", "Selected partner. Self-drive arrival rules and park fees are confirmed before travel."),
  stay("outspan", "Outspan Hotel", "nyeri", "Nyeri", "Nyeri and Aberdares access", "Mid-range lodge", "Permanent lodge", "Mid-range", ["Bed and breakfast", "Full board"], true, true, lodge, "Hotel exterior used as a stand-in for Outspan in Nyeri", "A Nyeri hotel used as the access hub for Treetops, not as a lodge inside Aberdare National Park.", "Selected partner."),
  stay("sovereign-suites", "Muthu Sovereign Suites", "nairobi", "Nairobi", "Nairobi", "Luxury lodge", "City hotel", "Luxury", ["Bed and breakfast"], true, true, lodge, "City hotel room used as a stand-in for Sovereign Suites", "A Nairobi suite hotel for the night before or after a safari.", "Selected partner."),
  stay("silver-springs", "Muthu Silver Springs", "nairobi", "Nairobi", "Nairobi", "Mid-range lodge", "City hotel", "Mid-range", ["Bed and breakfast"], true, false, lodge, "City hotel used as a stand-in for Silver Springs", "A practical Nairobi hotel for safari start and finish nights.", "Selected partner."),
  stay("olive-gardens", "Olive Gardens Hotel", "nairobi", "Nairobi, Hurlingham", "Nairobi", "Mid-range lodge", "City hotel", "Mid-range", ["Bed and breakfast"], true, false, lodge, "Nairobi hotel used as a stand-in for Olive Gardens", "A Nairobi hotel for arrivals, departures, and overnight stays before a road safari.", "Selected partner."),
  stay("lantana-galu", "Lantana Galu Beach", "diani", "Galu Beach, Diani", "Diani Beach", "Luxury lodge", "Villa", "Luxury", ["Self-catering", "Breakfast on request"], true, true, "/images/destinations/lantana.png", "Pool and palms at Lantana Galu Beach", "A villa and suite property on Diani’s south coast, suited to families and longer beach stays.", "Selected partner. Resident rack rates are not shown as international prices."),
  stay("leopard-beach", "Leopard Beach Resort", "diani", "Diani Beach", "Diani Beach", "Mid-range lodge", "Beach resort", "Mid-range", ["Half board", "Full board", "All inclusive"], true, true, "/images/destinations/diani.jpg", "Diani beach used to illustrate the coast; not a labelled Leopard Beach photograph", "A Diani resort for bush-and-beach itineraries.", "Selected partner. Current public rates are requested until a valid rack sheet is approved."),
  stay("neptune-paradise", "Neptune Paradise Beach Resort", "diani", "Diani Beach", "Diani Beach", "Mid-range lodge", "Beach resort", "Mid-range", ["All inclusive"], true, true, "/images/destinations/basking-in-diani-beach.png", "Diani shoreline illustrating a beach stay", "An all-inclusive Diani resort for travellers who want the beach arranged with the safari.", "Selected partner."),
  stay("pinewood", "Pinewood Beach Resort", "diani", "Diani / Ukunda", "Diani Beach", "Mid-range lodge", "Beach resort", "Mid-range", ["Half board"], true, false, "/images/destinations/diani.jpg", "Diani coast illustrating a beach resort stay", "A Diani resort used on safari-and-beach quotations.", "Selected partner."),
  stay("voyager-beach", "Voyager Beach Resort", "diani", "Nyali / Mombasa north coast", "Kenya coast", "Mid-range lodge", "Beach resort", "Mid-range", ["Full board", "All inclusive"], true, true, "/images/destinations/mombasaa.png", "Coastal scene illustrating a Mombasa beach stay", "A north-coast resort, listed under the Kenya coast rather than as a Diani property.", "Selected partner."),
  stay("mnarani", "Mnarani Beach Club", "kilifi", "Kilifi Creek", "Kilifi", "Mid-range lodge", "Beach resort", "Mid-range", ["Bed and breakfast", "Half board", "Full board"], true, true, "/images/destinations/zanzibar.jpg", "Indian Ocean beach used to illustrate the Kilifi coast", "A Kilifi creek-and-ocean stay, kept separate from Diani.", "Selected partner."),
  stay("kizingo", "Kizingo Eco Lodge", "lamu", "Lamu", "Lamu", "Luxury lodge", "Permanent lodge", "Luxury", ["Full board"], false, true, "/images/destinations/zanzibar.png", "Coastal lodge setting used until a labelled Kizingo photograph is available", "A Lamu eco lodge for travellers adding the island after a safari.", "Selected partner."),
  stay("voyager-ziwani", "Voyager Ziwani Camp", "tsavo-west", "Tsavo West", "Tsavo", "Tented camp", "Tented camp", "Mid-range", ["Full board"], true, true, "/images/destinations/tsavo-west.jpg", "Tsavo landscape illustrating a Tsavo West camp stay", "A Tsavo camp used when the safari continues toward the coast.", "Selected partner."),
  stay("angata-mara-skip", "placeholder", "maasai-mara", "", "", "Tented camp", "Tented camp", "Mid-range", [], false, false, tent, "", "", ""),
  stay("angata-tarangire", "Ang'ata Tarangire Camp", "tarangire", "Tarangire, near Kuro airstrip", "Tarangire", "Tented camp", "Tented camp", "Mid-range", ["Full board", "Game package"], true, true, "/images/destinations/tarangire.jpg", "Tarangire elephant country illustrating the camp location", "A tented Tarangire camp for the first or last nights of a northern Tanzania safari.", "Selected partner. Public rack rates appear only while the 2026 rack sheet is still in date."),
  stay("angata-serengeti", "Ang'ata Serengeti Camp", "serengeti", "Central Serengeti, Sero 2", "Serengeti", "Tented camp", "Tented camp", "Mid-range", ["Full board", "Game package"], true, true, "/images/destinations/serengeti.jpg", "Serengeti plains illustrating the central Serengeti camp", "A central Serengeti tented camp used on Ngorongoro and Serengeti itineraries.", "Selected partner."),
  stay("angata-ngorongoro", "Ang'ata Ngorongoro Camp", "ngorongoro", "Ngorongoro highlands, Nyati area", "Ngorongoro", "Tented camp", "Tented camp", "Mid-range", ["Full board", "Game package"], true, true, "/images/destinations/ngorongoro.jpg", "Ngorongoro highlands illustrating the camp area", "A highland tented camp used before or after a crater day.", "Selected partner."),
  stay("angata-migration", "Ang'ata Migration Camp", "serengeti", "Ndutu or northern Serengeti, by season", "Serengeti and Ndutu", "Tented camp", "Tented camp", "Mid-range", ["Full board", "Game package"], false, true, "/images/wildlife/migration.png", "Wildebeest herd illustrating a migration-season camp", "A seasonal migration camp. Location follows the herds and the camp calendar.", "Selected partner. Closed months are confirmed before quoting."),
  stay("kudu-karatu", "Kudu Lodge", "ngorongoro", "Karatu", "Ngorongoro and Karatu", "Mid-range lodge", "Permanent lodge", "Mid-range", ["Bed and breakfast", "Half board", "Full board"], true, true, lodge, "Lodge garden used as a stand-in for Kudu Lodge in Karatu", "A Karatu lodge near the Ngorongoro road, not a camp inside the crater.", "Selected partner."),
  stay("farm-of-dreams", "Farm of Dreams Lodge", "ngorongoro", "Karatu / Ngorongoro access", "Ngorongoro", "Mid-range lodge", "Permanent lodge", "Mid-range", ["Half board", "Full board"], true, true, lodge, "Lodge used as a stand-in for Farm of Dreams", "A highland lodge for crater itineraries.", "Selected partner."),
  stay("dove-serengeti", "Dove Serengeti Camp", "serengeti", "Central Serengeti", "Serengeti", "Tented camp", "Tented camp", "Mid-range", ["Full board"], true, true, tented, "Tented camp setting in the Serengeti", "A central Serengeti camp. Public rates appear only while a current rack sheet is valid.", "Selected partner."),
]
  .filter((item) => item.id !== "angata-mara-skip")
  .map(enrichStay);

function stay(
  slug: string,
  name: string,
  destinationId: string,
  location: string,
  serviceArea: string,
  category: PartnerStay["category"],
  propertyType: PartnerStay["propertyType"],
  budgetLevel: PartnerStay["budgetLevel"],
  mealPlans: string[],
  familySuitable: boolean,
  honeymoonSuitable: boolean,
  image: string,
  imageAlt: string,
  summary: string,
  description: string,
): PartnerStay {
  return {
    id: slug,
    slug,
    name,
    destinationId,
    location,
    serviceArea,
    category,
    propertyType,
    budgetLevel,
    mealPlans,
    familySuitable,
    honeymoonSuitable,
    image,
    imageAlt,
    gallery: [{ src: image, alt: imageAlt }],
    summary,
    description,
    priceLabel: "",
    rooms: ["Double or twin", "Single on request", "Family arrangement confirmed on quotation"],
    facilities: ["Meal plan as quoted", "Enquiry through African Home Adventure Safaris"],
    seasons: "Open according to the partner calendar. Some camps close in the long rains.",
    policies: ["The property is a selected partner. African Home Adventure Safaris does not own or operate it."],
    importantInformation: ["The named stay, meal plan and any park fee are confirmed on the quotation."],
    accessibility: ["Ask for current access details before travel. A full accessibility audit is not published here."],
    reviews: [],
    status: "active",
  };
}

function enrichStay(stay: PartnerStay): PartnerStay {
  const profile = stayProfiles[stay.slug];
  const photos = galleryFolders[stay.slug];
  const gallery = photos?.length
    ? photos.map((src, index) => ({ src, alt: galleryAlts[stay.slug]?.[index] ?? `${stay.name} photograph ${index + 1}` }))
    : stay.gallery;
  return {
    ...stay,
    image: gallery[0]?.src ?? stay.image,
    imageAlt: gallery[0]?.alt ?? stay.imageAlt,
    gallery,
    rooms: profile?.rooms ?? stay.rooms,
    facilities: profile?.facilities ?? stay.facilities,
    policies: profile?.policies ?? stay.policies,
    importantInformation: profile?.importantInformation ?? stay.importantInformation,
    accessibility: profile?.accessibility ?? stay.accessibility,
    reviews: profile?.reviews ?? stay.reviews,
  };
}

export function mapsSearchUrl(stay: Pick<PartnerStay, "name" | "location">) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${stay.name} ${stay.location}`)}`;
}

export function googleSearchUrl(name: string) {
  return `https://www.google.com/search?q=${encodeURIComponent(name)}`;
}

export function getPartner(slug: string) {
  return partnerStays.find((item) => item.slug === slug && item.status === "active");
}

export function partnersForDestination(destinationId: string) {
  return partnerStays.filter((item) => item.status === "active" && item.destinationId === destinationId);
}
