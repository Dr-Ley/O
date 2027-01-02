import type { FaqItem } from "@/types";

export interface DestinationGuide {
  slug: string;
  eyebrow: string;
  title: string;
  heroText: string;
  overview: string;
  gettingThere: string;
  circuitNote: string;
  costNote: string;
  wildlifeCards: { image: string; title: string; text: string }[];
  seasons: { title: string; text: string }[];
  faqs: FaqItem[];
}

const maraWildlife = [
  { image: "/images/wildlife/cheetah-in-mara.png", title: "Cheetah", text: "Open-country cats, often on termite mounds or short grass." },
  { image: "/images/wildlife/lepard.png", title: "Leopard", text: "Riverine woodland is the usual search area." },
  { image: "/images/wildlife/hippos.png", title: "Hippos", text: "River pools hold pods through the day." },
];

const maraSeasons = [
  { title: "July – October", text: "Migration season. Busier vehicles near the river. Book camps earlier." },
  { title: "December – March", text: "Quieter reserve, good predator viewing, greener after the short rains." },
  { title: "April – May", text: "Long rains. Some camps close and tracks get heavy." },
];

const maraFaqs: FaqItem[] = [
  { question: "How many days do you need in the Maasai Mara?", answer: "Two full game-viewing days is a useful minimum. Three or four nights lets you slow down." },
  { question: "When is the Great Migration in the Mara?", answer: "Herds are most often discussed from July into October. Crossings are not guaranteed." },
  { question: "Can we fly instead of driving from Nairobi?", answer: "Yes. Light aircraft serve Mara airstrips. Soft-bag limits apply." },
];

const defaultSeasons = [
  { title: "June – October", text: "Drier months are often easier on the tracks." },
  { title: "January – February", text: "A second useful window in many parks." },
  { title: "April – May", text: "Long rains. We confirm camp openings before you travel." },
];

