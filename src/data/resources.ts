export interface ResourceDocument {
  id: string;
  title: string;
  category: "TDS" | "MSDS" | "COA Sample" | "Certificate" | "Brochure";
  productSlug?: string;
  code: string;
  version: string;
  updatedAt: string;
  fileSize: string;
  summary: string;
  details: string[];
}

export const RESOURCES: ResourceDocument[] = [
  {
    id: "tds-commercial-castor-oil",
    title: "Castor Oil Commercial — Technical Data Sheet",
    category: "TDS",
    productSlug: "commercial-castor-oil",
    code: "GI-TDS-001",
    version: "Rev 1.0",
    updatedAt: "Dec 2026",
    fileSize: "310 KB",
    summary: "Physicochemical limits, test methods, handling guidelines, and bulk load specs for Castor Oil Commercial.",
    details: [
      "Product: Castor Oil Commercial (CAS: 8001-79-4, HS: 1515.30)",
      "Acid Value: 4.0 mg KOH/g max | Moisture: 0.25% max | Hydroxyl Value: 156 min",
      "Iodine Value (Wijs): 82 – 90 | Saponification Value: 177 – 187 mg KOH/g",
      "Packaging: 200 kg Drums, IBC Totes, 22 MT Flexitank, ISO Tank",
      "Shelf Life: 24 months in sealed original containers below 35°C",
    ],
  },
  {
    id: "tds-fsg-castor-oil",
    title: "Castor Oil F.S.G — Technical Data Sheet",
    category: "TDS",
    productSlug: "first-special-grade-castor-oil",
    code: "GI-TDS-002",
    version: "Rev 1.0",
    updatedAt: "Dec 2026",
    fileSize: "340 KB",
    summary: "Complete physicochemical limits, AOCS test methods, handling guidelines, and bulk load specifications for Castor Oil F.S.G.",
    details: [
      "Product: Castor Oil F.S.G (CAS: 8001-79-4, HS: 1515.30)",
      "Acid Value: 2.0 mg KOH/g max | Moisture: 0.25% max | Hydroxyl Value: 160 min",
      "Lovibond Color (5¼\" cell): 2.0 Red / 20.0 Yellow max",
      "Iodine Value (Wijs): 82 – 90 | Saponification Value: 177 – 187 mg KOH/g",
      "Packaging: 200 kg Drums, IBC Totes, 22 MT Flexitank, ISO Tank",
    ],
  },
  {
    id: "tds-pp-castor-oil",
    title: "Castor Oil P.P. (Pale Press) — Technical Data Sheet",
    category: "TDS",
    productSlug: "pale-pressed-castor-oil",
    code: "GI-TDS-003",
    version: "Rev 1.0",
    updatedAt: "Dec 2026",
    fileSize: "310 KB",
    summary: "Low-color refined parameters suitable for personal care, clear coatings, inks, and polyurethane formulations.",
    details: [
      "Product: Castor Oil P.P. (Pale Press) (CAS: 8001-79-4)",
      "Acid Value: 0.8 mg KOH/g max | Moisture: 0.20% max",
      "Lovibond Color (5¼\" cell): 0.8 Red / 8.0 Yellow max",
      "Peroxide Value: 5.0 meq/kg max | Hydroxyl Value: 160 min",
      "Applications: Cosmetics, clear varnishes, bio-lubricants, pigment dispersion",
    ],
  },
  {
    id: "msds-castor-oil",
    title: "Castor Oil (Commercial, F.S.G, P.P.) — Safety Data Sheet (MSDS)",
    category: "MSDS",
    code: "GI-SDS-001",
    version: "GHS Rev 9",
    updatedAt: "Dec 2026",
    fileSize: "485 KB",
    summary: "GHS/CLP compliant Safety Data Sheet covering storage, transport classification, first aid, and disposal.",
    details: [
      "Hazard Classification: Not classified as hazardous under GHS / CLP / OSHA HCS",
      "UN Number / Transport: Non-regulated cargo (Road, Sea, Air)",
      "Flash Point: > 229°C (Open Cup) | Auto-ignition: ~448°C",
      "Storage: Tightly sealed, cool, well-ventilated area away from strong oxidizers",
      "Spill Control: Absorb with inert material (sand/vermiculite); prevent drain entry",
    ],
  },
  {
    id: "coa-sample-fsg",
    title: "Sample Certificate of Analysis (COA) — Castor Oil F.S.G",
    category: "COA Sample",
    productSlug: "first-special-grade-castor-oil",
    code: "GI-COA-SAMPLE",
    version: "Reference",
    updatedAt: "Dec 2026",
    fileSize: "215 KB",
    summary: "Reference export COA illustrating actual measured laboratory values issued prior to vessel loading.",
    details: [
      "Product: Castor Oil F.S.G",
      "Acid Value: ≤ 2.0 mg KOH/g — PASS",
      "Moisture & Volatiles: ≤ 0.25% — PASS",
      "Color (5¼\" Lovibond): ≤ 2.0 Red / 20.0 Yellow — PASS",
      "Ricinoleic Acid (GC-FID): 85% – 90% — PASS",
      "Issued by: Quality Assurance, Glisten International",
    ],
  },
  {
    id: "brochure-corporate-2026",
    title: "Glisten International — Product Catalogue",
    category: "Brochure",
    code: "GI-BRO-2026",
    version: "Edition 2026",
    updatedAt: "Dec 2026",
    fileSize: "240 KB",
    summary: "Overview of Glisten International's 3 core castor oil grades, export packaging, and Gandhinagar office details.",
    details: [
      "Company: Glisten International",
      "Address: O-417, Siddhraj Zori, Sargasan Cross Road, Sargasan, Gandhinagar, Gujarat, 382421",
      "Catalogue: Castor Oil Commercial, Castor Oil F.S.G, Castor Oil P.P. (Pale Press)",
      "Export Ports: Mundra Port (INMUN) & Kandla Port (INIXY)",
      "Contact: Info@glisten-international.com | +91 90540 99944",
    ],
  },
];
