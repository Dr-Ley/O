import type { StayReview } from "@/types";

export interface StayProfile {
  rooms: string[];
  facilities: string[];
  policies: string[];
  importantInformation: string[];
  accessibility: string[];
  reviews: StayReview[];
}

export const stayProfiles: Record<string, StayProfile> = {
  "mara-intrepids": {
    rooms: ["Luxury tent with en-suite bathroom", "Family river-view tent on request", "Double or twin arrangement confirmed on quotation"],
    facilities: ["Swimming pool", "Restaurant and bar", "Game drives arranged with the camp", "Airstrip access nearby", "Wi-Fi in public areas"],
    policies: ["Park or reserve fees are confirmed separately from the camp rate.", "The camp is a selected partner. African Home Adventure Safaris does not own or operate it.", "Opening dates and any renovation windows are confirmed on enquiry."],
    importantInformation: ["The photograph library includes labelled Mara Intrepids images.", "Full board and a game package can be quoted.", "A balloon flight is an optional extra, not part of the camp stay."],
    accessibility: ["Ask the camp, through the quotation, about step-free tent access and bathroom layout before travel.", "Public listings do not publish a full accessibility audit for this camp."],
    reviews: [
      { source: "Tripadvisor", score: 4.9, scale: 5, reviewCount: 1753, stars: 4, url: "https://www.tripadvisor.com/Hotel_Review-g294209-d308159-Reviews-Mara_Intrepids-Maasai_Mara_National_Reserve_Rift_Valley_Province.html", checkedOn: "2027-01-01" },
      { source: "Expedia", score: 9.6, scale: 10, reviewCount: 60, stars: 4.5, url: "https://www.expedia.com/Maasai-Mara-Hotels-Mara-Intrepids-Tented-Camp.h4233348.Hotel-Information", checkedOn: "2027-01-01" },
    ],
  },
  "mara-elatia": {
    rooms: ["Safari tent or cabin confirmed on quotation", "Double or twin", "Family arrangement on request"],
    facilities: ["Restaurant", "Bar or lounge", "Game-package stays", "Airport or airstrip transfers on request"],
    policies: ["The exact tent category is named on the quotation.", "Conservancy or reserve fees are confirmed separately."],
    importantInformation: ["Tripadvisor lists the camp in the Mara Triangle area.", "Game drives and airstrip arrangements are confirmed with the camp."],
    accessibility: ["Ask for the tent step and bathroom layout before travel.", "A public accessibility statement was not found on the listing pages checked."],
    reviews: [
      { source: "Tripadvisor", score: 4.9, scale: 5, reviewCount: 122, url: "https://www.tripadvisor.com/Hotel_Review-g1026010-d25280925-Reviews-Mara_Elatia_Camp-Narok_Rift_Valley_Province.html", checkedOn: "2027-01-01" },
    ],
  },
  "keekorok": {
    rooms: ["Lodge room, category named on quotation", "Double or twin", "Family room on request"],
    facilities: ["Swimming pool", "Restaurant", "Spa treatments", "Free Wi-Fi listed on Expedia", "Game drives arranged separately or as a package"],
    policies: ["The lodge sits inside the Maasai Mara National Reserve.", "Park fees are separate from the lodge rate.", "Room category is named on the quotation."],
    importantInformation: ["Muthu Keekorok is a selected partner lodge.", "Airstrip transfers can be added when the quotation includes a flight."],
    accessibility: ["Ask the lodge about ramp or ground-floor room availability before travel."],
    reviews: [
      { source: "Tripadvisor", score: 4.3, scale: 5, reviewCount: 1729, stars: 5, url: "https://www.tripadvisor.com/Hotel_Review-g27541028-d471968-Reviews-Muthu_Keekorok_Lodge_Maasai_Mara-Keekorok_Rift_Valley_Province.html", checkedOn: "2027-01-01" },
      { source: "Expedia", score: 8.6, scale: 10, reviewCount: 137, stars: 5, url: "https://www.expedia.com/Maasai-Mara-Hotels-Keekorok-Lodge.h1832886.Hotel-Information", checkedOn: "2027-01-01" },
    ],
  },
  "mara-engai": {
    rooms: ["Tented suite, maximum three adults", "Single occupancy quoted separately", "Third person sharing on request"],
    facilities: ["Full board", "Game package with shared game drives", "Wi-Fi in public areas", "Flying package on request"],
    policies: ["Park fees are not included in the published lodge rates.", "A 5% card charge applies when paying the lodge by Visa or Mastercard, according to the 2026 rate sheet.", "Children aged 12 and above are charged as adults."],
    importantInformation: ["The 2026 non-resident sheet listed high-season validity to 4 January 2026. That sheet is not a current 2027 price.", "The lodge sits on high ground; one public review notes a steep approach."],
    accessibility: ["The approach is steep. Ask about mobility needs before confirming this lodge."],
    reviews: [
      { source: "Tripadvisor", score: 4.8, scale: 5, reviewCount: 512, url: "https://www.tripadvisor.com/Hotel_Review-g32830479-d4327939-Reviews-Mara_Engai_Wilderness_Lodge-Boronyi_Nyanza_Province.html", checkedOn: "2027-01-01" },
    ],
  },
  "enchoro": {
    rooms: ["Safari tent", "Double or twin", "Family tent on request"],
    facilities: ["Restaurant", "Bar and lounge", "Full board", "Game drives arranged with the safari vehicle"],
    policies: ["Tent category and meal plan are confirmed on the quotation.", "The camp is an existing partner used on shorter Mara itineraries."],
    importantInformation: ["Tripadvisor classifies the camp as a 3-star lodge.", "Old itineraries name Enchoro Wildlife Camp on Mara arrival days."],
    accessibility: ["Ask about tent steps and bathroom access before travel."],
    reviews: [
      { source: "Tripadvisor", score: 4.2, scale: 5, reviewCount: 394, stars: 3, url: "https://www.tripadvisor.com/Hotel_Review-g294209-d1533034-Reviews-Enchoro_Wildlife_Camp-Maasai_Mara_National_Reserve_Rift_Valley_Province.html", checkedOn: "2027-01-01" },
    ],
  },
  "zebra-plains-mara": {
    rooms: ["Tented room", "Family arrangement on request", "Double or twin"],
    facilities: ["Full board", "Shared game drives on smaller groups", "Wi-Fi in rooms and the main area, according to the camp offer sheet", "Swimming pool mentioned in public reviews"],
    policies: ["Park or conservancy fees are confirmed separately.", "The stay-4-pay-3 offer on the 2025-2026 sheet ended on 30 June 2026."],
    importantInformation: ["Tripadvisor lists the camp as a 5-star cabin or campground.", "Conservancy rules can limit night drives; this is confirmed on quotation."],
    accessibility: ["Ask the camp about tent access before travel."],
    reviews: [
      { source: "Tripadvisor", score: 4.7, scale: 5, reviewCount: 509, stars: 5, url: "https://www.tripadvisor.com/Hotel_Review-g294209-d10716799-Reviews-Zebra_Plains_Mara_Camp-Maasai_Mara_National_Reserve_Rift_Valley_Province.html", checkedOn: "2027-01-01" },
    ],
  },
  "nyati-amboseli": {
    rooms: ["Raised safari tent", "Family tent", "Stone room"],
    facilities: ["Restaurant", "Bar or lounge", "Free parking listed on Tripadvisor", "Views toward Kilimanjaro on clear days"],
    policies: ["The camp is near Kimana Gate, not inside a named lodge concession on this page.", "Park fees are separate from the camp rate."],
    importantInformation: ["Tripadvisor lists 3.9 from 51 reviews on the Amboseli ecosystem bed-and-breakfast list.", "The camp is named on current itinerary outlines and confirmed before travel."],
    accessibility: ["Ask about tent steps and bathroom access before travel."],
    reviews: [
      { source: "Tripadvisor", score: 3.9, scale: 5, reviewCount: 51, url: "https://www.tripadvisor.com/Hotels-g298252-c2-Amboseli_Eco_system_Rift_Valley_Province-Hotels.html", checkedOn: "2027-01-01" },
    ],
  },
  "samburu-intrepids": {
    rooms: ["Tented room on the Ewaso Nyiro", "Double or twin", "Family arrangement on request"],
    facilities: ["Swimming pool with lazy river, listed on Expedia", "Restaurant", "Spa services", "Game drives arranged with the camp"],
    policies: ["Reserve fees are separate from the lodge rate.", "The camp is a selected partner."],
    importantInformation: ["Expedia lists a 3.0 star property class and a 10/10 score from 6 reviews.", "Bottled water charges have been mentioned in public reviews."],
    accessibility: ["Ask about tent access and bathroom layout before travel."],
    reviews: [
      { source: "Tripadvisor", score: 4.8, scale: 5, reviewCount: 1066, stars: 4, url: "https://www.tripadvisor.com/Hotel_Review-g298254-d455738-Reviews-Samburu_Intrepids_Tented_Camp-Samburu_National_Reserve_Samburu_District_Rift_Valley_Province.html", checkedOn: "2027-01-01" },
      { source: "Expedia", score: 10, scale: 10, reviewCount: 6, stars: 3, url: "https://www.expedia.com/Samburu-Hotels-Samburu-Intrepids-Tented-Camp.h4280161.Hotel-Information", checkedOn: "2027-01-01" },
    ],
  },
  "rift-valley-lodge": {
    rooms: ["Lodge room", "Double or twin", "Family room on request"],
    facilities: ["Golf course", "Heated pool mentioned in public reviews", "Restaurant", "Terrace"],
    policies: ["This is a Naivasha circuit stop, not a lodge inside Lake Nakuru National Park.", "Room type is confirmed on the quotation."],
    importantInformation: ["Tripadvisor lists the property as The Great Rift Valley Lodge & Golf Resort.", "Expedia lists a 3.5 property class."],
    accessibility: ["Ask the lodge about step-free rooms before travel."],
    reviews: [
      { source: "Tripadvisor", score: 4.6, scale: 5, reviewCount: 1806, url: "https://www.tripadvisor.com/Hotel_Review-g317067-d569109-Reviews-The_Great_Rift_Valley_Lodge_Golf_Resort-Naivasha_Rift_Valley_Province.html", checkedOn: "2027-01-01" },
      { source: "Expedia", score: 9.0, scale: 10, reviewCount: 41, stars: 3.5, url: "https://www.expedia.ae/Naivasha-Hotels-Great-Rift-Valley-Lodge-And-Golf-Resort.h2802088.Hotel-Information", checkedOn: "2027-01-01" },
    ],
  },
  "naivasha-country-club": {
    rooms: ["Lakeside room", "Double or twin", "Family arrangement on request"],
    facilities: ["Swimming pool", "Spa", "Restaurant and bar", "Garden", "Playground listed on Expedia"],
    policies: ["Boat trips depend on weather and are quoted separately unless the itinerary includes them.", "The night can be a lake day rather than a park day."],
    importantInformation: ["The public name is Muthu Lake Naivasha Country Club.", "Tripadvisor lists 4.2 from about 894 reviews; another public listing showed 1,003 reviews at 4.2."],
    accessibility: ["Ask the club about ground-floor rooms before travel."],
    reviews: [
      { source: "Tripadvisor", score: 4.2, scale: 5, reviewCount: 894, url: "https://www.tripadvisor.co.uk/Hotel_Review-g18819871-d678171-Reviews-Muthu_Lake_Naivasha_Country_Club-Karagita_Rift_Valley_Province.html", checkedOn: "2027-01-01" },
      { source: "Expedia", score: 8.0, scale: 10, reviewCount: 86, stars: 5, url: "https://www.expedia.com/Nakuru-Hotels-Lake-Naivasha-Country-Club.h4489107.Hotel-Information", checkedOn: "2027-01-01" },
    ],
  },
  "lion-hill": {
    rooms: ["Lodge room", "Double or twin", "Family room on request"],
    facilities: ["Swimming pool", "Spa", "Restaurant", "Volleyball and archery listed on Expedia", "Playground"],
    policies: ["Park fees are separate.", "The lodge is used after a Lake Nakuru park day."],
    importantInformation: ["The public name is Sarova Lion Hill Game Lodge.", "Expedia lists a 4.0 star property."],
    accessibility: ["Ask the lodge about accessible rooms before travel."],
    reviews: [
      { source: "Tripadvisor", score: 4.5, scale: 5, reviewCount: 1956, stars: 4, url: "https://www.tripadvisor.com/Hotel_Review-g1015946-d505971-Reviews-Sarova_Lion_Hill_Game_Lodge-Nakuru_Rift_Valley_Province.html", checkedOn: "2027-01-01" },
      { source: "Expedia", score: 9.2, scale: 10, reviewCount: 89, stars: 4, url: "https://www.expedia.com/Nakuru-Hotels-Sarova-Lion-Hill-Game-Lodge.h1507255.Hotel-Information", checkedOn: "2027-01-01" },
    ],
  },
  "treetops": {
    rooms: ["En-suite room", "Waterhole-facing room on request", "Family arrangement confirmed before travel"],
    facilities: ["Waterhole viewing decks", "Restaurant", "Night buzzer for wildlife sightings", "Nature walk on request"],
    policies: ["Self-drive arrival rules and park fees are confirmed before travel.", "Highland nights are cold; warm clothing is needed.", "Treetops is inside Aberdare National Park, reached through the Outspan hub."],
    importantInformation: ["A 2025 guest review reported ramps added to the floors after renovation.", "Rooms are often described as compact.", "Showers have been reported as inconsistent in temperature."],
    accessibility: ["A guest review reported ramps on all floors after renovation. Confirm current access with the lodge before travel.", "The building is a tree lodge with stairs between viewing levels."],
    reviews: [
      { source: "Tripadvisor", score: 3.8, scale: 5, reviewCount: 434, url: "https://www.tripadvisor.com/Hotel_Review-g303974-d317631-Reviews-Treetops_Lodge-Aberdare_National_Park_Central_Province.html", checkedOn: "2027-01-01" },
    ],
  },
  "outspan": {
    rooms: ["Hotel room", "Double or twin", "Family room on request"],
    facilities: ["Gardens", "Restaurant", "Pool mentioned on nearby-hotel listings", "Access hub for Treetops"],
    policies: ["Outspan is in Nyeri, not inside Aberdare National Park.", "Paxtu cottage is a heritage feature of the hotel grounds."],
    importantInformation: ["Tripadvisor lists 3.3 from 124 reviews and a 3.5 star class.", "An Expedia listing found during research appeared to be a different private-host property, so that score is not shown."],
    accessibility: ["Ask the hotel about step-free rooms before travel."],
    reviews: [
      { source: "Tripadvisor", score: 3.3, scale: 5, reviewCount: 124, stars: 3.5, url: "https://www.tripadvisor.com/Hotel_Review-g303974-d469354-Reviews-Outspan_Hotel-Aberdare_National_Park_Central_Province.html", checkedOn: "2027-01-01" },
    ],
  },
  "sovereign-suites": {
    rooms: ["Suite", "Double or twin", "Family suite on request"],
    facilities: ["Swimming pool", "Spa", "Gym", "Free parking", "Free breakfast listed on Tripadvisor", "Airport transportation on request"],
    policies: ["This is a Nairobi suite hotel on Limuru Road, not a city-centre tower.", "Breakfast inclusion is confirmed on the quotation."],
    importantInformation: ["Tripadvisor lists a 5-star class.", "Expedia lists 8.6 from 66 reviews."],
    accessibility: ["Ask the hotel about lift or step-free suite access before travel."],
    reviews: [
      { source: "Tripadvisor", score: 4.5, scale: 5, reviewCount: 248, stars: 5, url: "https://www.tripadvisor.com/Hotel_Review-g480204-d2165992-Reviews-Muthu_Sovereign_Suites_Spa_Limuru_Road_Near_Nairobi-Limuru_Central_Province.html", checkedOn: "2027-01-01" },
      { source: "Expedia", score: 8.6, scale: 10, reviewCount: 66, stars: 5, url: "https://www.expedia.com.au/Nairobi-Hotels-Sovereign-Suites.h4680505.Hotel-Information", checkedOn: "2027-01-01" },
    ],
  },
  "silver-springs": {
    rooms: ["Hotel room", "Double or twin", "Family room on request"],
    facilities: ["Swimming pool", "Spa", "Restaurant and bar", "Wi-Fi"],
    policies: ["The hotel is on Argwings Kodhek Road in Hurlingham.", "Meal plan is confirmed on the quotation."],
    importantInformation: ["Tripadvisor lists a 4-star class.", "Expedia lists a 3.5 star property class."],
    accessibility: ["Ask the hotel about accessible rooms before travel."],
    reviews: [
      { source: "Tripadvisor", score: 4.2, scale: 5, reviewCount: 493, stars: 4, url: "https://www.tripadvisor.com/Hotel_Review-g294207-d779436-Reviews-Muthu_Silver_Springs_Hotel_Nairobi-Nairobi.html", checkedOn: "2027-01-01" },
      { source: "Expedia", score: 8.0, scale: 10, reviewCount: 91, stars: 3.5, url: "https://www.expedia.co.uk/Nairobi-Hotels-Silver-Springs-Hotel.h5686370.Hotel-Information", checkedOn: "2027-01-01" },
    ],
  },
  "olive-gardens": {
    rooms: ["Hotel room", "Double or twin", "Family room on request"],
    facilities: ["Restaurant and bar", "Meeting rooms mentioned in public reviews", "Garden terrace"],
    policies: ["The hotel is on Argwings Kodhek Road, Hurlingham.", "The 2025 rack-rate PDF in the rates folder did not yield readable text, so no public from-price is shown from that file."],
    importantInformation: ["A Tripadvisor overall score was not confirmed in the public search used for this page.", "Expedia-group listing Hotels.com showed 6.0 from 3 reviews; that small sample is shown as recorded."],
    accessibility: ["Ask the hotel about accessible rooms before travel."],
    reviews: [
      { source: "Expedia", score: 6.0, scale: 10, reviewCount: 3, stars: 3, url: "https://uk.hotels.com/ho144650784/olive-gardens-hotel-nairobi-nairobi-kenya/", checkedOn: "2027-01-01" },
    ],
  },
  "lantana-galu": {
    rooms: ["1-bedroom penthouse suite", "2-bedroom suite or bungalow", "3-bedroom suite, villa or beach-front villa"],
    facilities: ["Kitchen in the suites", "Wi-Fi", "Satellite TV", "Daily housekeeping", "Swimming pool", "Beach access", "Le Cafe restaurant"],
    policies: ["Resident rack rates are not shown as international prices.", "A 50% deposit confirms a booking; full payment is due 30 days before arrival.", "Deposits are non-refundable.", "Cancellations 35 to 25 days before arrival: 75% fee. Less than 25 days: 100% fee.", "Peak season 21 December to 3 January 2027 requires a minimum 7-night stay."],
    importantInformation: ["The 2026 resident sheet lists 1-bedroom penthouse rates of KSh 28,000 low, 31,000 high and 40,000 peak.", "High season on that sheet includes 4 July to 31 August. Low season includes 1 September to 20 December.", "Maximum occupancy is per unit, including children. No extra beds."],
    accessibility: ["Ask the property about step-free villa access before travel."],
    reviews: [
      { source: "Tripadvisor", score: 4.7, scale: 5, reviewCount: 349, stars: 4, url: "https://www.tripadvisor.com/Hotel_Review-g1183084-d3383009-Reviews-Lantana_Galu_Beach-Galu_Beach_Coast_Province.html", checkedOn: "2027-01-01" },
      { source: "Expedia", score: 8.8, scale: 10, reviewCount: 30, stars: 4, url: "https://www.expedia.com/Mombasa-Hotels-Lantana-Galu-Beach.h15268793.Hotel-Information", checkedOn: "2027-01-01" },
    ],
  },
  "leopard-beach": {
    rooms: ["Resort room", "Family lagoon-view room on request", "Double or twin"],
    facilities: ["Beach access", "Swimming pool", "Spa", "Several restaurants", "Wi-Fi", "Gym"],
    policies: ["The 2025-2026 USD sheet in the rates folder is a contract rate and is not published.", "Meal plan is named on the quotation."],
    importantInformation: ["Tripadvisor lists a 5-star resort.", "Current public rack rates are requested until a valid rack sheet is approved."],
    accessibility: ["Ask the resort about accessible rooms before travel."],
    reviews: [
      { source: "Tripadvisor", score: 4.2, scale: 5, reviewCount: 1526, stars: 5, url: "https://www.tripadvisor.com/Hotel_Review-g775870-d487550-Reviews-Leopard_Beach_Resort_Spa-Diani_Beach_Ukunda_Coast_Province.html", checkedOn: "2027-01-01" },
      { source: "Expedia", score: 8.6, scale: 10, reviewCount: 192, stars: 5, url: "https://www.expedia.co.uk/Mombasa-Hotels-Leopard-Beach-Resort-Spa.h8207675.Hotel-Information", checkedOn: "2027-01-01" },
    ],
  },
  "neptune-paradise": {
    rooms: ["Deluxe garden room", "Deluxe baobab room", "Deluxe sea-side room"],
    facilities: ["All-inclusive meal plan", "Swimming pools", "Spa", "Wi-Fi", "Kids club", "Water sports listed on Expedia"],
    policies: ["The Neptune sheet in the rates folder is a confidential contract and is not published.", "Check-in on that sheet is 14:00 and check-out is 12:00; times are confirmed on the quotation.", "Festive supplements can apply on 24 and 31 December."],
    importantInformation: ["Tripadvisor lists a 4-star hotel on Galu Beach.", "Maximum room occupancy on the operator sheet is 3 persons."],
    accessibility: ["Ask the resort about accessible rooms before travel."],
    reviews: [
      { source: "Tripadvisor", score: 4.1, scale: 5, reviewCount: 744, stars: 4, url: "https://www.tripadvisor.com/Hotel_Review-g1183084-d500906-Reviews-Neptune_Paradise_Beach_Resort_Spa-Galu_Beach_Coast_Province.html", checkedOn: "2027-01-01" },
      { source: "Expedia", score: 8.6, scale: 10, reviewCount: 42, stars: 4, url: "https://www.expedia.com/Mombasa-Hotels-Neptune-Paradise-Beach-Resort-Spa.h1528624.Hotel-Information", checkedOn: "2027-01-01" },
    ],
  },
  "pinewood": {
    rooms: ["Resort room with balcony", "Double or twin", "Family arrangement on request"],
    facilities: ["Beach access", "Swimming pools", "Spa", "Several restaurants", "Wi-Fi", "Gym"],
    policies: ["The Pinewood sheet in the rates folder is a net operator rate and is not published.", "Meal plan is named on the quotation."],
    importantInformation: ["Tripadvisor lists a 4-star resort on Galu Beach."],
    accessibility: ["Ask the resort about accessible rooms before travel."],
    reviews: [
      { source: "Tripadvisor", score: 4.7, scale: 5, reviewCount: 1093, stars: 4, url: "https://www.tripadvisor.com/Hotel_Review-g1183084-d501239-Reviews-Pinewood_Beach_Resort_Spa-Galu_Beach_Coast_Province.html", checkedOn: "2027-01-01" },
      { source: "Expedia", score: 9.4, scale: 10, reviewCount: 38, stars: 4, url: "https://www.expedia.com/Mombasa-Hotels-Pinewood-Beach-Resort-And-Spa.h2466855.Hotel-Information", checkedOn: "2027-01-01" },
    ],
  },
  "voyager-beach": {
    rooms: ["Garden room", "Superior garden-view cabin", "Sea-view or executive cabin on request"],
    facilities: ["Three pools listed on Expedia", "Beach access", "Restaurants", "Kids club mentioned in public reviews", "Non-motorised water sports, excluding marine park fees"],
    policies: ["The Voyager sheet in the rates folder is a 2026 contract and is not published.", "A circuit discount may apply when Voyager Ziwani and Voyager Beach are booked together; this is confirmed on quotation."],
    importantInformation: ["The resort is on the Nyali / Mombasa north coast, not Diani.", "Tripadvisor lists a 4-star class."],
    accessibility: ["Ask the resort about accessible rooms before travel."],
    reviews: [
      { source: "Tripadvisor", score: 4.6, scale: 5, reviewCount: 7856, stars: 4, url: "https://www.tripadvisor.com/Hotel_Review-g294210-d455736-Reviews-Voyager_Beach_Resort-Mombasa_Coast_Province.html", checkedOn: "2027-01-01" },
      { source: "Expedia", score: 8.8, scale: 10, reviewCount: 796, stars: 4, url: "https://www.expedia.com/Mombasa-Hotels-Voyager-Beach-Resort.h1747416.Hotel-Information", checkedOn: "2027-01-01" },
    ],
  },
  "mnarani": {
    rooms: ["Club room", "Double or twin", "Family room on request"],
    facilities: ["Swimming pools", "Private beach", "Water sports", "Restaurant", "Wi-Fi", "Gym listed on Expedia"],
    policies: ["The Mnarani sheet in the rates folder is an STO contract and is not published.", "Kilifi is kept separate from Diani."],
    importantInformation: ["Tripadvisor lists a 3-star hotel."],
    accessibility: ["Ask the club about accessible rooms before travel."],
    reviews: [
      { source: "Tripadvisor", score: 4.5, scale: 5, reviewCount: 916, stars: 3, url: "https://www.tripadvisor.com/Hotel_Review-g608436-d497810-Reviews-Mnarani_Beach_Club-Kilifi_Coast_Province.html", checkedOn: "2027-01-01" },
      { source: "Expedia", score: 8.6, scale: 10, stars: 3, url: "https://www.expedia.com.sg/Malindi-Hotels-Mnarani-Beach-Club.h77830617.Hotel-Information", checkedOn: "2027-01-01" },
    ],
  },
  "kizingo": {
    rooms: ["Beach banda", "Family arrangement on request"],
    facilities: ["Beach", "Restaurant with locally sourced meals", "Airport or airstrip transfers on request", "Free tea listed on a public directory"],
    policies: ["Kizingo is a remote Lamu beach lodge, usually reached by boat or light aircraft.", "The stay is quoted separately from a safari park day."],
    importantInformation: ["Tripadvisor lists Kizingo at 4.9 from 151 reviews.", "The lodge describes itself as a no-news, no-shoes beach stay."],
    accessibility: ["The lodge is on a remote beach. Ask about boat landing and banda access before travel."],
    reviews: [
      { source: "Tripadvisor", score: 4.9, scale: 5, reviewCount: 151, url: "https://www.tripadvisor.com/Hotel_Review-g294208-d554371-Reviews-Kizingo-Lamu_Island_Coast_Province.html", checkedOn: "2027-01-01" },
    ],
  },
  "voyager-ziwani": {
    rooms: ["Tented room", "Double or twin", "Family arrangement on request"],
    facilities: ["Restaurant", "Game viewing from camp", "Full board"],
    policies: ["The Voyager sheet in the rates folder is a contract and is not published.", "Park fees are separate."],
    importantInformation: ["Tripadvisor lists 4.8 from 855 reviews and ranks the camp first of 6 hotels in Tsavo West."],
    accessibility: ["Ask the camp about tent access before travel."],
    reviews: [
      { source: "Tripadvisor", score: 4.8, scale: 5, reviewCount: 855, url: "https://www.tripadvisor.com/Hotel_Review-g303978-d501970-Reviews-Voyager_Ziwani_Camp-Tsavo_National_Park_West_Coast_Province.html", checkedOn: "2027-01-01" },
    ],
  },
  "angata-tarangire": {
    rooms: ["Safari tent", "Double or twin", "Triple on request"],
    facilities: ["Full board", "Restaurant", "Bar or lounge", "Game package on request"],
    policies: ["Camping fees and the 1% tourism levy are not included in the 2026 rack sheet.", "The 2026 rack sheet ran to 9 December 2026 and is not a current January 2027 price."],
    importantInformation: ["The camp is near Kuro airstrip.", "Tripadvisor lists 4.8 from 353 reviews and a 3.5 star class."],
    accessibility: ["Ask the camp about tent access before travel."],
    reviews: [
      { source: "Tripadvisor", score: 4.8, scale: 5, reviewCount: 353, stars: 3.5, url: "https://www.tripadvisor.com/Hotel_Review-g608450-d10175991-Reviews-Ang_ata_Tarangire_Camp-Tarangire_National_Park_Arusha_Region.html", checkedOn: "2027-01-01" },
    ],
  },
  "angata-serengeti": {
    rooms: ["Safari tent", "Family tent on request", "Double or twin"],
    facilities: ["Full board", "Lounge", "Game package on request"],
    policies: ["Camping fees and the tourism levy are extra.", "The 2026 rack sheet is not a current January 2027 price."],
    importantInformation: ["The camp is in central Serengeti, Sero 2 / Seronera area.", "Tripadvisor lists 4.7 from 338 reviews."],
    accessibility: ["Ask the camp about tent access before travel."],
    reviews: [
      { source: "Tripadvisor", score: 4.7, scale: 5, reviewCount: 338, url: "https://www.tripadvisor.com/Hotel_Review-g24081720-d3690289-Reviews-Ang_ata_Serengeti_Camp-Seronera_Serengeti_National_Park.html", checkedOn: "2027-01-01" },
    ],
  },
  "angata-ngorongoro": {
    rooms: ["Safari tent", "Family unit on request", "Double or twin"],
    facilities: ["Full board", "Lounge", "Hot water bottles mentioned in public reviews"],
    policies: ["Park and conservation fees are extra.", "Nights are cold on the highland rim."],
    importantInformation: ["The camp is used before or after a crater day.", "Tripadvisor lists 4.6 from 307 reviews."],
    accessibility: ["Ask the camp about tent access before travel."],
    reviews: [
      { source: "Tripadvisor", score: 4.6, scale: 5, reviewCount: 307, url: "https://www.tripadvisor.com/Hotel_Review-g297913-d3686395-Reviews-Ang_ata_Camp_Ngorongoro-Arusha_Arusha_Region.html", checkedOn: "2027-01-01" },
    ],
  },
  "angata-migration": {
    rooms: ["Safari tent", "Double or twin", "Family arrangement on request"],
    facilities: ["Full board", "Game package on request"],
    policies: ["The camp is seasonal. The 2026 rack sheet listed closures in April, May, June and November.", "Ndutu is used from December to March; the northern Serengeti site is used later in the year."],
    importantInformation: ["Tripadvisor lists Ang'ata Migration Ndutu Camp at 4.7 from 162 reviews.", "Closed months are confirmed before quoting."],
    accessibility: ["Ask the camp about tent access before travel."],
    reviews: [
      { source: "Tripadvisor", score: 4.7, scale: 5, reviewCount: 162, url: "https://www.tripadvisor.com/Hotel_Review-g317085-d3690281-Reviews-Ang_ata_Migration_Ndutu_Camp-Ngorongoro_Conservation_Area_Arusha_Region.html", checkedOn: "2027-01-01" },
    ],
  },
  "kudu-karatu": {
    rooms: ["Deluxe Ruaha rondavel", "Serengeti suite", "Tembo family house", "Campsite pitch"],
    facilities: ["Swimming pool", "Restaurant and bar", "Wi-Fi", "Spa", "Laundry", "Garden", "Campsite"],
    policies: ["The rack sheet in the rates folder is valid April 2025 to March 2026 and is not a current January 2027 price.", "Full-board rates on that sheet apply to packed lunches; a hot lunch surcharge was listed.", "Child policy applies to resident and non-resident stays.", "Camping fee on that sheet was US$15 per person per night."],
    importantInformation: ["The lodge is in Karatu, not inside Ngorongoro Crater.", "Tripadvisor lists Kudu Lodge & Camp at 4.5 from 287 reviews and a 2-star class."],
    accessibility: ["Ask the lodge about ground-floor rooms before travel."],
    reviews: [
      { source: "Tripadvisor", score: 4.5, scale: 5, reviewCount: 287, stars: 2, url: "https://www.tripadvisor.com/Hotel_Review-g790144-d1195271-Reviews-Kudu_Lodge_Camp-Karatu_Arusha_Region.html", checkedOn: "2027-01-01" },
    ],
  },
  "farm-of-dreams": {
    rooms: ["Double or twin", "Family room", "Single on request"],
    facilities: ["Restaurant", "Garden", "Playground listed on Expedia", "Bar", "Wi-Fi in public areas"],
    policies: ["The 2025/2026 sheet lists STO and rack columns. Only a current approved rack figure would be published.", "That sheet is not a current January 2027 price.", "Children aged 13 and above were charged as adults on that sheet."],
    importantInformation: ["Tripadvisor lists 4.7 from 702 reviews and a 4-star class.", "Expedia lists 6.8 from 5 reviews."],
    accessibility: ["Ask the lodge about accessible rooms before travel."],
    reviews: [
      { source: "Tripadvisor", score: 4.7, scale: 5, reviewCount: 702, stars: 4, url: "https://www.tripadvisor.com/Hotel_Review-g790144-d8436440-Reviews-Farm_of_Dreams_Lodge-Karatu_Arusha_Region.html", checkedOn: "2027-01-01" },
      { source: "Expedia", score: 6.8, scale: 10, reviewCount: 5, stars: 4, url: "https://www.expedia.com/Karatu-Hotels-Farm-Of-Dreams-Lodge.h11806795.Hotel-Information", checkedOn: "2027-01-01" },
    ],
  },
  "dove-serengeti": {
    rooms: ["Standard tent", "Suite tent", "Family tent"],
    facilities: ["Full board", "Restaurant and bar", "Wi-Fi", "En-suite shower and toilet", "Charging station in tents", "Campfire"],
    policies: ["The Dove sheet lists both STO and rack columns. STO figures are not published.", "The opening-offer sheet was valid July 2025 to May 2026 and is not a current January 2027 price.", "Park fees, concession fees and game drives are extra on that sheet."],
    importantInformation: ["Tripadvisor lists 5.0 from 242 reviews."],
    accessibility: ["Ask the camp about tent access before travel."],
    reviews: [
      { source: "Tripadvisor", score: 5.0, scale: 5, reviewCount: 242, url: "https://www.tripadvisor.com/Hotel_Review-g27118045-d33239841-Reviews-Dove_Serengeti_Camp-Robanda_Serengeti_National_Park.html", checkedOn: "2027-01-01" },
    ],
  },
};