export const destinationGuides: DestinationGuide[] = [
  guide("maasai-mara", "Kenya · Maasai Mara National Reserve", "Maasai Mara safari", "The Mara, at your pace.", "Big cats, the Mara River and a private vehicle that stays with you.", "The reserve is Kenya’s best-known big-cat landscape. Conservancies beside the reserve are a different stay, with their own fees and vehicle rules.", "Most road safaris leave Nairobi in the morning and reach the Mara around lunchtime. Scheduled flights use Mara airstrips, then a vehicle continues the game drives.", "The Mara works as a short standalone safari or as the wildlife climax of a Kenya circuit.", maraWildlife, maraSeasons, maraFaqs),
  guide("amboseli", "Kenya · Amboseli National Park", "Amboseli safari", "Elephants under Kilimanjaro.", "Open flats, large herds, and a mountain that appears when the cloud lifts.", "Amboseli is a compact southern park. It pairs naturally with Tsavo or a coast finish.", "The road from Nairobi is a full morning. Light aircraft use Amboseli airstrips when a fly-in stay is quoted.", "Amboseli can stand alone for two nights or join a longer Kenya circuit.", [{ image: "/images/destinations/elephant-in-amboseli.png", title: "Elephants", text: "Herds cross the dried lake bed and swamp edges." }, { image: "/images/destinations/giraffe-in-amboseli-national-reserve.png", title: "Giraffe", text: "Often seen against open sky and, in clear weather, the mountain." }, { image: "/images/destinations/mt_kilimanjaro_destination.png", title: "Kilimanjaro views", text: "The mountain is weather, not a promise. Early morning is the better chance." }], [{ title: "June – October", text: "Drier tracks and often clearer mountain mornings." }, { title: "January – February", text: "A second clear-weather window for Kilimanjaro views." }, { title: "April – May", text: "Long rains. Some tracks are slower; we say so before you travel." }], [{ question: "How many nights in Amboseli?", answer: "Two nights gives a morning and an afternoon. One night is a taste, not a full park stay." }]),
  guide("lake-nakuru", "Kenya · Lake Nakuru National Park", "Lake Nakuru safari", "A compact Rift Valley park.", "Flamingos when the lake suits them, and a rhino sanctuary on the escarpment.", "Nakuru is usually a circuit stop between Nairobi, Naivasha and the Mara, not a week-long destination.", "The park is a few hours from Nairobi on the Rift Valley road.", "Best combined with Naivasha or the Mara.", [{ image: "/images/wildlife/flams.png", title: "Flamingos", text: "Numbers move with water levels." }, { image: "/images/destinations/nakuruu.png", title: "Rhino country", text: "The park is managed as a rhino sanctuary." }, { image: "/images/destinations/lake-nakuru.jpg", title: "Escarpment views", text: "Baboon Cliff looks back over the lake." }], [{ title: "Year-round wildlife", text: "Game viewing is possible in most months." }, { title: "June – October", text: "Drier tracks are often easier." }, { title: "After rain", text: "The lake and birdlife change; flamingos are never guaranteed." }], [{ question: "Is Nakuru a full safari on its own?", answer: "Most travellers use it as one or two nights inside a longer Kenya route." }]),
  guide("lake-naivasha", "Kenya · Lake Naivasha", "Lake Naivasha tours", "A freshwater lake between the parks.", "Boat trips, Crescent Island walks, and Hell's Gate nearby.", "Naivasha is a lake and access hub, not a national park. Lodges here are not inside Lake Nakuru.", "Naivasha sits on the Nairobi–Nakuru road, about two hours from the capital depending on traffic.", "Use it as a circuit pause, a family stop, or a Hell's Gate day.", [{ image: "/images/destinations/giraffe-in-lake-naivasha.png", title: "Lake shore", text: "Giraffe and plains game use the surrounding ranches and Crescent Island." }, { image: "/images/destinations/hellsgate.png", title: "Hell's Gate", text: "A nearby park known for walking and cycling, arranged separately." }, { image: "/images/wildlife/Lake_Naivasha_destination.png", title: "Birdlife", text: "The lake holds fish eagles and water birds." }], [{ title: "Year-round", text: "The lake is visited in most months." }, { title: "Weekends", text: "Domestic travel can fill popular lodges; we check early." }, { title: "Rainy months", text: "Boat trips depend on weather and lake conditions." }], [{ question: "Is Naivasha inside Lake Nakuru?", answer: "No. Naivasha is a separate lake. Nakuru is a national park further north." }]),
  guide("samburu", "Kenya · Samburu National Reserve", "Samburu safari", "Dry-country specialists.", "Reticulated giraffe, Grevy's zebra and gerenuk along the Ewaso Nyiro.", "Samburu National Reserve is not the whole Samburu region. Buffalo Springs and Shaba are neighbouring reserves.", "Road transfers from Nairobi are long. Fly-in is often the better use of a short holiday.", "Samburu works as a specialist add-on to a Kenya circuit.", [{ image: "/images/destinations/samburu.jpg", title: "River line", text: "Wildlife concentrates along the Ewaso Nyiro." }, { image: "/images/destinations/beisa-oryx-in-samburu-national-reserve.png", title: "Northern species", text: "Look for animals that are scarce further south." }, { image: "/images/destinations/samburu-national-park.png", title: "Dry country", text: "Light and landscape are different from the Mara." }], [{ title: "June – October", text: "Drier months, strong wildlife viewing." }, { title: "December – March", text: "A second useful window." }, { title: "April – May", text: "Rains can slow tracks." }], [{ question: "Is Samburu only for a long safari?", answer: "A fly-in stay can work in a few nights. A road circuit needs more days." }]),
  guide("serengeti", "Tanzania · Serengeti National Park", "Serengeti safari", "The plains that carry the migration.", "Resident cats in the centre, calving in the south, river country in the north.", "Serengeti is a vast park. Camp location should follow the season, not a single postcard view.", "Most itineraries start in Arusha. Domestic flights serve Serengeti airstrips.", "Usually combined with Ngorongoro, and sometimes with the Mara across the border.", [{ image: "/images/destinations/serengeti.jpg", title: "Open plains", text: "The central Seronera area holds wildlife through the year." }, { image: "/images/wildlife/wildebeest-crossing-the-mara-river.png", title: "Migration", text: "Herd position changes by month. Crossings are never scheduled." }, { image: "/images/safari/migration.jpg", title: "Predator country", text: "Lion and cheetah use the open grass." }], [{ title: "December – March", text: "Southern plains and calving, depending on the rains." }, { title: "June – October", text: "Western corridor and northern river country." }, { title: "April – May", text: "Long rains. Some camps close." }], [{ question: "Do we need Tanzania visas separately?", answer: "Yes. Kenya and Tanzania entry rules are confirmed for your nationality before travel." }]),
  guide("ngorongoro", "Tanzania · Ngorongoro Crater", "Ngorongoro Crater safari", "A full day on the crater floor.", "A caldera with a high concentration of wildlife, reached from lodges on the rim or in Karatu.", "Karatu lodges serve the crater. They are not inside the crater itself.", "The crater sits between Manyara, Karatu and the Serengeti. Most visits are a day descent.", "Almost always part of a northern Tanzania circuit.", [{ image: "/images/destinations/ngorongoro.png", title: "Crater floor", text: "A contained wildlife area with a long descent and ascent." }, { image: "/images/destinations/ngorongoro.jpg", title: "Rim highlands", text: "Nights are usually spent above the crater, in cooler air." }, { image: "/images/wildlife/elephant.jpg", title: "Big game", text: "Elephant, buffalo and, with luck, black rhino." }], [{ title: "June – October", text: "Drier tracks on the crater floor." }, { title: "Year-round", text: "The crater holds wildlife in most months." }, { title: "Busy dates", text: "Crater vehicle numbers are managed; early starts help." }], [{ question: "Can we stay inside the crater?", answer: "Visitor nights are on the rim, in the highlands, or in Karatu. The crater floor is a day visit." }]),
  guide("diani", "Kenya · Diani Beach", "Diani Beach holidays", "White sand after the safari.", "A south-coast beach reached by road through Tsavo or a flight to Ukunda.", "Diani is a beach destination. Bush-and-beach packages are planned separately from a park stay.", "From the Mara, travellers usually return to Nairobi and continue by rail, road or flight. From Amboseli, the Tsavo road is the usual overland finish.", "Best as a safari finish, not as a replacement for the parks.", [{ image: "/images/destinations/basking-in-diani-beach.png", title: "Beach days", text: "Swimming, dhow trips and time off the game-drive clock." }, { image: "/images/destinations/lantana.png", title: "Partner stays", text: "Selected resorts and villas are named on the quotation." }, { image: "/images/destinations/diani.jpg", title: "Ukunda access", text: "A short flight from Nairobi Wilson is the usual air option." }], [{ title: "July – October", text: "A popular safari-and-beach window." }, { title: "December – March", text: "Warm coast weather, with festive supplements at some hotels." }, { title: "April – May", text: "Long rains on the coast; some properties reduce services." }], [{ question: "Are beach nights included in every safari?", answer: "No. A Diani finish is added when you ask for it, and the hotel is named on the quotation." }]),
  guide("tsavo-east", "Kenya · Tsavo East National Park", "Tsavo East safari", "Red earth on the road to the coast.", "A vast park of space, the Galana River and long horizons.", "Tsavo East is larger and drier than Tsavo West.", "It sits between Nairobi or Amboseli and the coast road.", "Useful as a stop toward Diani, or as a quieter park stay.", defaultWildlife("/images/destinations/tsavo-east.jpg", "Tsavo East"), defaultSeasons, defaultFaqs("Tsavo East")),
  guide("tsavo-west", "Kenya · Tsavo West National Park", "Tsavo West safari", "Springs, lava and greener hills.", "Mzima Springs and volcanic country between Amboseli and the coast.", "Tsavo West is a different park from Tsavo East.", "Road access from Amboseli or the Mombasa highway.", "Often used on the way to Diani.", defaultWildlife("/images/destinations/tsavo-west.jpg", "Tsavo West"), defaultSeasons, defaultFaqs("Tsavo West")),
  guide("ol-pejeta", "Kenya · Ol Pejeta Conservancy", "Ol Pejeta safari", "A conservancy on the Laikipia plateau.", "Rhino, chimpanzee sanctuary visits, and a quieter game-drive rhythm.", "Ol Pejeta is a conservancy. Laikipia is the wider region around it.", "Road from Nairobi or Nanyuki. Some itineraries fly to Nanyuki.", "Works as a circuit stop with Nakuru or Samburu.", defaultWildlife("/images/destinations/ol-pejeta-game-drive.png", "Ol Pejeta"), defaultSeasons, defaultFaqs("Ol Pejeta")),
  guide("laikipia", "Kenya · Laikipia", "Laikipia safari", "Conservancy country.", "Walking, night drives where permitted, and a plateau between Mount Kenya and the north.", "Laikipia is a region of private and community conservancies, not one park gate.", "Access is usually by road from Nanyuki or Nairobi, or by air to nearby strips.", "Best for travellers who want time and flexibility.", defaultWildlife("/images/destinations/laikipia.jpg", "Laikipia"), defaultSeasons, defaultFaqs("Laikipia")),
  guide("aberdares", "Kenya · Aberdare National Park", "Aberdare safari", "Forest, moorland and tree lodges.", "A highland park known for Treetops and The Ark.", "Aberdare National Park is the wildlife area. Nyeri is the nearby town and hotel hub.", "Road from Nairobi or Nyeri. Treetops has its own arrival rules.", "Usually combined with Nakuru and the Mara.", defaultWildlife("/images/destinations/aberdares-treetops.jpg", "the Aberdares"), defaultSeasons, defaultFaqs("the Aberdares")),
  guide("nyeri", "Kenya · Nyeri", "Nyeri safari stays", "The Aberdare access town.", "Outspan and other Nyeri hotels sit here, outside the national park.", "Nyeri is a hub, not a substitute for Aberdare National Park.", "Road from Nairobi.", "Use it as an overnight before Treetops.", defaultWildlife("/images/destinations/aberdares-treetops.jpg", "Nyeri"), defaultSeasons, defaultFaqs("Nyeri")),
  guide("nairobi", "Kenya · Nairobi", "Nairobi excursions", "The safari start and finish city.", "Airport transfers, city hotels, and day visits such as the national park or elephant orphanage.", "Nairobi is a city and logistics base.", "JKIA and Wilson are the two airports most itineraries use.", "Most Kenya safaris start or end here.", defaultWildlife("/images/destinations/nairobi-national-park.jpg", "Nairobi National Park"), defaultSeasons, defaultFaqs("Nairobi")),
  guide("tarangire", "Tanzania · Tarangire National Park", "Tarangire safari", "Baobabs and dry-season elephants.", "A strong first or last park from Arusha.", "Tarangire is close to Arusha and often opens a northern circuit.", "Road from Arusha, or Kuro airstrip for some camps.", "Combine with Manyara, Ngorongoro and the Serengeti.", defaultWildlife("/images/destinations/Tarangire-National-Park.jpg", "Tarangire"), defaultSeasons, defaultFaqs("Tarangire")),
  guide("lake-manyara", "Tanzania · Lake Manyara National Park", "Lake Manyara safari", "A Rift Valley park under the escarpment.", "Groundwater forest, the lake shore, and a useful night between Arusha and the crater.", "Manyara is often a first Tanzania park after Arusha.", "Road from Arusha.", "Usually one night on a northern circuit.", defaultWildlife("/images/destinations/lake-manyara.jpg", "Lake Manyara"), defaultSeasons, defaultFaqs("Lake Manyara")),
  guide("zanzibar", "Tanzania · Zanzibar", "Zanzibar beach holidays", "The usual Tanzania beach finish.", "Stone Town, spice farms and the north or east coast.", "Zanzibar is a beach and culture finish after the northern parks.", "A short flight from Arusha, the Serengeti or Dar es Salaam.", "Best after a Tanzania safari.", defaultWildlife("/images/destinations/zanzibar.png", "Zanzibar"), defaultSeasons, defaultFaqs("Zanzibar")),
  guide("kilimanjaro", "Tanzania · Kilimanjaro", "Kilimanjaro climbing tours", "Choose the route before the date.", "Marangu, Machame and Lemosho are different climbs, not interchangeable packages.", "Kilimanjaro is a mountain climb. It is not an Amboseli game drive.", "Most climbs start from the Moshi or Arusha side.", "Allow acclimatisation days. Not every route suits every walker.", defaultWildlife("/images/safari/kilimanjaro.jpg", "Kilimanjaro"), defaultSeasons, [{ question: "Is every Kilimanjaro route suitable for everyone?", answer: "No. Route, fitness, and acclimatisation matter. We match the itinerary to the walker and a qualified local mountain crew." }]),
  guide("mount-kenya", "Kenya · Mount Kenya", "Mount Kenya climbing", "A trekking mountain, not a summit for every visitor.", "Sirimon, Chogoria and Naro Moru are the usual walking routes toward Point Lenana.", "Mount Kenya climbing is a trek. Wildlife parks nearby are a separate plan.", "Road from Nairobi or Nanyuki.", "Combine with a Kenya safari only if the days allow recovery.", defaultWildlife("/images/destinations/mount-kenya.jpg", "Mount Kenya"), defaultSeasons, [{ question: "Do we summit Batian?", answer: "Most walking itineraries aim for Point Lenana. The technical peaks need a different arrangement." }]),
  guide("kilifi", "Kenya · Kilifi", "Kilifi beach stays", "A creek-and-ocean coast north of Mombasa.", "Kilifi Creek, quieter beach stays, and a different rhythm from Diani.", "Kilifi is kept separate from Diani. Partner stays here are not south-coast hotels.", "Most travellers fly to Mombasa or Malindi, then continue by road.", "Best as a coast stay after a safari, not as a park day.", defaultWildlife("/images/destinations/zanzibar.jpg", "Kilifi"), defaultSeasons, defaultFaqs("Kilifi")),
  guide("lamu", "Kenya · Lamu", "Lamu island stays", "An island finish after the safari.", "Lamu Island, dhow travel, and a slower coast stay.", "Lamu is an island destination. It is not combined with a park game drive on the same day.", "Fly to Lamu, or connect through Malindi or Mombasa as quoted.", "Best after a safari, with time to settle into the island.", defaultWildlife("/images/destinations/zanzibar.png", "Lamu"), defaultSeasons, defaultFaqs("Lamu")),
];

