export const COMPANY = {
  name: "Glisten International",
  tagline: "Pure Castor Oil. Global Standards.",
  email: "Info@glisten-international.com",
  salesEmail: "Info@glisten-international.com",
  phone: "+91 90540 99944",
  phoneHref: "+919054099944",
  whatsapp: "+91 90540 99944",
  whatsappHref: "919054099944",
  instagramHandle: "@glisten.international",
  instagramUrl: "https://www.instagram.com/glisten.international?fqnt=bDY0aDg4ZmhqYWpr",
  hqAddress: "Plot No. 42, GIDC Industrial Estate, Palanpur – 385001, Gujarat, India",
  officeAddress: "Suite 604, Amber Business Plaza, Ashram Road, Ahmedabad – 380009, Gujarat, India",
  ports: ["Mundra Port (INMUN)", "Kandla / Deendayal Port (INIXY)"],
  stats: [
    { value: "35+", label: "Export Countries" },
    { value: "24,000 MT", label: "Annual Capacity" },
    { value: "88%+", label: "Avg. Ricinoleic Acid" },
    { value: "99.2%", label: "On-Time Dispatch" },
  ],
};

export const INDUSTRIES = [
  {
    id: "cosmetics",
    title: "Cosmetics & Personal Care",
    summary:
      "Luminous emollient stability, pigment wetting, and rich viscosity for clean beauty formulations.",
    recommendedGrades: ["Cold Pressed Virgin Castor Oil", "Pale Pressed Grade (PPG)", "Hydrogenated Castor Oil (HCO)"],
    applications: ["Lipsticks, glosses & balms", "Hair growth & scalp serums", "Eyelash & brow enhancers", "Creams, lotions & bar soaps"],
    image: "/images/cosmetic-application.jpg",
  },
  {
    id: "pharmaceuticals",
    title: "Pharmaceuticals & Healthcare",
    summary:
      "High-purity pharmacopoeia grades backed by full batch traceability, COA, and stability protocols.",
    recommendedGrades: ["Refined BP / USP / EP Grade", "Pale Pressed Grade (PPG)"],
    applications: ["Oral & topical excipients", "Soft gelatin capsule vehicles", "Ophthalmic lubricants", "Dermatological ointments"],
    image: "/images/lab-quality.jpg",
  },
  {
    id: "lubricants",
    title: "Lubricants & Industrial Greases",
    summary:
      "Naturally polar fatty-acid esters providing superior metal adhesion, lubricity, and biodegradability.",
    recommendedGrades: ["12-Hydroxy Stearic Acid (12-HSA)", "Hydrogenated Castor Oil (HCO)", "First Special Grade (FSG)"],
    applications: ["Lithium & calcium complex greases", "High-temp automotive oils", "Metalworking & cutting fluids", "Bio-based hydraulic oils"],
    image: "/images/export-packaging.jpg",
  },
  {
    id: "coatings",
    title: "Paints, Coatings & Polymers",
    summary:
      "Reactive hydroxyl groups enable durable polyurethanes, alkyd resins, and low-VOC industrial finishes.",
    recommendedGrades: ["First Special Grade (FSG)", "Pale Pressed Grade (PPG)", "Ricinoleic Acid"],
    applications: ["Alkyd & epoxy ester resins", "Polyurethane foams & sealants", "Printing inks & varnishes", "Plasticizers & adhesives"],
    image: "/images/hero-castor-oil.jpg",
  },
  {
    id: "agriculture",
    title: "Agriculture & Soil Health",
    summary:
      "Slow-release organic nitrogen and natural nematicidal properties supporting regenerative farming.",
    recommendedGrades: ["De-Oiled Castor Meal (Organic Fertilizer)"],
    applications: ["Organic row-crop nutrition", "Tea, coffee & spice estates", "Vineyards & citrus groves", "Potting blends & turf care"],
    image: "/images/sustainability-farm.jpg",
  },
];

export const CERTIFICATIONS = [
  { code: "ISO 9001:2015", title: "Quality Management System", desc: "End-to-end process governance from raw seed grading to vessel dispatch." },
  { code: "ISO 14001:2015", title: "Environmental Management", desc: "Closed-loop solvent recovery, water recycling, and zero-waste castor meal utilization." },
  { code: "GMP Certified", title: "Good Manufacturing Practice", desc: "Dedicated stainless-steel refining lines for cosmetic and pharmacopoeia grades." },
  { code: "REACH Compliant", title: "EU Chemical Registration", desc: "Full compliance supporting seamless bulk importation into European Union markets." },
  { code: "Kosher & Halal", title: "Dietary & Purity Assurance", desc: "Certified 100% plant-derived processing free from animal or synthetic cross-contact." },
  { code: "USDA / NPOP", title: "Organic Traceability", desc: "Certified organic lots sourced directly from audited smallholder farms in Gujarat." },
];

