import type { Metadata } from "next";
import Link from "next/link";
import { Anchor, ArrowRight, CheckCircle2, FileCheck2, Package } from "lucide-react";
import { PageHero, SectionHeader } from "@/components/SectionHeader";
import { COMPANY, PACKAGING_OPTIONS } from "@/data/company";

export const metadata: Metadata = {
  title: "Packaging & Logistics",
  description:
    "Container load capacities and export packaging formats including steel drums, HDPE drums, IBC totes, 22 MT flexitanks, and heated ISO tanks.",
};

const EXPORT_DOCS = [
  "Commercial Invoice & Packing List",
  "Bill of Lading (Original or Telex Release)",
  "Lot-Specific Certificate of Analysis (COA)",
  "Certificate of Origin (Chamber / GSP)",
  "Safety Data Sheet (GHS/CLP MSDS)",
  "Phytosanitary & Fumigation Certificates",
  "SGS / Intertek Pre-Shipment Report (Optional)",
  "Insurance Certificate (for CIF shipments)",
];

export default function PackagingPage() {
  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Packaging & Logistics"
        title="Export-Engineered Containment. Port-Ready Dispatch."
        description="Flexible bulk and drummed configurations built to protect oil clarity, minimize freight per metric ton, and satisfy strict port inspection protocols."
      />

      {/* Facility hero image */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-[#E7DDD0] aspect-[4/3] sm:aspect-[16/7] bg-[#FAF7F2]">
            <img
              src="/images/export-packaging.jpg"
              alt="Clean bulk export facility with steel drums and IBC totes"
              width={1120}
              height={630}
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="mt-16">
            <SectionHeader
              eyebrow="Formats"
              title="Packaging Options & Load Capacities"
              description="Standardized FCL loading capacities optimize ocean freight costs for every shipment tier."
            />

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PACKAGING_OPTIONS.map((pkg) => (
                <div
                  key={pkg.name}
                  className="bg-white border border-[#E7DDD0] rounded-2xl p-6 flex flex-col hover:border-[#C6934B] transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="w-10 h-10 rounded-full bg-[#FAF7F2] border border-[#E7DDD0] flex items-center justify-center text-[#9A6324]">
                      <Package className="w-5 h-5" />
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9A6324]">
                      {pkg.type}
                    </span>
                  </div>
                  <h3 className="text-[18px] font-semibold text-[#1F1A15] mt-4">{pkg.name}</h3>
                  <p className="text-[12.5px] text-[#665B50] mt-1">Ideal for: {pkg.bestFor}</p>

                  <dl className="mt-5 grid grid-cols-2 gap-3 text-[12px] bg-[#FAF7F2] border border-[#EFE6D8] rounded-xl p-3.5">
                    <div>
                      <dt className="text-[#8A7D6F]">20&apos; FCL Load</dt>
                      <dd className="font-semibold text-[#1F1A15] mt-0.5">{pkg.capacity20}</dd>
                    </div>
                    <div>
                      <dt className="text-[#8A7D6F]">40&apos; HC / Mode</dt>
                      <dd className="font-semibold text-[#1F1A15] mt-0.5">{pkg.capacity40}</dd>
                    </div>
                  </dl>

                  <ul className="mt-5 space-y-2 text-[13px] text-[#4D4339] flex-1">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#9A6324] mt-0.5 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Ports & Docs */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#FAF7F2] border-y border-[#E7DDD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10">
          <div className="lg:col-span-6 bg-white border border-[#E7DDD0] rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-3">
              <Anchor className="w-5 h-5 text-[#9A6324]" />
              <h3 className="font-display text-3xl font-medium text-[#1F1A15]">Primary Export Ports</h3>
            </div>
            <p className="text-[14.5px] leading-relaxed text-[#665B50]">
              Our Gandhinagar export operations connect directly via national highway and rail freight corridors to India&apos;s two
              deepest western container ports—delivering weekly liner sailings worldwide.
            </p>
            <div className="space-y-3 pt-2">
              {COMPANY.ports.map((port) => (
                <div key={port} className="border border-[#E7DDD0] rounded-xl px-5 py-3.5 bg-[#FAF7F2] flex items-center justify-between">
                  <span className="font-semibold text-[14px] text-[#1F1A15]">{port}</span>
                  <span className="text-[12px] text-[#9A6324] font-medium">Weekly Vessels</span>
                </div>
              ))}
            </div>
            <p className="text-[12.5px] text-[#665B50]">
              Supported Incoterms: EXW Gujarat, FOB, CFR, CIF, and DAP (select European hubs).
            </p>
          </div>

          <div className="lg:col-span-6 bg-white border border-[#E7DDD0] rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-3">
              <FileCheck2 className="w-5 h-5 text-[#9A6324]" />
              <h3 className="font-display text-3xl font-medium text-[#1F1A15]">Export Documentation Pack</h3>
            </div>
            <p className="text-[14.5px] leading-relaxed text-[#665B50]">
              Digital scan drafts are shared for buyer approval prior to vessel sailing to eliminate customs demurrage.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px] text-[#4D4339] pt-1">
              {EXPORT_DOCS.map((doc) => (
                <li key={doc} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#9A6324] shrink-0 mt-0.5" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3">
              <Link
                href="/quote"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#9A6324] hover:bg-[#744716] text-white px-6 py-3 min-h-[46px] text-[13px] font-medium transition-colors"
              >
                Request Freight &amp; Price Quote <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
