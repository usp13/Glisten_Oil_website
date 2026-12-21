export interface ProductSpec {
  parameter: string;
  specification: string;
  testMethod: string;
}

export interface Product {
  slug: string;
  name: string;
  shortName: string;
  category: "Commercial" | "F.S.G" | "Pale Press";
  casNumber: string;
  hsCode: string;
  origin: string;
  grade: string;
  tagline: string;
  description: string;
  image: string;
  appearance: string;
  ricinoleicContent: string;
  moistureMax: string;
  acidValueMax: string;
  viscosity: string;
  shelfLife: string;
  moq: string;
  packagingOptions: string[];
  applications: string[];
  certifications: string[];
  specs: ProductSpec[];
  featured?: boolean;
}

export const PRODUCT_CATEGORIES = [
  "All",
  "Commercial",
  "F.S.G",
  "Pale Press",
] as const;

export const PRODUCTS: Product[] = [
  {
    slug: "commercial-castor-oil",
    name: "Castor Oil Commercial",
    shortName: "Castor Oil Commercial",
    category: "Commercial",
    casNumber: "8001-79-4",
    hsCode: "1515.30",
    origin: "Gandhinagar, Gujarat, India",
    grade: "Commercial / Industrial Grade",
    tagline: "Reliable industrial-grade castor oil for bulk manufacturing, lubricants, and coatings.",
    description:
      "Expeller-pressed commercial grade castor oil suited for large-scale industrial manufacturing including surface coatings, alkyd resins, lubricants, greases, and polymers. Available in drums, IBC totes, and bulk flexitanks.",
    image: "/agri/product-oil.jpg",
    appearance: "Clear yellow viscous liquid",
    ricinoleicContent: "85% – 90%",
    moistureMax: "0.25%",
    acidValueMax: "4.0 mg KOH/g",
    viscosity: "6.5 – 8.0 Stokes @ 25°C",
    shelfLife: "24 months (sealed, cool & dry)",
    moq: "1 x 20' FCL (16 – 22 MT)",
    packagingOptions: ["200 kg Steel Drums", "200 kg HDPE Drums", "950 kg IBC Totes", "22 MT Flexitank", "20–24 MT ISO Tank"],
    applications: ["Industrial lubricants & greases", "Surface coatings & alkyd resins", "Polyurethanes & adhesives", "Rubber & polymer processing", "Chemical feedstock refining"],
    certifications: ["ISO 9001:2015", "REACH Compliant"],
    featured: true,
    specs: [
      { parameter: "Appearance", specification: "Clear yellow viscous liquid", testMethod: "Visual" },
      { parameter: "Acid Value", specification: "4.0 mg KOH/g max", testMethod: "AOCS Cd 3d-63" },
      { parameter: "Moisture & Volatile Matter", specification: "0.25% max", testMethod: "AOCS Ca 2d-25" },
      { parameter: "Iodine Value (Wijs)", specification: "82 – 90", testMethod: "AOCS Cd 1-25" },
      { parameter: "Saponification Value", specification: "177 – 187 mg KOH/g", testMethod: "AOCS Cd 3-25" },
      { parameter: "Hydroxyl Value", specification: "156 min", testMethod: "AOCS Cd 13-60" },
      { parameter: "Specific Gravity @ 30°C", specification: "0.954 – 0.960", testMethod: "AOCS Cc 10a-25" },
    ],
  },
  {
    slug: "first-special-grade-castor-oil",
    name: "Castor Oil F.S.G",
    shortName: "Castor Oil F.S.G",
    category: "F.S.G",
    casNumber: "8001-79-4",
    hsCode: "1515.30",
    origin: "Gandhinagar, Gujarat, India",
    grade: "First Special Grade (FSG / BS 650 Equivalent)",
    tagline: "The global benchmark first-special grade for chemical synthesis and industrial refining.",
    description:
      "Expeller-pressed from carefully selected Ricinus communis seeds and mechanically filtered to deliver consistent clarity, low acidity, and high ricinoleic acid concentration. Widely shipped in bulk drums, IBC totes, and flexitanks.",
    image: "/agri/product-oil.jpg",
    appearance: "Clear pale yellow viscous liquid, free from suspended matter",
    ricinoleicContent: "85% – 90%",
    moistureMax: "0.25%",
    acidValueMax: "2.0 mg KOH/g",
    viscosity: "6.5 – 8.0 Stokes @ 25°C",
    shelfLife: "24 months (sealed, cool & dry)",
    moq: "1 x 20' FCL (16 – 22 MT)",
    packagingOptions: ["200 kg Steel Drums", "200 kg HDPE Drums", "950 kg IBC Totes", "22 MT Flexitank", "20–24 MT ISO Tank"],
    applications: ["Sebacic acid & derivatives", "Surface coatings & alkyd resins", "Industrial lubricants & greases", "Polyurethanes & adhesives", "Chemical feedstock refining"],
    certifications: ["ISO 9001:2015", "ISO 14001:2015", "REACH Registered"],
    featured: true,
    specs: [
      { parameter: "Appearance", specification: "Clear, bright yellow viscous oil", testMethod: "Visual" },
      { parameter: "Free Fatty Acid (as Oleic)", specification: "1.0% max", testMethod: "AOCS Ca 5a-40" },
      { parameter: "Acid Value", specification: "2.0 mg KOH/g max", testMethod: "AOCS Cd 3d-63" },
      { parameter: "Moisture & Volatile Matter", specification: "0.25% max", testMethod: "AOCS Ca 2d-25" },
      { parameter: "Color (5¼\" Lovibond Cell)", specification: "2.0 Red / 20.0 Yellow max", testMethod: "AOCS Cc 13e-92" },
      { parameter: "Iodine Value (Wijs)", specification: "82 – 90", testMethod: "AOCS Cd 1-25" },
      { parameter: "Saponification Value", specification: "177 – 187 mg KOH/g", testMethod: "AOCS Cd 3-25" },
      { parameter: "Hydroxyl Value", specification: "160 min", testMethod: "AOCS Cd 13-60" },
      { parameter: "Specific Gravity @ 30°C", specification: "0.954 – 0.960", testMethod: "AOCS Cc 10a-25" },
      { parameter: "Refractive Index @ 40°C", specification: "1.466 – 1.473", testMethod: "AOCS Cc 7-25" },
    ],
  },
  {
    slug: "pale-pressed-castor-oil",
    name: "Castor Oil P.P. (Pale Press)",
    shortName: "Castor Oil P.P. (Pale Press)",
    category: "Pale Press",
    casNumber: "8001-79-4",
    hsCode: "1515.30",
    origin: "Gandhinagar, Gujarat, India",
    grade: "Pale Pressed Grade (Low-Color Cosmetic & Industrial)",
    tagline: "Ultra-low color and mild odor tailored for cosmetics, coatings, and inks.",
    description:
      "Refined and bleached through multi-stage filtration to achieve crystal clarity, exceptionally low color units, and superior thermal stability. Favored by cosmetic houses, specialty coating manufacturers, and pigment dispersion producers.",
    image: "/agri/product-oil.jpg",
    appearance: "Water-white to very pale golden liquid",
    ricinoleicContent: "86% – 90%",
    moistureMax: "0.20%",
    acidValueMax: "0.8 mg KOH/g",
    viscosity: "6.5 – 7.5 Stokes @ 25°C",
    shelfLife: "24 months (sealed, cool & dry)",
    moq: "1 x 20' FCL (16 MT Drummed)",
    packagingOptions: ["200 kg New Steel Drums", "200 kg HDPE Drums", "950 kg IBC Totes", "22 MT Flexitank"],
    applications: ["Lipsticks, balms & skin emulsions", "Clear varnishes & printing inks", "High-performance bio-lubricants", "Plasticizers & textile auxiliaries", "Specialty polyurethane systems"],
    certifications: ["ISO 9001:2015", "Kosher", "Halal", "REACH Registered"],
    featured: true,
    specs: [
      { parameter: "Appearance", specification: "Bright, clear, pale golden oil", testMethod: "Visual" },
      { parameter: "Acid Value", specification: "0.8 mg KOH/g max", testMethod: "AOCS Cd 3d-63" },
      { parameter: "Moisture & Volatiles", specification: "0.20% max", testMethod: "AOCS Ca 2d-25" },
      { parameter: "Color (5¼\" Lovibond Cell)", specification: "0.8 Red / 8.0 Yellow max", testMethod: "AOCS Cc 13e-92" },
      { parameter: "Iodine Value", specification: "82 – 88", testMethod: "AOCS Cd 1-25" },
      { parameter: "Saponification Value", specification: "177 – 185 mg KOH/g", testMethod: "AOCS Cd 3-25" },
      { parameter: "Hydroxyl Value", specification: "160 min", testMethod: "AOCS Cd 13-60" },
      { parameter: "Peroxide Value", specification: "5.0 meq/kg max", testMethod: "AOCS Cd 8-53" },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
