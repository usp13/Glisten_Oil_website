export interface ProductSpec {
  parameter: string;
  specification: string;
  testMethod: string;
}

export interface Product {
  slug: string;
  name: string;
  shortName: string;
  category: "Base Oils" | "Pharmaceutical Grades" | "Industrial Derivatives" | "Organic & Specialty" | "Co-Products";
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
  "Base Oils",
  "Pharmaceutical Grades",
  "Industrial Derivatives",
  "Organic & Specialty",
  "Co-Products",
] as const;

export const PRODUCTS: Product[] = [
  {
    slug: "first-special-grade-castor-oil",
    name: "First Special Grade (FSG) Castor Oil",
    shortName: "FSG Castor Oil",
    category: "Base Oils",
    casNumber: "8001-79-4",
    hsCode: "1515.30",
    origin: "Gujarat, India",
    grade: "FSG / BS 650 Equivalent",
    tagline: "The global benchmark raw grade for chemical synthesis and refining.",
    description:
      "Expeller-pressed from carefully selected Ricinus communis seeds and mechanically filtered to deliver consistent clarity, low acidity, and high ricinoleic acid concentration. Widely shipped in bulk flexitanks and ISO tanks to formulators across Europe, Asia, and the Americas.",
    image: "/images/hero-castor-oil.jpg",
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
    name: "Pale Pressed Grade (PPG) Castor Oil",
    shortName: "Pale Pressed (PPG)",
    category: "Base Oils",
    casNumber: "8001-79-4",
    hsCode: "1515.30",
    origin: "Gujarat, India",
    grade: "Low-Color Cosmetic & Industrial Grade",
    tagline: "Ultra-low color and mild odor tailored for cosmetics, coatings, and inks.",
    description:
      "Refined and bleached through multi-stage filtration to achieve crystal clarity, exceptionally low color units, and superior thermal stability. Favored by cosmetic houses, specialty coating manufacturers, and pigment dispersion producers.",
    image: "/images/cosmetic-application.jpg",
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
  {
    slug: "cold-pressed-virgin-castor-oil",
    name: "Cold Pressed Virgin Castor Oil",
    shortName: "Cold Pressed Virgin",
    category: "Organic & Specialty",
    casNumber: "8001-79-4",
    hsCode: "1515.30",
    origin: "Gujarat, India",
    grade: "Hexane-Free Virgin Cosmetic Grade",
    tagline: "First mechanical pressing preserving natural antioxidants and golden luster.",
    description:
      "Pressed exclusively at low temperatures without chemical solvents or thermal refining to preserve vitamin E, natural sterols, and full fatty-acid integrity. Offered in conventional and certified organic lots for global personal-care brands.",
    image: "/images/castor-seeds-harvest.jpg",
    appearance: "Rich translucent golden-amber oil",
    ricinoleicContent: "87% – 91%",
    moistureMax: "0.20%",
    acidValueMax: "1.5 mg KOH/g",
    viscosity: "6.8 – 8.2 Stokes @ 25°C",
    shelfLife: "24 months (amber/sealed drums)",
    moq: "2 MT (Drummed) / Private Label negotiable",
    packagingOptions: ["25 kg Jerrycans", "200 kg Food-Grade HDPE Drums", "950 kg IBC Totes", "Custom Retail Bottling (OEM)"],
    applications: ["Hair serums, scalp oils & beard care", "Eyelash & brow conditioning oils", "Luxury botanical skincare", "Cold-process soap making", "Aromatherapy carrier oil"],
    certifications: ["USDA Organic (on select lots)", "NPOP India Organic", "GMP", "Hexane-Free"],
    featured: true,
    specs: [
      { parameter: "Extraction Method", specification: "Single-stage mechanical cold press", testMethod: "Process Audit" },
      { parameter: "Hexane Residue", specification: "Not Detected (Hexane-Free)", testMethod: "GC-MS" },
      { parameter: "Acid Value", specification: "1.5 mg KOH/g max", testMethod: "AOCS Cd 3d-63" },
      { parameter: "Moisture & Impurities", specification: "0.20% max", testMethod: "AOCS Ca 2d-25" },
      { parameter: "Ricinoleic Acid", specification: "87.0% min", testMethod: "GC-FID" },
      { parameter: "Peroxide Value", specification: "5.0 meq/kg max", testMethod: "AOCS Cd 8-53" },
      { parameter: "Heavy Metals (Pb, As, Hg)", specification: "Compliant with EU/FDA Cosmetic limits", testMethod: "ICP-MS" },
    ],
  },
  {
    slug: "refined-bp-usp-castor-oil",
    name: "Refined BP / USP / EP Grade Castor Oil",
    shortName: "BP / USP / EP Grade",
    category: "Pharmaceutical Grades",
    casNumber: "8001-79-4",
    hsCode: "1515.30",
    origin: "Gujarat, India",
    grade: "Pharmacopoeia Compliant (BP / USP / EP / IP)",
    tagline: "High-purity pharmaceutical grade meeting stringent international monographs.",
    description:
      "Processed in dedicated stainless-steel refining lines with strict microbiological and optical absorbance monitoring. Full batch traceability, Certificate of Analysis (COA), and stability documentation accompany every export consignment.",
    image: "/images/lab-quality.jpg",
    appearance: "Crystal clear, almost colorless to faint yellow liquid",
    ricinoleicContent: "85% – 92%",
    moistureMax: "0.15%",
    acidValueMax: "0.8 mg KOH/g",
    viscosity: "6.5 – 7.5 Stokes @ 25°C",
    shelfLife: "36 months (nitrogen-blanketed)",
    moq: "4 MT (20 Drums) / Full Container",
    packagingOptions: ["200 kg Lacquer-Lined Steel Drums", "200 kg Pharma HDPE Drums", "950 kg IBC Totes", "ISO Tank (Nitrogen Purged)"],
    applications: ["Pharmaceutical excipients & softgels", "Ophthalmic & topical formulations", "Food-grade release agents & glazing", "Dermatological ointments", "High-purity cosmetic actives"],
    certifications: ["GMP", "ISO 9001:2015", "FSSAI", "Kosher", "Halal"],
    featured: true,
    specs: [
      { parameter: "Identification (A, B, C)", specification: "Passes BP / USP / EP tests", testMethod: "Ph. Eur. / USP" },
      { parameter: "Acid Value", specification: "0.8 mg KOH/g max", testMethod: "Ph. Eur. 2.5.1" },
      { parameter: "Peroxide Value", specification: "10.0 meq/kg max (typical < 3.0)", testMethod: "Ph. Eur. 2.5.5" },
      { parameter: "Specific Absorbance (268 nm)", specification: "0.7 max (0.6 – 1.0 limit)", testMethod: "UV Spectrophotometry" },
      { parameter: "Water Content (Karl Fischer)", specification: "0.3% max (typical < 0.15%)", testMethod: "KF Titration" },
      { parameter: "Hydroxyl Value", specification: "160 min", testMethod: "Ph. Eur. 2.5.3" },
      { parameter: "Microbial Count (TAMC)", specification: "< 100 CFU/g", testMethod: "USP <61>" },
    ],
  },
  {
    slug: "hydrogenated-castor-oil-hco",
    name: "Hydrogenated Castor Oil (HCO / Castor Wax)",
    shortName: "Hydrogenated (HCO)",
    category: "Industrial Derivatives",
    casNumber: "8001-78-3",
    hsCode: "1516.20",
    origin: "Gujarat, India",
    grade: "Flakes & Micronized Powder",
    tagline: "Hard, high-melting botanical wax for greases, coatings, and cosmetics.",
    description:
      "Produced through catalytic hydrogenation of refined castor oil into a brittle, insoluble cream-white wax. Available in clean flakes or uniform powder for lithium complex greases, hot-melt adhesives, polishes, and solid stick cosmetics.",
    image: "/images/export-packaging.jpg",
    appearance: "White to off-white brittle flakes or fine powder",
    ricinoleicContent: "12-Hydroxystearin rich",
    moistureMax: "0.20%",
    acidValueMax: "2.0 mg KOH/g",
    viscosity: "Solid @ 25°C (MP 84 – 88°C)",
    shelfLife: "36 months",
    moq: "5 MT (Palletized 25 kg Bags)",
    packagingOptions: ["25 kg Multi-wall Paper/PP Bags", "500 kg Jumbo Bags", "1,000 kg Big Bags (Palletized)"],
    applications: ["High-temperature lubricating greases", "PVC lubricants & polymer processing", "Automotive & shoe polishes", "Deodorant sticks & lipsticks", "Rheology modifiers in coatings"],
    certifications: ["ISO 9001:2015", "REACH Registered", "Kosher"],
    specs: [
      { parameter: "Melting Point", specification: "84 – 88 °C", testMethod: "AOCS Cc 1-25" },
      { parameter: "Iodine Value", specification: "3.0 max", testMethod: "AOCS Cd 1-25" },
      { parameter: "Acid Value", specification: "2.0 mg KOH/g max", testMethod: "AOCS Cd 3d-63" },
      { parameter: "Hydroxyl Value", specification: "155 – 162 mg KOH/g", testMethod: "AOCS Cd 13-60" },
      { parameter: "Saponification Value", specification: "176 – 184 mg KOH/g", testMethod: "AOCS Cd 3-25" },
      { parameter: "Moisture", specification: "0.20% max", testMethod: "Karl Fischer" },
    ],
  },
  {
    slug: "12-hydroxy-stearic-acid",
    name: "12-Hydroxy Stearic Acid (12-HSA)",
    shortName: "12-HSA",
    category: "Industrial Derivatives",
    casNumber: "106-14-9",
    hsCode: "2918.19",
    origin: "Gujarat, India",
    grade: "Industrial Flakes",
    tagline: "Core thickener and chemical intermediate for next-generation greases and resins.",
    description:
      "Hydrolyzed from hydrogenated castor oil to deliver high acid value, minimal iodine value, and narrow melting range. Trusted by grease blenders and acrylic resin manufacturers demanding batch-to-batch thickening predictability.",
    image: "/images/lab-quality.jpg",
    appearance: "White to cream flakes",
    ricinoleicContent: "12-HSA 84% min",
    moistureMax: "0.25%",
    acidValueMax: "175 – 185 (Target)",
    viscosity: "Solid @ 25°C (MP 73 – 76°C)",
    shelfLife: "24 months",
    moq: "10 MT (Palletized)",
    packagingOptions: ["25 kg HDPE Lined Bags", "500 kg Jumbo Bags", "Palletized 20' FCL (14 MT)"],
    applications: ["Lithium & calcium complex greases", "Acrylic & automotive coatings", "Hot-melt adhesives", "Rubber & plastic stabilizers", "Synthetic ester lubricants"],
    certifications: ["ISO 9001:2015", "ISO 14001:2015", "REACH Registered"],
    specs: [
      { parameter: "Melting Point", specification: "73 – 76 °C", testMethod: "AOCS Cc 1-25" },
      { parameter: "Acid Value", specification: "175 – 185 mg KOH/g", testMethod: "AOCS Cd 3d-63" },
      { parameter: "Saponification Value", specification: "180 – 190 mg KOH/g", testMethod: "AOCS Cd 3-25" },
      { parameter: "Iodine Value", specification: "4.0 max", testMethod: "AOCS Cd 1-25" },
      { parameter: "Hydroxyl Value", specification: "152 – 162 mg KOH/g", testMethod: "AOCS Cd 13-60" },
    ],
  },
  {
    slug: "ricinoleic-acid",
    name: "Ricinoleic Acid (High Purity)",
    shortName: "Ricinoleic Acid",
    category: "Industrial Derivatives",
    casNumber: "141-22-0",
    hsCode: "2918.19",
    origin: "Gujarat, India",
    grade: "Technical & Cosmetic Intermediate",
    tagline: "Versatile unsaturated hydroxy fatty acid driving green chemistry innovations.",
    description:
      "Derived via careful splitting of First Special Grade castor oil, offering reactive hydroxyl and carboxyl functionality for surfactants, polyesters, metalworking fluids, and bio-based polymers.",
    image: "/images/hero-castor-oil.jpg",
    appearance: "Clear amber-yellow viscous liquid",
    ricinoleicContent: "85% – 88%",
    moistureMax: "0.30%",
    acidValueMax: "175 – 188 (Target)",
    viscosity: "4.0 – 5.2 Stokes @ 25°C",
    shelfLife: "18 months",
    moq: "4 MT (20 Drums)",
    packagingOptions: ["190 kg HDPE Drums", "950 kg IBC Totes", "ISO Tank"],
    applications: ["Zinc ricinoleate (deodorant active)", "Textile wetting & emulsifying agents", "Metalworking & cutting fluids", "Bio-based polyurethane polyols", "Pigment dispersants"],
    certifications: ["ISO 9001:2015", "REACH Registered"],
    specs: [
      { parameter: "Acid Value", specification: "175 – 188 mg KOH/g", testMethod: "AOCS Cd 3d-63" },
      { parameter: "Saponification Value", specification: "186 – 194 mg KOH/g", testMethod: "AOCS Cd 3-25" },
      { parameter: "Iodine Value", specification: "84 – 92", testMethod: "AOCS Cd 1-25" },
      { parameter: "Hydroxyl Value", specification: "158 – 166 mg KOH/g", testMethod: "AOCS Cd 13-60" },
      { parameter: "Moisture", specification: "0.30% max", testMethod: "Karl Fischer" },
    ],
  },
  {
    slug: "organic-castor-meal",
    name: "De-Oiled Castor Meal (Organic Fertilizer)",
    shortName: "Castor Meal / Cake",
    category: "Co-Products",
    casNumber: "N/A (Agricultural Co-Product)",
    hsCode: "2306.90",
    origin: "Gujarat, India",
    grade: "High-Nitrogen Slow-Release Manure",
    tagline: "Zero-waste agricultural co-product enriching soil structure naturally.",
    description:
      "Nutrient-dense organic soil conditioner remaining after clean oil extraction. Rich in organic nitrogen, phosphorus, and potassium, supporting regenerative farming across horticulture, tea, coffee, and organic row crops.",
    image: "/images/sustainability-farm.jpg",
    appearance: "Granular light brown to dark brown meal/pellets",
    ricinoleicContent: "Residual oil < 1.5%",
    moistureMax: "10.0%",
    acidValueMax: "N/A",
    viscosity: "Dry solid / Pelletized",
    shelfLife: "24 months (dry storage)",
    moq: "1 x 40' HC (24 – 26 MT)",
    packagingOptions: ["40 kg / 50 kg PP Woven Bags", "1,000 kg Jumbo Bags", "Bulk Container Liner"],
    applications: ["Organic soil conditioning", "Tea, coffee & spice plantations", "Vineyards & citrus orchards", "Turf & landscape agriculture", "Compost enrichment"],
    certifications: ["Phytosanitary Certified", "Fumigated for Export"],
    specs: [
      { parameter: "Nitrogen (N)", specification: "4.5 – 5.2%", testMethod: "Kjeldahl" },
      { parameter: "Phosphorus (P₂O₅)", specification: "1.5 – 2.2%", testMethod: "Spectrophotometry" },
      { parameter: "Potassium (K₂O)", specification: "1.0 – 1.5%", testMethod: "Flame Photometry" },
      { parameter: "Moisture", specification: "10.0% max", testMethod: "Oven Dry" },
      { parameter: "Sand & Silica", specification: "2.5% max", testMethod: "Gravimetric" },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
