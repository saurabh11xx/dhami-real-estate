/**
 * Dhami Real Estate & Construction
 * Property Inventory Data
 *
 * NOTE: These listings are curated as structured DEMONSTRATION CONTENT for preview
 * and design verification. They are clearly labelled in the UI with a "Demonstration Listing"
 * badge so visitors and buyers know actual live availability will be confirmed directly
 * by Dhami Real Estate & Construction consultants.
 */

export const PROPERTY_CATEGORIES = [
  { id: 'apartment', label: 'Apartments & Flats', countKey: 'apartment' },
  { id: 'builder-floor', label: 'Builder Floors', countKey: 'builder-floor' },
  { id: 'independent-house', label: 'Independent Houses / Villas', countKey: 'independent-house' },
  { id: 'plot', label: 'Residential Plots & Land', countKey: 'plot' },
  { id: 'commercial', label: 'Commercial & Office Spaces', countKey: 'commercial' },
];

export const PROPERTIES = [
  {
    id: "DHM-101",
    slug: "3bhk-luxury-apartment-sector-150-noida",
    title: "3 BHK High-Rise Apartment in Green Sector 150",
    tagline: "Park facing, naturally lit corner apartment with dedicated clubhouse access",
    description: "A spacious 3-bedroom residence situated within Sector 150 Noida, known for low-density green living and seamless connectivity to the Noida-Greater Noida Expressway. Features expansive balcony views, modular kitchen woodwork, master suite with walk-in wardrobe area, and covered basement car parking.",
    purpose: "sale",
    category: "apartment",
    categoryLabel: "Apartment / Flat",
    locality: "Sector 150",
    city: "Noida",
    price: 18500000, // INR 1.85 Cr
    priceDisplay: "₹1.85 Cr",
    pricePerSqFt: "₹9,736 / sq.ft",
    areaSqFt: 1900,
    areaDisplay: "1,900 sq.ft (Super Built-up)",
    carpetAreaSqFt: 1420,
    bedrooms: 3,
    bathrooms: 3,
    balconies: 3,
    furnishing: "Semi-Furnished",
    floor: "14th of 26 Floors",
    facing: "North-East (Park Facing)",
    parking: "1 Reserved Covered Car Parking",
    possessionStatus: "Ready to Move",
    ageOfProperty: "2 Years",
    isFeatured: true,
    isDemo: true,
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: [
      "24/7 Gated Security & CCTV",
      "Power Backup (100%)",
      "Clubhouse & Swimming Pool",
      "Jogging Track & Green Parks",
      "EV Charging Infrastructure",
      "Children's Play Zone",
      "High-speed Passenger & Service Elevators",
      "Piped Gas Pipeline"
    ],
    highlights: [
      "Direct signal-free connectivity to Noida-Greater Noida Expressway",
      "Just 25 mins from upcoming Jewar International Airport corridor",
      "Low density sector with over 70% planned green canopy"
    ]
  },
  {
    id: "DHM-102",
    slug: "4bhk-independent-builder-floor-sector-50-noida",
    title: "4 BHK Premium Builder Floor in Sector 50",
    tagline: "Ultra-private second floor living with private elevator in established central sector",
    description: "An exclusive modern builder floor located in one of Central Noida's most established residential sectors. Boasts expansive living and dining spaces, Italian marble flooring in formal areas, large European-style kitchen, servant quarters, and proximity to leading Noida schools and metro connectivity.",
    purpose: "sale",
    category: "builder-floor",
    categoryLabel: "Builder Floor",
    locality: "Sector 50",
    city: "Noida",
    price: 34000000, // INR 3.40 Cr
    priceDisplay: "₹3.40 Cr",
    pricePerSqFt: "₹12,592 / sq.ft",
    areaSqFt: 2700,
    areaDisplay: "2,700 sq.ft (Plot Area 300 sq.mtr)",
    carpetAreaSqFt: 2200,
    bedrooms: 4,
    bathrooms: 4,
    balconies: 2,
    furnishing: "Semi-Furnished",
    floor: "2nd Floor (G+3 Building)",
    facing: "East Facing (Vastu Compliant)",
    parking: "2 Dedicated Stilt Car Parking slots",
    possessionStatus: "Ready to Move",
    ageOfProperty: "Brand New (0-1 Year)",
    isFeatured: true,
    isDemo: true,
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: [
      "Private High-Speed Stilt Elevator",
      "Independent Water Storage & Pressure Pumps",
      "Separate Servant Quarter with Washroom",
      "Stilt Covered Automated Gate Parking",
      "Vastu-Aligned Floor Plan Layout",
      "Wide Tree-Lined Sector Road"
    ],
    highlights: [
      "Walking distance to Sector 50 Aqua Line Metro Station",
      "Central Noida location close to prominent markets & hospitals",
      "Freehold plot development with clear documentation"
    ]
  },
  {
    id: "DHM-103",
    slug: "2bhk-family-apartment-sector-78-noida-rent",
    title: "2 BHK Well-Ventilated Apartment in Sector 78",
    tagline: "Modern gated community flat available for immediate family tenancy",
    description: "Conveniently situated 2-bedroom home in a vibrant Sector 78 residential complex. Ideal for families and professionals seeking secure gated living, immediate metro accessibility, modular kitchen fittings, wooden wardrobes, and active community amenities.",
    purpose: "rent",
    category: "apartment",
    categoryLabel: "Rental Apartment",
    locality: "Sector 78",
    city: "Noida",
    price: 32000, // INR 32k / month
    priceDisplay: "₹32,000 / month",
    pricePerSqFt: "Security: 2 Months",
    areaSqFt: 1150,
    areaDisplay: "1,150 sq.ft (Super Built-up)",
    carpetAreaSqFt: 880,
    bedrooms: 2,
    bathrooms: 2,
    balconies: 2,
    furnishing: "Semi-Furnished (Wardrobes + Modular Kitchen)",
    floor: "8th of 18 Floors",
    facing: "North Facing",
    parking: "1 Open Allotted Car Parking",
    possessionStatus: "Available Immediately",
    ageOfProperty: "5-7 Years",
    isFeatured: true,
    isDemo: true,
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: [
      "Gated Security with Visitor App Management",
      "100% DG Power Backup",
      "Resident Grocery Store & ATM inside campus",
      "Dedicated Walking & Jogging Trail",
      "Community Hall & Sports Courts"
    ],
    highlights: [
      "5 minutes to Sector 76 Metro Station",
      "Established markets, daycare, and schools in 1 km radius",
      "Quiet inner-tower location away from main road dust"
    ]
  },
  {
    id: "DHM-104",
    slug: "commercial-office-space-sector-62-noida",
    title: "Ready-to-Occupy Commercial Office in Sector 62",
    tagline: "Corporate IT / Professional workspace with direct metro vicinity",
    description: "Premium furnished commercial office space in the core IT and Institutional hub of Sector 62, Noida. Fitted with manager cabins, 24 workstations, conference room with audio-visual cabling, reception desk, pantry, and high-capacity central air conditioning.",
    purpose: "rent",
    category: "commercial",
    categoryLabel: "Commercial / Office",
    locality: "Sector 62",
    city: "Noida",
    price: 95000, // INR 95k / month
    priceDisplay: "₹95,000 / month",
    pricePerSqFt: "₹59 / sq.ft",
    areaSqFt: 1600,
    areaDisplay: "1,600 sq.ft (Lockable Area)",
    carpetAreaSqFt: 1250,
    bedrooms: null,
    bathrooms: 2,
    balconies: 0,
    furnishing: "Fully Furnished (Turnkey Office)",
    floor: "4th Floor (Corporate Glass Tower)",
    facing: "South-East (Ample Natural Daylight)",
    parking: "2 Reserved Basement Spots + Visitor Parking",
    possessionStatus: "Ready for Handover",
    ageOfProperty: "4 Years",
    isFeatured: false,
    isDemo: true,
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: [
      "Centrally Air-Conditioned (Chilled Water HVAC)",
      "Tier-1 Power Backup with Redundancy",
      "Turnstile Access Control & Fire Suppression System",
      "Cafeteria & Food Court in Complex",
      "High Speed Fiber Optic Backbone Support"
    ],
    highlights: [
      "Just 600m from Electronic City / Sector 62 Metro Station",
      "Immediate access to NH-24 / Delhi-Meerut Expressway",
      "Prominent corporate presence in Grade-A IT Park"
    ]
  },
  {
    id: "DHM-105",
    slug: "residential-plot-sector-techzone-greater-noida",
    title: "Corner Residential Plot in Greater Noida West",
    tagline: "Prime two-side open freehold plot suited for bespoke villa or residence",
    description: "A rectangular residential plot measuring 200 sq. meters positioned on a 12-meter wide internal sector road with 9-meter green belt buffer. Clear authority registry status, immediate building demarcation, underground utility conduits, and rapidly appreciating neighborhood.",
    purpose: "sale",
    category: "plot",
    categoryLabel: "Residential Plot",
    locality: "Greater Noida West",
    city: "Greater Noida",
    price: 14500000, // INR 1.45 Cr
    priceDisplay: "₹1.45 Cr",
    pricePerSqFt: "₹6,066 / sq.ft",
    areaSqFt: 2390,
    areaDisplay: "200 sq.mtr (~2,390 sq.ft)",
    carpetAreaSqFt: null,
    bedrooms: null,
    bathrooms: null,
    balconies: null,
    furnishing: "Unconstructed Plot",
    floor: "Ground Level / Demarcated",
    facing: "North-West Corner",
    parking: "Ample Internal Road Frontage",
    possessionStatus: "Immediate Registry & Mutation",
    ageOfProperty: "Freehold Allotment",
    isFeatured: true,
    isDemo: true,
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: [
      "Underground Electric & Water Connection Points",
      "Blacktop Metal Road Frontage",
      "Sewerage & Storm Drainage Connected",
      "Street Lighting Installed",
      "Clear Title & Registry Assistance Available"
    ],
    highlights: [
      "Corner plot configuration with dual road accessibility",
      "Surrounded by ready-to-move inhabited villa sectors",
      "Seamless road link to FNG corridor and Greater Noida West"
    ]
  },
  {
    id: "DHM-106",
    slug: "3bhk-family-home-sector-137-expressway-noida",
    title: "3 BHK Premium Residence along Noida Expressway",
    tagline: "Sunny higher-floor home with quick access to Sector 137 Metro & hospitals",
    description: "An impeccably maintained 3-bedroom, 2-bathroom flat located in Sector 137 along the expressway belt. Designed with optimal cross ventilation, utility balcony adjacent to kitchen, high ceiling living hall, and peaceful landscaped garden views from bedroom balconies.",
    purpose: "sale",
    category: "apartment",
    categoryLabel: "Apartment / Flat",
    locality: "Sector 137",
    city: "Noida",
    price: 13500000, // INR 1.35 Cr
    priceDisplay: "₹1.35 Cr",
    pricePerSqFt: "₹9,310 / sq.ft",
    areaSqFt: 1450,
    areaDisplay: "1,450 sq.ft (Super Built-up)",
    carpetAreaSqFt: 1080,
    bedrooms: 3,
    bathrooms: 2,
    balconies: 3,
    furnishing: "Semi-Furnished",
    floor: "11th of 22 Floors",
    facing: "East Facing",
    parking: "1 Dedicated Basement Parking",
    possessionStatus: "Ready to Move",
    ageOfProperty: "3-4 Years",
    isFeatured: false,
    isDemo: true,
    images: [
      "https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1560448204-61dc36dc98c8?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: [
      "Direct Metro Station Pedestrian Underpass Nearby",
      "Full Clubhouse, Gymnasium & Badminton Court",
      "Piped Gas Connection",
      "Intercom Facility & On-Duty Society Staff",
      "Multi-tier Security System"
    ],
    highlights: [
      "Just 3 mins walk from Sector 137 Aqua Line Metro",
      "Surrounded by Felix & Jaypee Multi-specialty Hospitals",
      "Quick 10-minute commute to Sector 125, 126, 135 commercial office belts"
    ]
  }
];

export const PRICE_RANGES = [
  { label: 'All Budgets', value: 'all' },
  { label: 'Under ₹50 Lakh', value: 'under-50l' },
  { label: '₹50 Lakh – ₹1 Crore', value: '50l-1cr' },
  { label: '₹1 Crore – ₹2 Crore', value: '1cr-2cr' },
  { label: '₹2 Crore & Above', value: 'above-2cr' },
];

export const RENT_RANGES = [
  { label: 'All Rental Budgets', value: 'all' },
  { label: 'Under ₹25,000 / mo', value: 'under-25k' },
  { label: '₹25,000 – ₹50,000 / mo', value: '25k-50k' },
  { label: '₹50,000 – ₹1 Lakh / mo', value: '50k-1l' },
  { label: 'Above ₹1 Lakh / mo', value: 'above-1l' },
];
