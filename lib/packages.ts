export type ItineraryDay = {
  day: number;
  title: string;
  description: string;
};

export type Package = {
  slug: string;
  destination: "Thailand" | "Vietnam" | "Bali";
  title: string;
  tagline: string;
  nights: number;
  days: number;
  price: number;
  priceNote: string;
  image: string;
  gallery: string[];
  highlights: string[];
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  bestFor: string;
};

const img = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=80`;

export const destinationImages: Record<string, string> = {
  Thailand: img("1508009603885-50cf7c579365"),
  Vietnam: img("1528127269322-539801943592"),
  Bali: img("1537996194471-e657ff975ab0"),
};

export const destinationBlurb: Record<string, string> = {
  Thailand:
    "Gilded temples, island-hopping speedboats and street food that never sleeps.",
  Vietnam:
    "Limestone karsts, lantern-lit old towns and a coastline that stretches forever.",
  Bali:
    "Rice terraces, cliff-top temples and beach clubs made for slow mornings.",
};

export const packages: Package[] = [
  // ---------------- THAILAND ----------------
  {
    slug: "bangkok-pattaya-getaway",
    destination: "Thailand",
    title: "Bangkok & Pattaya Getaway",
    tagline: "Neon nights, gilded temples and Gulf-coast beaches",
    nights: 4,
    days: 5,
    price: 34999,
    priceNote: "per person, twin sharing",
    image: img("1508009603885-50cf7c579365"),
    gallery: [
      img("1508009603885-50cf7c579365"),
      img("1552465011-b4e21bf6e79a"),
      img("1573790387438-4da905039392"),
    ],
    highlights: [
      "Grand Palace & Wat Arun guided tour",
      "Coral Island speedboat day trip",
      "Rooftop dinner over the Chao Phraya",
      "Free time for Siam Paragon & night markets",
    ],
    bestFor: "First-timers & friend groups",
    itinerary: [
      {
        day: 1,
        title: "Arrive Bangkok",
        description:
          "Land in Bangkok and transfer to your hotel. Evening at leisure — stroll Asiatique The Riverfront and catch the Ferris wheel views over the river.",
      },
      {
        day: 2,
        title: "Temples & the Grand Palace",
        description:
          "Full-day city tour covering the Grand Palace, Wat Phra Kaew (Emerald Buddha) and Wat Arun, followed by a longtail boat ride through the Thonburi canals.",
      },
      {
        day: 3,
        title: "Transfer to Pattaya",
        description:
          "Morning drive to Pattaya (~2 hrs). Check in, then relax on the beach or explore the Sanctuary of Truth before an evening cabaret show.",
      },
      {
        day: 4,
        title: "Coral Island Escape",
        description:
          "Speedboat out to Koh Larn (Coral Island) for a full day of swimming, parasailing and beachside seafood lunch.",
      },
      {
        day: 5,
        title: "Departure",
        description:
          "Transfer back to Bangkok for your onward flight, with time for last-minute shopping en route.",
      },
    ],
    inclusions: [
      "4 nights hotel stay (Bangkok + Pattaya)",
      "Daily breakfast",
      "Airport & intercity transfers",
      "All tours as per itinerary with English-speaking guide",
      "Coral Island speedboat trip",
    ],
    exclusions: [
      "International flights",
      "Thailand e-visa / visa-on-arrival fee",
      "Personal expenses & tips",
      "Travel insurance",
    ],
  },
  {
    slug: "phuket-krabi-island-escape",
    destination: "Thailand",
    title: "Phuket & Krabi Island Escape",
    tagline: "Limestone cliffs, turquoise coves and sunset beach bars",
    nights: 5,
    days: 6,
    price: 42999,
    priceNote: "per person, twin sharing",
    image: img("1552733407-5d5c46c3bb3b"),
    gallery: [
      img("1552733407-5d5c46c3bb3b"),
      img("1552465011-b4e21bf6e79a"),
      img("1508009603885-50cf7c579365"),
    ],
    highlights: [
      "Phi Phi Islands & Maya Bay boat tour",
      "Krabi's Railay Beach by longtail boat",
      "James Bond Island via Ao Phang Nga Bay",
      "Free evening at Patong / Ao Nang beach",
    ],
    bestFor: "Beach lovers & photographers",
    itinerary: [
      {
        day: 1,
        title: "Arrive Phuket",
        description:
          "Arrive in Phuket, transfer to your beachfront hotel and unwind at Patong Beach.",
      },
      {
        day: 2,
        title: "Phi Phi Islands Day Trip",
        description:
          "Full-day speedboat tour to Phi Phi Islands and Maya Bay, with snorkelling at Pileh Lagoon and lunch on the beach.",
      },
      {
        day: 3,
        title: "Phang Nga Bay & James Bond Island",
        description:
          "Cruise through dramatic limestone karsts to James Bond Island, with a canoe ride through hidden lagoons.",
      },
      {
        day: 4,
        title: "Transfer to Krabi",
        description:
          "Drive to Krabi (~3 hrs), check in near Ao Nang, evening free to explore the night market.",
      },
      {
        day: 5,
        title: "Railay Beach & Four Islands",
        description:
          "Longtail boat to Railay Beach for cliff views, then island-hop to Chicken Island, Poda Island and Tup Island for snorkelling.",
      },
      {
        day: 6,
        title: "Departure",
        description: "Transfer to Krabi airport for your onward flight.",
      },
    ],
    inclusions: [
      "5 nights hotel stay (Phuket + Krabi)",
      "Daily breakfast",
      "All transfers between cities",
      "Phi Phi Islands speedboat tour with lunch",
      "James Bond Island & Four Islands tours",
    ],
    exclusions: [
      "International flights",
      "Thailand e-visa / visa-on-arrival fee",
      "Personal expenses & tips",
      "Travel insurance",
    ],
  },
  {
    slug: "chiang-mai-cultural-trail",
    destination: "Thailand",
    title: "Chiang Mai Cultural Trail",
    tagline: "Mountain temples, lantern skies and gentle elephants",
    nights: 4,
    days: 5,
    price: 31999,
    priceNote: "per person, twin sharing",
    image: img("1598935898639-81586f7d2129"),
    gallery: [
      img("1598935898639-81586f7d2129"),
      img("1508009603885-50cf7c579365"),
      img("1573790387438-4da905039392"),
    ],
    highlights: [
      "Doi Suthep temple at sunrise",
      "Ethical elephant sanctuary visit",
      "Old City food & night bazaar walk",
      "Mae Rim countryside cycling tour",
    ],
    bestFor: "Culture seekers & nature lovers",
    itinerary: [
      {
        day: 1,
        title: "Arrive Chiang Mai",
        description:
          "Arrive and settle into the Old City. Evening walk through Chiang Mai Night Bazaar for street food and local crafts.",
      },
      {
        day: 2,
        title: "Doi Suthep & Old City Temples",
        description:
          "Morning visit to Wat Phra That Doi Suthep for panoramic valley views, followed by Wat Chedi Luang and Wat Phra Singh in the afternoon.",
      },
      {
        day: 3,
        title: "Elephant Sanctuary Day",
        description:
          "Full day at an ethical elephant sanctuary — feeding, bathing and walking alongside rescued elephants in the jungle (no riding).",
      },
      {
        day: 4,
        title: "Countryside & Craft Villages",
        description:
          "Cycle through Mae Rim's rice fields, visit an umbrella-making village and a local coffee farm, then relax at a hot spring.",
      },
      {
        day: 5,
        title: "Departure",
        description: "Free morning for last-minute shopping before your airport transfer.",
      },
    ],
    inclusions: [
      "4 nights boutique hotel stay",
      "Daily breakfast",
      "All transfers & tours as per itinerary",
      "Ethical elephant sanctuary entry & lunch",
      "English-speaking local guide",
    ],
    exclusions: [
      "International flights",
      "Thailand e-visa / visa-on-arrival fee",
      "Personal expenses & tips",
      "Travel insurance",
    ],
  },

  // ---------------- VIETNAM ----------------
  {
    slug: "hanoi-halong-bay-discovery",
    destination: "Vietnam",
    title: "Hanoi & Ha Long Bay Discovery",
    tagline: "Old Quarter charm and a night afloat on emerald waters",
    nights: 4,
    days: 5,
    price: 38999,
    priceNote: "per person, twin sharing",
    image: img("1528127269322-539801943592"),
    gallery: [
      img("1528127269322-539801943592"),
      img("1559592413-7cec4d0cae2b"),
      img("1520769945061-0a448c463865"),
    ],
    highlights: [
      "Overnight cruise in Ha Long Bay",
      "Kayaking through limestone caves",
      "Hanoi Old Quarter street-food walk",
      "Water puppet show & Temple of Literature",
    ],
    bestFor: "Couples & first-time Vietnam visitors",
    itinerary: [
      {
        day: 1,
        title: "Arrive Hanoi",
        description:
          "Arrive in Hanoi, check in, and take an evening stroll around Hoan Kiem Lake and the Old Quarter's 36 streets.",
      },
      {
        day: 2,
        title: "Hanoi City Tour",
        description:
          "Visit the Temple of Literature, Ho Chi Minh Mausoleum complex and the Museum of Ethnology, followed by a traditional water puppet show at night.",
      },
      {
        day: 3,
        title: "Ha Long Bay Cruise Embarkation",
        description:
          "Drive to Ha Long Bay (~3.5 hrs) and board your overnight cruise. Kayak to a hidden lagoon and watch the sunset from the sundeck.",
      },
      {
        day: 4,
        title: "Cruise Cave Exploration & Return",
        description:
          "Morning Tai Chi on deck, visit Sung Sot Cave, then disembark and drive back to Hanoi for a free evening.",
      },
      {
        day: 5,
        title: "Departure",
        description: "Free morning for the Dong Xuan Market before your airport transfer.",
      },
    ],
    inclusions: [
      "3 nights hotel (Hanoi) + 1 night cabin cruise",
      "Daily breakfast, all meals on the cruise",
      "Ha Long Bay cruise with kayaking",
      "Water puppet show tickets",
      "All transfers & English-speaking guide",
    ],
    exclusions: [
      "International flights",
      "Vietnam e-visa fee",
      "Personal expenses & tips",
      "Travel insurance",
    ],
  },
  {
    slug: "da-nang-hoi-an-heritage",
    destination: "Vietnam",
    title: "Da Nang & Hoi An Heritage",
    tagline: "Golden Bridge views and lantern-lit ancient streets",
    nights: 5,
    days: 6,
    price: 44999,
    priceNote: "per person, twin sharing",
    image: img("1559592413-7cec4d0cae2b"),
    gallery: [
      img("1559592413-7cec4d0cae2b"),
      img("1528127269322-539801943592"),
      img("1583417319070-4a69db38a482"),
    ],
    highlights: [
      "Ba Na Hills & the Golden Bridge",
      "Hoi An Ancient Town lantern walk",
      "My Son Sanctuary ruins tour",
      "Cooking class with a local family",
    ],
    bestFor: "Heritage & food explorers",
    itinerary: [
      {
        day: 1,
        title: "Arrive Da Nang",
        description:
          "Arrive in Da Nang, check in near My Khe Beach and relax after your flight.",
      },
      {
        day: 2,
        title: "Ba Na Hills & Golden Bridge",
        description:
          "Cable car up to Ba Na Hills, walk across the iconic Golden Bridge held by giant stone hands, and explore the French Village and Fantasy Park.",
      },
      {
        day: 3,
        title: "Marble Mountains & Hoi An",
        description:
          "Visit the Marble Mountains' cave temples en route to Hoi An, then check in and spend the evening among Hoi An's famous lanterns and river boats.",
      },
      {
        day: 4,
        title: "Hoi An Ancient Town & Cooking Class",
        description:
          "Morning walking tour of Hoi An's UNESCO-listed Ancient Town, followed by a hands-on Vietnamese cooking class with a local family.",
      },
      {
        day: 5,
        title: "My Son Sanctuary",
        description:
          "Half-day trip to the My Son Sanctuary, a cluster of ancient Cham temple ruins set in a jungle valley. Afternoon free for tailoring or the beach.",
      },
      {
        day: 6,
        title: "Departure",
        description: "Transfer back to Da Nang airport for your onward flight.",
      },
    ],
    inclusions: [
      "5 nights hotel stay (Da Nang + Hoi An)",
      "Daily breakfast",
      "Ba Na Hills cable car & entrance tickets",
      "Cooking class with ingredients",
      "All transfers & English-speaking guide",
    ],
    exclusions: [
      "International flights",
      "Vietnam e-visa fee",
      "Personal expenses & tips",
      "Travel insurance",
    ],
  },
  {
    slug: "ho-chi-minh-mekong-delta",
    destination: "Vietnam",
    title: "Ho Chi Minh & Mekong Delta",
    tagline: "War history by day, floating markets by dawn",
    nights: 4,
    days: 5,
    price: 33999,
    priceNote: "per person, twin sharing",
    image: img("1583417319070-4a69db38a482"),
    gallery: [
      img("1583417319070-4a69db38a482"),
      img("1528127269322-539801943592"),
      img("1520769945061-0a448c463865"),
    ],
    highlights: [
      "Cu Chi Tunnels guided tour",
      "Mekong Delta boat & floating market",
      "War Remnants Museum & Notre-Dame Cathedral",
      "Ben Thanh Market food crawl",
    ],
    bestFor: "History buffs & foodies",
    itinerary: [
      {
        day: 1,
        title: "Arrive Ho Chi Minh City",
        description:
          "Arrive, check in, and take an evening walk around Nguyen Hue walking street and the Saigon riverside.",
      },
      {
        day: 2,
        title: "City Landmarks",
        description:
          "Visit the War Remnants Museum, Notre-Dame Cathedral, Central Post Office and Reunification Palace, ending with a Ben Thanh Market food crawl.",
      },
      {
        day: 3,
        title: "Cu Chi Tunnels",
        description:
          "Half-day trip to the Cu Chi Tunnels to explore the underground tunnel network used during the Vietnam War, with a guided history briefing.",
      },
      {
        day: 4,
        title: "Mekong Delta Day Trip",
        description:
          "Boat cruise through the Mekong Delta's canals, visit a floating market, a coconut candy workshop and taste tropical fruits fresh from the orchard.",
      },
      {
        day: 5,
        title: "Departure",
        description: "Free morning before your transfer to the airport.",
      },
    ],
    inclusions: [
      "4 nights hotel stay",
      "Daily breakfast",
      "Cu Chi Tunnels & Mekong Delta tours with lunch",
      "All transfers & English-speaking guide",
      "Entrance fees as per itinerary",
    ],
    exclusions: [
      "International flights",
      "Vietnam e-visa fee",
      "Personal expenses & tips",
      "Travel insurance",
    ],
  },

  // ---------------- BALI ----------------
  {
    slug: "bali-bliss-ubud-seminyak",
    destination: "Bali",
    title: "Bali Bliss: Ubud & Seminyak",
    tagline: "Rice terraces by day, beach clubs by sunset",
    nights: 4,
    days: 5,
    price: 36999,
    priceNote: "per person, twin sharing",
    image: img("1537996194471-e657ff975ab0"),
    gallery: [
      img("1537996194471-e657ff975ab0"),
      img("1518548419970-58e3b4079ab2"),
      img("1573790387438-4da905039392"),
    ],
    highlights: [
      "Tegallalang Rice Terrace & swing photo stop",
      "Tirta Empul water temple purification",
      "Seminyak sunset at a beach club",
      "Traditional Balinese spa session",
    ],
    bestFor: "Couples & wellness travellers",
    itinerary: [
      {
        day: 1,
        title: "Arrive Bali, transfer to Ubud",
        description:
          "Arrive in Denpasar and drive up to Ubud. Evening at leisure exploring Ubud's art markets and cafés.",
      },
      {
        day: 2,
        title: "Ubud Temples & Rice Terraces",
        description:
          "Visit Tirta Empul holy spring temple, the Tegallalang Rice Terraces, and a coffee plantation, ending with a sunset at Campuhan Ridge.",
      },
      {
        day: 3,
        title: "Ubud Wellness Day",
        description:
          "Morning yoga or a Balinese spa treatment, free time to browse Ubud Market, then transfer down to Seminyak in the evening.",
      },
      {
        day: 4,
        title: "Seminyak Beach Day",
        description:
          "Relax at Seminyak Beach, browse boutique shopping streets, and enjoy a sunset dinner at a beach club.",
      },
      {
        day: 5,
        title: "Departure",
        description: "Free morning before your airport transfer.",
      },
    ],
    inclusions: [
      "2 nights Ubud + 2 nights Seminyak hotel stay",
      "Daily breakfast",
      "All transfers & tours as per itinerary",
      "Balinese spa session",
      "English-speaking driver-guide",
    ],
    exclusions: [
      "International flights",
      "Indonesia visa-on-arrival fee",
      "Personal expenses & tips",
      "Travel insurance",
    ],
  },
  {
    slug: "bali-island-hopper",
    destination: "Bali",
    title: "Bali Island Hopper: Nusa Penida & Uluwatu",
    tagline: "Cliff-top temples and the bluest water you've seen",
    nights: 5,
    days: 6,
    price: 45999,
    priceNote: "per person, twin sharing",
    image: img("1555400038-63f5ba517a47"),
    gallery: [
      img("1555400038-63f5ba517a47"),
      img("1537996194471-e657ff975ab0"),
      img("1518548419970-58e3b4079ab2"),
    ],
    highlights: [
      "Nusa Penida day trip: Kelingking & Broken Beach",
      "Uluwatu Temple Kecak fire dance at sunset",
      "Snorkelling with manta rays (seasonal)",
      "Padang Padang & Melasti beach hopping",
    ],
    bestFor: "Adventure & photography lovers",
    itinerary: [
      {
        day: 1,
        title: "Arrive Bali",
        description: "Arrive in Denpasar, transfer to your hotel near Uluwatu, evening at leisure.",
      },
      {
        day: 2,
        title: "Nusa Penida — West Side",
        description:
          "Fast boat to Nusa Penida for Kelingking Beach's iconic viewpoint, Broken Beach and Angel's Billabong.",
      },
      {
        day: 3,
        title: "Nusa Penida — Snorkelling",
        description:
          "Snorkelling trip at Crystal Bay and Manta Point (seasonal manta ray sightings), returning to Bali by evening.",
      },
      {
        day: 4,
        title: "Uluwatu & the Bukit Peninsula",
        description:
          "Beach-hop through Padang Padang and Melasti, then watch the Kecak fire dance at Uluwatu Temple as the sun sets over the cliffs.",
      },
      {
        day: 5,
        title: "Free Day in Uluwatu",
        description:
          "Full day at leisure — surf lessons, beach clubs, or a cliffside spa day, entirely at your own pace.",
      },
      {
        day: 6,
        title: "Departure",
        description: "Transfer to the airport for your onward flight.",
      },
    ],
    inclusions: [
      "5 nights hotel stay near Uluwatu",
      "Daily breakfast",
      "Nusa Penida fast boat & full-day tours",
      "Uluwatu Kecak dance tickets",
      "All transfers & English-speaking guide",
    ],
    exclusions: [
      "International flights",
      "Indonesia visa-on-arrival fee",
      "Personal expenses & tips",
      "Travel insurance",
    ],
  },
  {
    slug: "bali-honeymoon-escape",
    destination: "Bali",
    title: "Bali Honeymoon Escape",
    tagline: "Private villas, candlelit dinners and quiet cliffs",
    nights: 6,
    days: 7,
    price: 58999,
    priceNote: "per couple, private villa",
    image: img("1518548419970-58e3b4079ab2"),
    gallery: [
      img("1518548419970-58e3b4079ab2"),
      img("1537996194471-e657ff975ab0"),
      img("1555400038-63f5ba517a47"),
    ],
    highlights: [
      "Private pool villa stays in Ubud & Uluwatu",
      "Candlelight dinner on the beach",
      "Couples spa ritual & flower bath",
      "Sunrise Mount Batur trek (optional)",
    ],
    bestFor: "Honeymooners & anniversaries",
    itinerary: [
      {
        day: 1,
        title: "Arrive Bali, private villa check-in",
        description:
          "Arrive and transfer to a private pool villa in Ubud, welcomed with a flower bath and welcome drink.",
      },
      {
        day: 2,
        title: "Ubud Romance Day",
        description:
          "Visit Tegallalang Rice Terraces and Tirta Empul temple, followed by a couples' spa ritual back at the villa.",
      },
      {
        day: 3,
        title: "Optional Sunrise Trek",
        description:
          "Early sunrise trek up Mount Batur volcano (optional), followed by a relaxed day at the villa or a hot springs soak.",
      },
      {
        day: 4,
        title: "Transfer to Uluwatu",
        description:
          "Drive to Uluwatu and check into a cliff-top private villa. Evening candlelight dinner on the beach.",
      },
      {
        day: 5,
        title: "Uluwatu & Beach Clubs",
        description:
          "Beach hop through Padang Padang and Melasti, and watch the Kecak fire dance at Uluwatu Temple at sunset.",
      },
      {
        day: 6,
        title: "Free Day Together",
        description:
          "A day entirely at your own pace — private beach cabana, surf lesson, or simply your villa's infinity pool.",
      },
      {
        day: 7,
        title: "Departure",
        description: "Transfer to the airport for your onward flight, with fond memories in tow.",
      },
    ],
    inclusions: [
      "6 nights private pool villa (Ubud + Uluwatu)",
      "Daily breakfast",
      "One candlelight beach dinner",
      "Couples spa ritual",
      "All transfers & English-speaking guide",
    ],
    exclusions: [
      "International flights",
      "Indonesia visa-on-arrival fee",
      "Personal expenses & tips",
      "Travel insurance",
    ],
  },
];

export function getPackage(slug: string) {
  return packages.find((p) => p.slug === slug);
}

export function getPackagesByDestination(destination: string) {
  return packages.filter((p) => p.destination === destination);
}