export const PACKAGING_OPTIONS = [
  {
    name: "200 kg Steel Drums",
    type: "Rigid Industrial Drum",
    capacity20: "80 Drums (16 MT net)",
    capacity40: "120 Drums (24 MT net)",
    bestFor: "FSG, PPG, BP/USP/EP, Ricinoleic Acid",
    features: ["New epoxy/lacquer lined options", "Palletized (4 drums/pallet) or floor-loaded", "Tamper-evident cap seals"],
  },
  {
    name: "200 kg HDPE Drums",
    type: "Corrosion-Free Polymer Drum",
    capacity20: "80 Drums (16 MT net)",
    capacity40: "120 Drums (24 MT net)",
    bestFor: "Cold Pressed, Pharma & Cosmetic Grades",
    features: ["Zero rust contamination risk", "Food & cosmetic-grade resin", "Ideal for coastal humid transit"],
  },
  {
    name: "950 kg IBC Totes",
    type: "Intermediate Bulk Container",
    capacity20: "18–20 Totes (17.1–19 MT net)",
    capacity40: "24 Totes (22.8 MT net)",
    bestFor: "Mid-volume manufacturing lines",
    features: ["Integrated pallet & galvanized cage", "2\" bottom discharge butterfly valve", "Stackable warehouse efficiency"],
  },
  {
    name: "22 MT Flexitanks",
    type: "Single-Use Bulk Container Liner",
    capacity20: "21–22 MT net (1 x 20' GP)",
    capacity40: "N/A (20' Container standard)",
    bestFor: "High-volume FSG & PPG importers",
    features: ["Lowest freight cost per metric ton", "Multi-layer food-grade PE/EVOH", "Heating pad optional for cold climates"],
  },
  {
    name: "ISO Tank Containers",
    type: "Heated Bulk Tank",
    capacity20: "20–24 MT net",
    capacity40: "Intermodal global transit",
    bestFor: "Nitrogen-purged BP/USP & chemical contracts",
    features: ["316L stainless-steel vessel", "Steam coil heating for rapid discharge", "Full intermodal sea-rail-road flexibility"],
  },
  {
    name: "25 kg / 500 kg Bags",
    type: "Solid & Derivative Packaging",
    capacity20: "14–16 MT (Palletized)",
    capacity40: "24–26 MT (Floor/Jumbo)",
    bestFor: "HCO Flakes, 12-HSA & Castor Meal",
    features: ["Moisture-barrier inner liners", "Shrink-wrapped heat-treated pallets", "Custom stencil & barcoded batch labels"],
  },
];

export const EXPORT_REGIONS = [
  {
    id: "europe",
    region: "Europe",
    share: "34%",
    keyPorts: "Rotterdam, Hamburg, Antwerp, Genoa, Marseille",
    transitDays: "22 – 28 days",
    countries: ["Germany", "Netherlands", "France", "Italy", "Spain", "United Kingdom", "Belgium", "Poland"],
    cx: 515,
    cy: 145,
  },
  {
    id: "americas",
    region: "North & South America",
    share: "24%",
    keyPorts: "Houston, Newark, Savannah, Santos, Manzanillo",
    transitDays: "28 – 36 days",
    countries: ["United States", "Canada", "Mexico", "Brazil", "Colombia", "Argentina"],
    cx: 225,
    cy: 185,
  },
  {
    id: "asia",
    region: "East & Southeast Asia",
    share: "22%",
    keyPorts: "Shanghai, Qingdao, Busan, Yokohama, Singapore, Port Klang",
    transitDays: "14 – 22 days",
    countries: ["China", "Japan", "South Korea", "Singapore", "Vietnam", "Thailand", "Indonesia", "Malaysia"],
    cx: 745,
    cy: 195,
  },
  {
    id: "middle-east",
    region: "Middle East & Africa",
    share: "14%",
    keyPorts: "Jebel Ali, Dammam, Sohar, Durban, Mombasa, Alexandria",
    transitDays: "6 – 18 days",
    countries: ["UAE", "Saudi Arabia", "Oman", "Egypt", "South Africa", "Kenya", "Turkey"],
    cx: 575,
    cy: 225,
  },
  {
    id: "oceania",
    region: "Oceania",
    share: "6%",
    keyPorts: "Melbourne, Sydney, Auckland",
    transitDays: "22 – 30 days",
    countries: ["Australia", "New Zealand"],
    cx: 815,
    cy: 305,
  },
];

export const TRADE_SHOWS = [
  { name: "in-cosmetics Global", location: "Amsterdam, Netherlands", date: "April 2027", booth: "Hall 4 — Stand K22" },
  { name: "CPhI Worldwide", location: "Milan, Italy", date: "October 2027", booth: "Bio-Excipients Pavilion" },
  { name: "Globoil & Castor Conference", location: "Ahmedabad, India", date: "February 2027", booth: "Sponsor Lounge B4" },
  { name: "American Coatings Show", location: "Indianapolis, USA", date: "May 2027", booth: "Booth 1418" },
];
