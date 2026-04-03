export interface Tier {
  id: string;
  name: string;
  priceModifier: number;
  hotels: { icon: string, text: string }[];
}

export interface Addon {
  id: string;
  name: string;
  price: number;
  durationModifier: number;
  icon: string;
}

export interface ModularPackage {
  id: string;
  category: 'daytrip' | 'classic' | 'grand' | 'luxury';
  title: string;
  baseDuration: string;
  baseDays: number;
  locations: string;
  groupSize: string;
  languages: string;
  tagline: string;
  quickIncludes: { icon: string, text: string }[];
  basePrice: number;
  image: string;
  ribbon?: string;
  itinerary: { day: string, title: string, activities: string }[];
  inclusions: { text: string, included: boolean }[];
  tiers: Tier[];
  addons: Addon[];
  depositPolicy: string;
  cancelPolicy: string;
}

export const dummyModularPackages: ModularPackage[] = [
  {
    id: "pkg-classic-1",
    category: "classic",
    title: "The Classic Egypt Journey",
    baseDuration: "8 Days / 7 Nights",
    baseDays: 8,
    locations: "Cairo · Luxor · Aswan",
    groupSize: "Private & Fully-Guided",
    languages: "English",
    tagline: "A culturally rich itinerary exploring the Pyramids, the monumental temples of Luxor, and a luxurious Nile Cruise.",
    quickIncludes: [
      { icon: "UserCheck", text: "Private Guide" },
      { icon: "Ship", text: "Nile Cruise" },
      { icon: "Ticket", text: "All Entrances" },
      { icon: "Car", text: "Private Transfers" }
    ],
    basePrice: 1250,
    image: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?q=80&w=2070&auto=format&fit=crop",
    ribbon: "Most Popular",
    itinerary: [
      { day: "Day 1", title: "Arrival Cairo", activities: "Arrive at Cairo International Airport · Meet & Assist · Private transfer to your hotel" },
      { day: "Day 2", title: "Giza Pyramids & GEM", activities: "Visit the Giza Pyramids · The Great Sphinx · The Grand Egyptian Museum (GEM)" },
      { day: "Day 3", title: "Islamic & Coptic Cairo", activities: "Explore Islamic Cairo (Citadel of Saladin, Khan El Khalili) · Coptic Cairo (Hanging Church, Ben Ezra)" },
      { day: "Day 4", title: "Fly to Luxor & East Bank", activities: "Morning flight to Luxor · Visit Karnak Temple · Visit Luxor Temple by night" },
      { day: "Day 5", title: "Luxor West Bank", activities: "Visit the Valley of the Kings · Temple of Queen Hatshepsut · Colossi of Memnon" },
      { day: "Day 6", title: "Fly to Aswan & City Tour", activities: "Flight to Aswan · Aswan City Tour (Philae Temple, High Dam, Unfinished Obelisk)" },
      { day: "Day 7", title: "Abu Simbel Day Trip", activities: "Early morning excursion to the spectacular Abu Simbel Temples" },
      { day: "Day 8", title: "Fly Cairo & Departure", activities: "Flight to Cairo · Connect to your international departure" }
    ],
    inclusions: [
      { text: "Private licensed guide throughout", included: true },
      { text: "All entrance fees", included: true },
      { text: "Domestic Flights (Cairo-Luxor, Luxor-Aswan, Aswan-Cairo)", included: true },
      { text: "All transfers in air-conditioned private vehicles", included: true },
      { text: "Airport meet & assist", included: true },
      { text: "International flights", included: false },
      { text: "Tipping & Personal expenses", included: false }
    ],
    tiers: [
      {
        id: "tier-standard",
        name: "Standard 5★",
        priceModifier: 0,
        hotels: [
          { icon: "Hotel", text: "Cairo: Steigenberger Tahrir (3N)" },
          { icon: "Hotel", text: "Luxor: Steigenberger Nile Palace (2N)" },
          { icon: "Hotel", text: "Aswan: Tolip Aswan (2N)" }
        ]
      },
      {
        id: "tier-luxury",
        name: "Luxury 5★",
        priceModifier: 580,
        hotels: [
          { icon: "Hotel", text: "Cairo: Hyatt Regency Cairo West (3N)" },
          { icon: "Hotel", text: "Luxor: Sofitel Winter Palace (2N)" },
          { icon: "Hotel", text: "Aswan: Movenpick Resort Aswan (2N)" }
        ]
      }
    ],
    addons: [
      { id: "addon-hurghada", name: "Add Hurghada Beach Stay", price: 400, durationModifier: 3, icon: "Umbrella" },
      { id: "addon-alexandria", name: "Add Alexandria Day Trip", price: 150, durationModifier: 1, icon: "Landmark" },
      { id: "addon-sphinx", name: "VIP Sphinx Paws Entry", price: 500, durationModifier: 0, icon: "Ticket" },
      { id: "addon-balloon", name: "Hot Air Balloon in Luxor", price: 100, durationModifier: 0, icon: "Plane" }
    ],
    depositPolicy: "25% deposit via Visa/MasterCard to confirm · 25% 60 days prior · 50% upon arrival.",
    cancelPolicy: "61+ days: 20% fee · 60–31 days: 35% fee · 30–15 days: 50% fee · 14–1 days: 100% fee"
  },
  {
    id: "pkg-short-1",
    category: "classic",
    title: "Short Break Cairo — 4 Days",
    baseDuration: "4 Days / 3 Nights",
    baseDays: 4,
    locations: "Cairo",
    groupSize: "Private & Fully-Guided",
    languages: "English",
    tagline: "A quick but comprehensive dive into Cairo's greatest hits, from the Pyramids to the medieval Citadel, with evening entertainment.",
    quickIncludes: [
      { icon: "UserCheck", text: "Private Guide" },
      { icon: "Hotel", text: "5-Star Hotels" },
      { icon: "Ticket", text: "All Entrances" },
      { icon: "Car", text: "Private Transfers" }
    ],
    basePrice: 650,
    image: "https://images.unsplash.com/photo-1572252009286-268acec5ca0a?q=80&w=2070&auto=format&fit=crop",
    ribbon: "Short Break",
    itinerary: [
      { day: "Day 1", title: "Arrival Cairo", activities: "Arrive at Cairo Airport · Meet & Assist · Transfer to your hotel" },
      { day: "Day 2", title: "Pyramids, GEM & Sound & Light Show", activities: "Giza Pyramids Complex · The Grand Egyptian Museum (GEM) · Evening Sound & Light Show at Giza" },
      { day: "Day 3", title: "Islamic Cairo, Coptic Cairo & Dinner Cruise", activities: "Citadel of Saladin · Khan El Khalili · Hanging Church · Evening Nile Dinner Cruise" },
      { day: "Day 4", title: "Departure", activities: "Breakfast at the hotel · Transfer to Cairo Airport for final departure (or Alexandria Day Trip if time allows)" }
    ],
    inclusions: [
      { text: "Private licensed guide throughout", included: true },
      { text: "All entrance fees to mentioned sites", included: true },
      { text: "All transfers in air-conditioned private vehicles", included: true },
      { text: "3 Nights Hotel Accommodation", included: true },
      { text: "International flights", included: false },
      { text: "Tipping & Personal expenses", included: false }
    ],
    tiers: [
      {
        id: "tier-standard-short1",
        name: "Standard 5★",
        priceModifier: 0,
        hotels: [
          { icon: "Hotel", text: "Cairo: Steigenberger Tahrir (3N)" }
        ]
      },
      {
        id: "tier-luxury-short1",
        name: "Luxury 5★",
        priceModifier: 250,
        hotels: [
          { icon: "Hotel", text: "Cairo: Four Seasons Nile Plaza (3N)" }
        ]
      }
    ],
    addons: [
      { id: "addon-sphinx-short1", name: "VIP Sphinx Paws Entry", price: 500, durationModifier: 0, icon: "Ticket" }
    ],
    depositPolicy: "25% deposit via Visa/MasterCard to confirm · 25% 60 days prior · 50% upon arrival.",
    cancelPolicy: "61+ days: 20% fee · 60–31 days: 35% fee · 30–15 days: 50% fee · 14–1 days: 100% fee"
  },
  {
    id: "pkg-short-2",
    category: "classic",
    title: "5 Days Cairo and Alexandria Tour Package",
    baseDuration: "5 Days / 4 Nights",
    baseDays: 5,
    locations: "Cairo · Alexandria",
    groupSize: "Private & Fully-Guided",
    languages: "English",
    tagline: "Enjoy a 5 days / 4 nights Cairo and Alexandria tour package joining your private guide to explore the Pyramids, Old Cairo, and Alexandria.",
    quickIncludes: [
      { icon: "UserCheck", text: "Private Guide" },
      { icon: "Hotel", text: "5-Star Hotels" },
      { icon: "Ticket", text: "All Entrances" },
      { icon: "Car", text: "Private Transfers" }
    ],
    basePrice: 850,
    image: "https://images.unsplash.com/photo-1553603227-2358aabe8eb8?q=80&w=2070&auto=format&fit=crop",
    ribbon: "City Explorer",
    itinerary: [
      { day: "Day 1", title: "Arrival at Cairo Airport", activities: "Arrive at Cairo Airport · Meet & Assist · Transfer to 5* hotel for check-in" },
      { day: "Day 2", title: "Pyramids, GEM & Saqqara", activities: "Giza Pyramids Complex · The Great Sphinx · Valley Temple · The Grand Egyptian Museum · Saqqara Step Pyramid" },
      { day: "Day 3", title: "Cairo Landmarks", activities: "The Egyptian Museum · Salah El Din Citadel · Mohamed Ali Mosque · National Museum of Egyptian Civilization · Al Muizz Street · Khan El Khalili" },
      { day: "Day 4", title: "Alexandria Attractions", activities: "Catacombs of Kom El Shoqafa · Pompey's Pillar · Qaitbay Citadel · Alexandria Library" },
      { day: "Day 5", title: "Departure", activities: "Breakfast at the hotel · Transfer to Cairo Airport for final departure" }
    ],
    inclusions: [
      { text: "Private licensed guide throughout", included: true },
      { text: "All entrance fees to mentioned sites", included: true },
      { text: "All transfers in air-conditioned private vehicles", included: true },
      { text: "4 Nights Hotel Accommodation", included: true },
      { text: "International flights", included: false },
      { text: "Tipping & Personal expenses", included: false }
    ],
    tiers: [
      {
        id: "tier-standard-short2",
        name: "Standard 5★",
        priceModifier: 0,
        hotels: [
          { icon: "Hotel", text: "Cairo: Steigenberger Tahrir (4N)" }
        ]
      },
      {
        id: "tier-luxury-short2",
        name: "Luxury 5★",
        priceModifier: 350,
        hotels: [
          { icon: "Hotel", text: "Cairo: Four Seasons Nile Plaza (4N)" }
        ]
      }
    ],
    addons: [
      { id: "addon-sphinx-short2", name: "VIP Sphinx Paws Entry", price: 500, durationModifier: 0, icon: "Ticket" }
    ],
    depositPolicy: "25% deposit via Visa/MasterCard to confirm · 25% 60 days prior · 50% upon arrival.",
    cancelPolicy: "61+ days: 20% fee · 60–31 days: 35% fee · 30–15 days: 50% fee · 14–1 days: 100% fee"
  },
  {
    id: "pkg-grand-1",
    category: "grand",
    title: "14 Days Grand Egypt (Premium)",
    baseDuration: "14 Days / 13 Nights",
    baseDays: 14,
    locations: "Cairo · Alexandria · Luxor · Nile Cruise · Aswan",
    groupSize: "Private & Fully-Guided",
    languages: "English, Spanish, French",
    tagline: "The ultimate premium journey through Egypt, featuring a luxurious Dahabiya Nile Cruise and comprehensive exploration of Cairo, Alexandria, Luxor, and Aswan.",
    quickIncludes: [
      { icon: "UserCheck", text: "Private Guide" },
      { icon: "Ship", text: "Dahabiya Cruise" },
      { icon: "Ticket", text: "All Entrances" },
      { icon: "Plane", text: "Domestic Flights" }
    ],
    basePrice: 3200,
    image: "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?q=80&w=2070&auto=format&fit=crop",
    ribbon: "Premium",
    itinerary: [
      { day: "Day 1", title: "Arrival Cairo", activities: "VIP Airport Meet & Assist · Transfer to your hotel in Cairo" },
      { day: "Day 2", title: "Pyramids, GEM & Sound & Light", activities: "Giza Pyramids · Grand Egyptian Museum (GEM) · Evening Sound & Light Show" },
      { day: "Day 3", title: "Museums & Old Cairo", activities: "Egyptian Museum · Islamic Cairo (Citadel & Khan El Khalili) · Coptic Cairo" },
      { day: "Day 4", title: "Alexandria Day Trip", activities: "Drive to Alexandria · Bibliotheca Alexandrina · Citadel of Qaitbay · Catacombs" },
      { day: "Day 5", title: "Fly Luxor & East Bank", activities: "Morning flight to Luxor · Optional Hot Air Balloon · Karnak & Luxor Temples" },
      { day: "Day 6", title: "Luxor West Bank", activities: "Valley of the Kings · Deir El Medina · Hatshepsut Temple · Colossi of Memnon" },
      { day: "Day 7", title: "Dendera & Abydos", activities: "Full day excursion to Dendera Temple of Hathor and Abydos Temple of Seti I" },
      { day: "Day 8", title: "Embark Dahabiya Cruise", activities: "Board your private traditional Dahabiya wooden sailboat in Luxor" },
      { day: "Day 9", title: "Sailing the Nile", activities: "Gentle sailing away from the crowds · Enjoy the slower pace and boutique feel" },
      { day: "Day 10", title: "Edfu Temple", activities: "Visit the Temple of Horus in Edfu via traditional horse carriage" },
      { day: "Day 11", title: "Kom Ombo Temple", activities: "Visit the dual Temple of Sobek & Haroeris · Sail into Aswan" },
      { day: "Day 12", title: "Aswan City Tour", activities: "Disembark Dahabiya · Philae Temple · High Dam · Unfinished Obelisk" },
      { day: "Day 13", title: "Abu Simbel & Nubian Village", activities: "Early morning trip to Abu Simbel Temples · Afternoon Nubian Village Experience" },
      { day: "Day 14", title: "Fly Cairo & Departure", activities: "Morning flight back to Cairo · Connect to your international departure" }
    ],
    inclusions: [
      { text: "Private Egyptologist guide", included: true },
      { text: "All entrance fees to mentioned sites", included: true },
      { text: "Domestic Flights (Cairo-Luxor, Aswan-Cairo)", included: true },
      { text: "5 Nights Dahabiya Luxury Sailing Cruise (Full Board)", included: true },
      { text: "All transfers in air-conditioned private vehicles", included: true },
      { text: "International flights", included: false },
      { text: "Entry Visa to Egypt", included: false }
    ],
    tiers: [
      {
        id: "tier-premium-grand",
        name: "Premium 5★",
        priceModifier: 0,
        hotels: [
          { icon: "Hotel", text: "Cairo: Marriott Mena House (4N)" },
          { icon: "Hotel", text: "Luxor: Sofitel Winter Palace (3N)" },
          { icon: "Ship", text: "Cruise: Luxury Dahabiya (5N)" },
          { icon: "Hotel", text: "Aswan: Sofitel Legend Old Cataract (1N)" }
        ]
      }
    ],
    addons: [
      { id: "addon-balloon-grand", name: "Hot Air Balloon in Luxor", price: 100, durationModifier: 0, icon: "Plane" },
      { id: "addon-old-cataract-dinner", name: "Old Cataract Hotel Dinner", price: 120, durationModifier: 0, icon: "Utensils" }
    ],
    depositPolicy: "25% deposit via Visa/MasterCard to confirm · 25% 60 days prior · 50% upon arrival.",
    cancelPolicy: "61+ days: 20% fee · 60–31 days: 35% fee · 30–15 days: 50% fee · 14–1 days: 100% fee"
  },
  {
    id: "pkg-luxury-1",
    category: "luxury",
    title: "10 Days Nile Cruise Classic",
    baseDuration: "10 Days / 9 Nights",
    baseDays: 10,
    locations: "Cairo · Luxor · Nile Cruise · Aswan",
    groupSize: "Private VIP",
    languages: "English, Spanish, French, German",
    tagline: "A perfectly paced 10-day journey combining the wonders of Cairo with a classic Nile Cruise from Luxor to Aswan, featuring Abu Simbel.",
    quickIncludes: [
      { icon: "Gem", text: "Luxury Hotels" },
      { icon: "Ship", text: "Nile Cruise" },
      { icon: "UserCheck", text: "Private Guide" },
      { icon: "Ticket", text: "All Entrances" }
    ],
    basePrice: 1850,
    image: "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?q=80&w=1974&auto=format&fit=crop",
    ribbon: "Top Seller",
    itinerary: [
      { day: "Day 1", title: "Arrival Cairo", activities: "Airport meet & greet · Transfer to your hotel in Cairo" },
      { day: "Day 2", title: "Giza Pyramids & GEM", activities: "Giza Pyramids Complex · The Great Sphinx · Grand Egyptian Museum (GEM)" },
      { day: "Day 3", title: "Fly to Luxor & Embark", activities: "Morning flight to Luxor · Visit Karnak Temple · Embark Nile Cruise" },
      { day: "Day 4", title: "Luxor West Bank", activities: "Valley of the Kings · Temple of Queen Hatshepsut · Colossi of Memnon" },
      { day: "Day 5", title: "Edfu Temple", activities: "Sail to Edfu · Visit the Temple of Horus via traditional horse carriage" },
      { day: "Day 6", title: "Kom Ombo to Aswan", activities: "Visit Kom Ombo Temple (Sobek & Haroeris) · Sail into Aswan" },
      { day: "Day 7", title: "Aswan City Tour", activities: "Philae Temple (Temple of Isis) · Aswan High Dam · Unfinished Obelisk" },
      { day: "Day 8", title: "Abu Simbel Day Trip", activities: "Early morning departure to the spectacular Abu Simbel Temples of Ramses II" },
      { day: "Day 9", title: "Nubian Village & Fly Cairo", activities: "Optional morning Nubian Village experience · Afternoon flight to Cairo" },
      { day: "Day 10", title: "Departure", activities: "Transfer to Cairo International Airport for your flight home" }
    ],
    inclusions: [
      { text: "Private Egyptologist guide", included: true },
      { text: "All entrance fees to mentioned sites", included: true },
      { text: "Domestic Flights (Cairo-Luxor, Aswan-Cairo)", included: true },
      { text: "Nile Cruise (Full Board)", included: true },
      { text: "Abu Simbel Excursion", included: true },
      { text: "International flights", included: false },
      { text: "Entry Visa to Egypt", included: false }
    ],
    tiers: [
      {
        id: "tier-standard-10d",
        name: "Standard 5★",
        priceModifier: 0,
        hotels: [
          { icon: "Hotel", text: "Cairo: Steigenberger Pyramids (3N)" },
          { icon: "Ship", text: "Cruise: MS Radamis or similar (4N)" },
          { icon: "Hotel", text: "Aswan: Tolip Aswan (2N)" }
        ]
      },
      {
        id: "tier-luxury-10d",
        name: "Luxury 5★",
        priceModifier: 800,
        hotels: [
          { icon: "Hotel", text: "Cairo: Marriott Mena House (3N)" },
          { icon: "Ship", text: "Cruise: Sonesta St. George (4N)" },
          { icon: "Hotel", text: "Aswan: Movenpick Resort Aswan (2N)" }
        ]
      }
    ],
    addons: [
      { id: "addon-nubian", name: "Nubian Village Experience", price: 55, durationModifier: 0, icon: "Home" },
      { id: "addon-balloon", name: "Hot Air Balloon in Luxor", price: 100, durationModifier: 0, icon: "Plane" }
    ],
    depositPolicy: "25% deposit via Visa/MasterCard to confirm · 25% 60 days prior · 50% upon arrival.",
    cancelPolicy: "61+ days: 20% fee · 60–31 days: 35% fee · 30–15 days: 50% fee · 14–1 days: 100% fee"
  },
  {
    id: "pkg-day-giza-gem",
    category: "daytrip",
    title: "Giza Pyramids, Sphinx & GEM",
    baseDuration: "Full Day (8 Hours)",
    baseDays: 1,
    locations: "Cairo",
    groupSize: "Private & Fully-Guided",
    languages: "English, Spanish, French",
    tagline: "The most iconic experience in Egypt combined with the world's largest archaeological museum.",
    quickIncludes: [
      { icon: "UserCheck", text: "Private Guide" },
      { icon: "Ticket", text: "All Entrances" },
      { icon: "Car", text: "A/C Vehicle" },
      { icon: "Utensils", text: "Lunch Included" }
    ],
    basePrice: 150,
    image: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?q=80&w=2070&auto=format&fit=crop",
    ribbon: "Must Do",
    itinerary: [
      { day: "Morning", title: "Pyramids of Giza", activities: "Explore the Pyramids of Khufu, Khafre & Menkaure · The Great Sphinx & Valley Temple of Khafre" },
      { day: "Afternoon", title: "Grand Egyptian Museum (GEM)", activities: "Full guided tour of the GEM · Tutankhamun's golden treasures · Colossal statues of Ramses II" }
    ],
    inclusions: [
      { text: "Private Egyptologist guide", included: true },
      { text: "Entrance fees to Giza Plateau & GEM", included: true },
      { text: "Lunch at a local restaurant", included: true },
      { text: "Interior entry to the Great Pyramid", included: false },
      { text: "Camel ride at the plateau", included: false }
    ],
    tiers: [
      {
        id: "tier-standard-giza",
        name: "Standard",
        priceModifier: 0,
        hotels: []
      }
    ],
    addons: [
      { id: "addon-great-pyramid", name: "Interior Entry to Great Pyramid", price: 35, durationModifier: 0, icon: "Ticket" },
      { id: "addon-camel", name: "Camel Ride at Giza", price: 25, durationModifier: 0, icon: "Camera" }
    ],
    depositPolicy: "100% payment required to confirm day tours.",
    cancelPolicy: "Free cancellation up to 24 hours before departure."
  },
  {
    id: "pkg-day-alexandria",
    category: "daytrip",
    title: "Alexandria Full Day Trip",
    baseDuration: "Full Day (10-12 Hours)",
    baseDays: 1,
    locations: "Alexandria (from Cairo)",
    groupSize: "Private & Fully-Guided",
    languages: "English, Spanish, French",
    tagline: "Egypt's Mediterranean jewel — culture, history, and sea breeze all in one day.",
    quickIncludes: [
      { icon: "UserCheck", text: "Private Guide" },
      { icon: "Ticket", text: "All Entrances" },
      { icon: "Car", text: "A/C Vehicle" },
      { icon: "Utensils", text: "Seafood Lunch" }
    ],
    basePrice: 180,
    image: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?q=80&w=2070&auto=format&fit=crop",
    itinerary: [
      { day: "Morning", title: "Drive to Alexandria & Catacombs", activities: "Travel from Cairo · Visit the Catacombs of Kom El Shokafa · Pompey's Pillar" },
      { day: "Afternoon", title: "Citadel & Library", activities: "Citadel of Qaitbay on the Mediterranean · Bibliotheca Alexandrina · Seafood Lunch" }
    ],
    inclusions: [
      { text: "Private guide & vehicle", included: true },
      { text: "Entrance fees to mentioned sites", included: true },
      { text: "Lunch at a local seafood restaurant", included: true },
      { text: "Roman Theater & Montazah Palace", included: false }
    ],
    tiers: [
      {
        id: "tier-standard-alex",
        name: "Private Car",
        priceModifier: 0,
        hotels: []
      },
      {
        id: "tier-premium-alex",
        name: "Talgo Train (Premium)",
        priceModifier: 40,
        hotels: []
      }
    ],
    addons: [],
    depositPolicy: "100% payment required to confirm day tours.",
    cancelPolicy: "Free cancellation up to 24 hours before departure."
  },
  {
    id: "pkg-day-fayoum",
    category: "daytrip",
    title: "Fayoum Oasis Adventure",
    baseDuration: "Full Day (10 Hours)",
    baseDays: 1,
    locations: "El Fayoum (from Cairo)",
    groupSize: "Private & Fully-Guided",
    languages: "English",
    tagline: "Desert waterfalls, ancient whale fossils, and Bedouin hospitality — just 2 hours from Cairo.",
    quickIncludes: [
      { icon: "UserCheck", text: "Private Guide" },
      { icon: "Car", text: "4x4 Vehicle" },
      { icon: "Ticket", text: "All Entrances" },
      { icon: "Utensils", text: "Bedouin Lunch" }
    ],
    basePrice: 195,
    image: "https://images.unsplash.com/photo-1553514029-1318c9127859?q=80&w=2070&auto=format&fit=crop",
    itinerary: [
      { day: "Morning", title: "Lake Qarun & Waterfalls", activities: "Drive to Fayoum · Visit Lake Qarun · Wadi El Rayan Waterfalls" },
      { day: "Afternoon", title: "Whale Valley & Desert Safari", activities: "Wadi El Hitan (Valley of the Whales) · Desert safari & sandboarding · Tunis Village" }
    ],
    inclusions: [
      { text: "Private guide & 4x4 vehicle", included: true },
      { text: "Entrance fees to Wadi El Rayan & Wadi El Hitan", included: true },
      { text: "Traditional Bedouin lunch", included: true },
      { text: "Sandboarding & Camel ride", included: true }
    ],
    tiers: [
      {
        id: "tier-standard-fayoum",
        name: "Standard",
        priceModifier: 0,
        hotels: []
      }
    ],
    addons: [],
    depositPolicy: "100% payment required to confirm day tours.",
    cancelPolicy: "Free cancellation up to 24 hours before departure."
  },
  {
    id: "pkg-day-luxor-east-west",
    category: "daytrip",
    title: "Luxor East & West Bank",
    baseDuration: "Full Day (8-9 Hours)",
    baseDays: 1,
    locations: "Luxor",
    groupSize: "Private & Fully-Guided",
    languages: "English, Spanish, French",
    tagline: "The ultimate Luxor experience combining the Valley of the Kings with the monumental Karnak Temple.",
    quickIncludes: [
      { icon: "UserCheck", text: "Private Guide" },
      { icon: "Ticket", text: "All Entrances" },
      { icon: "Car", text: "A/C Vehicle" },
      { icon: "Utensils", text: "Lunch Included" }
    ],
    basePrice: 140,
    image: "https://images.unsplash.com/photo-1600521605604-b347461eb264?q=80&w=2070&auto=format&fit=crop",
    itinerary: [
      { day: "Morning", title: "West Bank", activities: "Valley of the Kings (3 tombs) · Temple of Queen Hatshepsut · Colossi of Memnon" },
      { day: "Afternoon", title: "East Bank", activities: "Karnak Temple Complex · Luxor Temple" }
    ],
    inclusions: [
      { text: "Private Egyptologist guide", included: true },
      { text: "Entrance fees to mentioned sites", included: true },
      { text: "Lunch at a local restaurant", included: true },
      { text: "Tutankhamun Tomb entry", included: false }
    ],
    tiers: [
      {
        id: "tier-standard-luxor",
        name: "Standard",
        priceModifier: 0,
        hotels: []
      }
    ],
    addons: [
      { id: "addon-balloon-luxor", name: "Sunrise Hot Air Balloon", price: 100, durationModifier: 0, icon: "Plane" },
      { id: "addon-tut", name: "Tutankhamun Tomb Ticket", price: 25, durationModifier: 0, icon: "Ticket" },
      { id: "addon-seti-i", name: "Tomb of Seti I Ticket", price: 65, durationModifier: 0, icon: "Ticket" },
      { id: "addon-ramses-vi", name: "Tomb of Ramses VI Ticket", price: 15, durationModifier: 0, icon: "Ticket" }
    ],
    depositPolicy: "100% payment required to confirm day tours.",
    cancelPolicy: "Free cancellation up to 24 hours before departure."
  },
  {
    id: "pkg-day-dendera-abydos",
    category: "daytrip",
    title: "Dendera & Abydos Temples",
    baseDuration: "Full Day (10 Hours)",
    baseDays: 1,
    locations: "Qena & Sohag (from Luxor)",
    groupSize: "Private & Fully-Guided",
    languages: "English, Spanish, French",
    tagline: "Two of Egypt's most atmospheric and undervisited temples — a full day of discovery.",
    quickIncludes: [
      { icon: "UserCheck", text: "Private Guide" },
      { icon: "Ticket", text: "All Entrances" },
      { icon: "Car", text: "A/C Vehicle" },
      { icon: "Utensils", text: "Lunch Included" }
    ],
    basePrice: 160,
    image: "https://images.unsplash.com/photo-1580834341580-8c17a3a630cb?q=80&w=2070&auto=format&fit=crop",
    itinerary: [
      { day: "Morning", title: "Abydos Temple", activities: "Drive from Luxor · Visit the Temple of Seti I in Abydos, the most complete painted temple in Egypt" },
      { day: "Afternoon", title: "Dendera Temple", activities: "Visit the Temple of Hathor in Dendera, known for its extraordinary colors and astronomical ceiling" }
    ],
    inclusions: [
      { text: "Private guide & vehicle", included: true },
      { text: "Entrance fees to Dendera & Abydos", included: true },
      { text: "Lunch in Abydos", included: true }
    ],
    tiers: [
      {
        id: "tier-standard-abydos",
        name: "Standard",
        priceModifier: 0,
        hotels: []
      }
    ],
    addons: [],
    depositPolicy: "100% payment required to confirm day tours.",
    cancelPolicy: "Free cancellation up to 24 hours before departure."
  },
  {
    id: "pkg-day-abu-simbel",
    category: "daytrip",
    title: "Abu Simbel Temples Day Trip",
    baseDuration: "Full Day (8-9 Hours)",
    baseDays: 1,
    locations: "Abu Simbel (from Aswan)",
    groupSize: "Private & Fully-Guided",
    languages: "English, Spanish, French",
    tagline: "Two of the most spectacular ancient temples on earth — built by Ramses the Great.",
    quickIncludes: [
      { icon: "UserCheck", text: "Private Guide" },
      { icon: "Ticket", text: "All Entrances" },
      { icon: "Car", text: "A/C Vehicle" },
      { icon: "Utensils", text: "Lunch Included" }
    ],
    basePrice: 175,
    image: "https://images.unsplash.com/photo-1655207882298-eb113de36e53?q=80&w=2070&auto=format&fit=crop",
    itinerary: [
      { day: "Early Morning", title: "Drive to Abu Simbel", activities: "Early morning departure (4:30–5:00 AM) to beat the heat and crowds · 4-hour drive through the desert" },
      { day: "Morning", title: "Explore the Temples", activities: "Temple of Ramses II · Temple of Nefertari · Lunch in Abu Simbel town · Return drive to Aswan" }
    ],
    inclusions: [
      { text: "Private guide & vehicle", included: true },
      { text: "Entrance fees to Abu Simbel Temples", included: true },
      { text: "Lunch in Abu Simbel", included: true },
      { text: "Optional flight from Aswan", included: false }
    ],
    tiers: [
      {
        id: "tier-standard-abusimbel",
        name: "By Road",
        priceModifier: 0,
        hotels: []
      },
      {
        id: "tier-premium-abusimbel",
        name: "By Air (Flight)",
        priceModifier: 250,
        hotels: []
      }
    ],
    addons: [],
    depositPolicy: "100% payment required to confirm day tours.",
    cancelPolicy: "Free cancellation up to 24 hours before departure."
  },
  {
    id: "pkg-day-luxor-hurghada",
    category: "daytrip",
    title: "Luxor East & West Bank (from Hurghada)",
    baseDuration: "Full Day (14-16 Hours)",
    baseDays: 1,
    locations: "Luxor (from Hurghada)",
    groupSize: "Private & Fully-Guided",
    languages: "English, Spanish, French",
    tagline: "A full-day excursion from the Red Sea to the world's greatest open-air museum.",
    quickIncludes: [
      { icon: "UserCheck", text: "Private Guide" },
      { icon: "Ticket", text: "All Entrances" },
      { icon: "Car", text: "Private A/C Transfer" },
      { icon: "Utensils", text: "Lunch Included" }
    ],
    basePrice: 165,
    image: "https://images.unsplash.com/photo-1600521605604-b347461eb264?q=80&w=2070&auto=format&fit=crop",
    itinerary: [
      { day: "Early Morning", title: "Drive to Luxor", activities: "Early morning pickup from your Hurghada hotel · Scenic drive through the Eastern Desert" },
      { day: "Morning", title: "West Bank", activities: "Valley of the Kings (3 tombs) · Temple of Queen Hatshepsut · Colossi of Memnon" },
      { day: "Afternoon", title: "East Bank & Return", activities: "Lunch at a local restaurant · Karnak Temple Complex · Drive back to Hurghada" }
    ],
    inclusions: [
      { text: "Private Egyptologist guide in Luxor", included: true },
      { text: "Private A/C vehicle from/to Hurghada", included: true },
      { text: "Entrance fees to mentioned sites", included: true },
      { text: "Lunch at a local restaurant", included: true },
      { text: "Tutankhamun Tomb entry", included: false }
    ],
    tiers: [
      {
        id: "tier-standard-luxor-hrg",
        name: "Private Car/Minivan",
        priceModifier: 0,
        hotels: []
      }
    ],
    addons: [
      { id: "addon-balloon-luxor-hrg", name: "Sunrise Hot Air Balloon (Requires Overnight)", price: 100, durationModifier: 1, icon: "Plane" },
      { id: "addon-tut-hrg", name: "Tutankhamun Tomb Ticket", price: 25, durationModifier: 0, icon: "Ticket" },
      { id: "addon-seti-i-hrg", name: "Tomb of Seti I Ticket", price: 65, durationModifier: 0, icon: "Ticket" },
      { id: "addon-ramses-vi-hrg", name: "Tomb of Ramses VI Ticket", price: 15, durationModifier: 0, icon: "Ticket" }
    ],
    depositPolicy: "100% payment required to confirm day tours.",
    cancelPolicy: "Free cancellation up to 24 hours before departure."
  },
  {
    id: "pkg-day-dendera-abydos-hurghada",
    category: "daytrip",
    title: "Dendera & Abydos Temples (from Hurghada)",
    baseDuration: "Full Day (12-14 Hours)",
    baseDays: 1,
    locations: "Qena & Sohag (from Hurghada)",
    groupSize: "Private & Fully-Guided",
    languages: "English, Spanish, French",
    tagline: "Discover two of Egypt's most beautifully preserved and colorful temples on a day trip from the Red Sea.",
    quickIncludes: [
      { icon: "UserCheck", text: "Private Guide" },
      { icon: "Ticket", text: "All Entrances" },
      { icon: "Car", text: "Private A/C Transfer" },
      { icon: "Utensils", text: "Lunch Included" }
    ],
    basePrice: 185,
    image: "https://images.unsplash.com/photo-1580834341580-8c17a3a630cb?q=80&w=2070&auto=format&fit=crop",
    itinerary: [
      { day: "Early Morning", title: "Drive to Abydos", activities: "Early morning pickup from your Hurghada hotel · Drive to Abydos" },
      { day: "Morning", title: "Abydos Temple", activities: "Visit the Temple of Seti I in Abydos, famous for its vibrant colors and the Abydos King List" },
      { day: "Afternoon", title: "Dendera Temple & Return", activities: "Lunch · Visit the Temple of Hathor in Dendera with its astronomical ceiling · Drive back to Hurghada" }
    ],
    inclusions: [
      { text: "Private guide & vehicle from/to Hurghada", included: true },
      { text: "Entrance fees to Dendera & Abydos", included: true },
      { text: "Lunch at a local restaurant", included: true }
    ],
    tiers: [
      {
        id: "tier-standard-abydos-hrg",
        name: "Private Car/Minivan",
        priceModifier: 0,
        hotels: []
      }
    ],
    addons: [],
    depositPolicy: "100% payment required to confirm day tours.",
    cancelPolicy: "Free cancellation up to 24 hours before departure."
  },
  {
    id: "pkg-day-cairo-hurghada",
    category: "daytrip",
    title: "Giza Pyramids, Sphinx & GEM (from Hurghada)",
    baseDuration: "Full Day (14-18 Hours)",
    baseDays: 1,
    locations: "Cairo (from Hurghada)",
    groupSize: "Private & Fully-Guided",
    languages: "English, Spanish, French",
    tagline: "Experience the iconic Pyramids and the new Grand Egyptian Museum on a day trip from your Hurghada resort.",
    quickIncludes: [
      { icon: "UserCheck", text: "Private Guide" },
      { icon: "Ticket", text: "All Entrances" },
      { icon: "Plane", text: "Flight or Road Transfer" },
      { icon: "Utensils", text: "Lunch Included" }
    ],
    basePrice: 220,
    image: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?q=80&w=2070&auto=format&fit=crop",
    ribbon: "Popular",
    itinerary: [
      { day: "Early Morning", title: "Transfer to Cairo", activities: "Early pickup from Hurghada · Transfer to Cairo by private vehicle or domestic flight" },
      { day: "Morning", title: "Pyramids of Giza", activities: "Explore the Pyramids of Khufu, Khafre & Menkaure · The Great Sphinx & Valley Temple" },
      { day: "Afternoon", title: "Grand Egyptian Museum & Return", activities: "Lunch · Guided tour of the GEM · Transfer back to Hurghada" }
    ],
    inclusions: [
      { text: "Private Egyptologist guide in Cairo", included: true },
      { text: "Round-trip transfer from Hurghada", included: true },
      { text: "Entrance fees to Giza Plateau & GEM", included: true },
      { text: "Lunch at a local restaurant", included: true },
      { text: "Interior entry to the Great Pyramid", included: false }
    ],
    tiers: [
      {
        id: "tier-road-cairo-hrg",
        name: "By Road (Private Car)",
        priceModifier: 0,
        hotels: []
      },
      {
        id: "tier-flight-cairo-hrg",
        name: "By Air (Flight)",
        priceModifier: 180,
        hotels: []
      }
    ],
    addons: [
      { id: "addon-great-pyramid-hrg", name: "Interior Entry to Great Pyramid", price: 35, durationModifier: 0, icon: "Ticket" },
      { id: "addon-camel-hrg", name: "Camel Ride at Giza", price: 25, durationModifier: 0, icon: "Camera" }
    ],
    depositPolicy: "100% payment required to confirm day tours.",
    cancelPolicy: "Free cancellation up to 24 hours before departure (Flights are non-refundable)."
  }
];