function guide(
  slug: string,
  eyebrow: string,
  intent: string,
  title: string,
  heroText: string,
  overview: string,
  gettingThere: string,
  circuitNote: string,
  wildlifeCards: DestinationGuide["wildlifeCards"],
  seasons: DestinationGuide["seasons"],
  faqs: FaqItem[],
): DestinationGuide {
  return {
    slug,
    eyebrow,
    title,
    heroText: `${heroText} ${intent}.`,
    overview,
    gettingThere,
    circuitNote,
    costNote: "Park fees, stay category and transport change the quotation. We price the itinerary for your dates rather than publishing a single daily figure.",
    wildlifeCards,
    seasons,
    faqs,
  };
}

function defaultWildlife(image: string, name: string) {
  return [
    { image, title: name, text: `Wildlife and landscape associated with ${name}.` },
    { image: "/images/wildlife/elephant.jpg", title: "Game drives", text: "The day follows the light, the tracks and what the guide finds." },
    { image: "/images/vehicles/land-cruiser.jpg", title: "Private vehicle", text: "Most itineraries use a 4x4 and driver-guide." },
  ];
}

function defaultFaqs(name: string): FaqItem[] {
  return [{ question: `How do we include ${name}?`, answer: "Tell us your dates and whether this place is the whole trip or one stop. We quote the routing, stay and vehicle together." }];
}

export function getDestinationGuide(slug: string) {
  return destinationGuides.find((item) => item.slug === slug);
}
