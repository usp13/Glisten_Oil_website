import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, Factory, Globe2, Handshake } from "lucide-react";
import { PageHero, SectionHeader } from "@/components/SectionHeader";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Glisten International's manufacturing heritage, sourcing network, and global export mission.",
};

const MILESTONES = [
  { year: "2008", title: "Founded in North Gujarat", desc: "Established our first mechanical expeller crushing unit in Palanpur, the heart of India's castor belt." },
  { year: "2013", title: "Refining & Filtration Expansion", desc: "Commissioned stainless-steel bleaching and Pale Pressed (PPG) refining lines for cosmetic exports." },
  { year: "2018", title: "Pharma & Global Compliance", desc: "Achieved GMP, ISO 9001, Kosher, and Halal certifications; opened export routes into Europe and Japan." },
  { year: "2023", title: "Derivatives & Bulk Flexitanks", desc: "Expanded annual throughput to 24,000 MT with dedicated 12-HSA, HCO, and heated ISO-tank dispatch." },
  { year: "2026", title: "35+ Export Destinations", desc: "Partnering with leading chemical, cosmetic, and pharma buyers across five continents." },
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      <PageHero
        eyebrow="About Glisten International"
        title="Rooted in Purity. Built for Global Supply Chains."
        description="We combine Gujarat's centuries-old castor cultivation expertise with modern refining discipline and transparent international export execution."
      />

      {/* Story Split */}
      <section className="py-12 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9A6324]">Our Purpose</p>
            <h2 className="font-display text-4xl font-medium text-[#1F1A15] leading-[1.1]">
              One focused crop. Consistent world-class execution.
            </h2>
            <p className="text-[15px] leading-relaxed text-[#665B50]">
              Glisten International specializes exclusively in Ricinus communis oil and its derivatives. By focusing our
              engineering, analytical lab, and farmer relationships on a single botanical feedstock, we maintain tight
              specifications across every harvest cycle.
            </p>
            <p className="text-[15px] leading-relaxed text-[#665B50]">
              From 200 kg lacquer-lined drums for specialty cosmetic brands to 22 MT flexitanks and nitrogen-blanketed
              ISO tanks for multinational chemical plants, our team handles refining, testing, customs documentation,
              and port logistics under one roof.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4">
              {COMPANY.stats.map((s) => (
                <div key={s.label} className="border border-[#E7DDD0] bg-[#FAF7F2] rounded-xl p-4">
                  <p className="font-display text-3xl font-semibold text-[#9A6324]">{s.value}</p>
                  <p className="text-[12px] text-[#665B50] mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-[#E7DDD0] aspect-[4/3]">
              <img
                src="/images/export-packaging.jpg"
                alt="Glisten International bulk oil refining and export warehouse"
                width={1120}
                height={630}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="py-14 sm:py-20 bg-[#FAF7F2] border-y border-[#E7DDD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeader eyebrow="How We Operate" title="Four Pillars of Glisten International" />
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Award, title: "Grade Precision", desc: "Strict adherence to BS 650, BP, USP, and EP monographs with AOCS-validated lab testing." },
              { icon: Factory, title: "Modern Infrastructure", desc: "Continuous mechanical pressing, stainless-steel refining, and clean drum-filling bays." },
              { icon: Globe2, title: "Export Agility", desc: "Strategic proximity to Mundra and Kandla ports ensures rapid vessel turnaround." },
              { icon: Handshake, title: "Long-Term Trust", desc: "Transparent pricing, fixed-period supply contracts, and dedicated account managers." },
            ].map((item) => (
              <div key={item.title} className="bg-white border border-[#E7DDD0] rounded-2xl p-6">
                <div className="w-10 h-10 rounded-full bg-[#FAF7F2] border border-[#E7DDD0] flex items-center justify-center text-[#9A6324] mb-4">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="text-[16px] font-semibold text-[#1F1A15]">{item.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#665B50]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-14 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeader eyebrow="Our Journey" title="Key Milestones" align="center" />
          <div className="mt-10 sm:mt-14 space-y-0 border-l border-[#E7DDD0] ml-2 sm:ml-24">
            {MILESTONES.map((m) => (
              <div key={m.year} className="relative pl-7 sm:pl-12 pb-8 sm:pb-10 last:pb-0">
                <span className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#9A6324] ring-4 ring-white" />
                <span className="block sm:absolute sm:-left-24 sm:top-0 font-display text-2xl font-semibold text-[#9A6324] mb-1 sm:mb-0">
                  {m.year}
                </span>
                <h3 className="text-[17px] font-semibold text-[#1F1A15]">{m.title}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#665B50] max-w-2xl">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-12 sm:py-16 bg-[#FAF7F2] border-t border-[#E7DDD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 sm:gap-6">
          <div>
            <h3 className="font-display text-3xl font-medium text-[#1F1A15]">Partner with our export team.</h3>
            <p className="text-[14px] text-[#665B50] mt-1">Schedule a virtual facility tour or request evaluation samples.</p>
          </div>
          <Link
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#9A6324] hover:bg-[#744716] text-white px-7 py-3 min-h-[46px] text-[13.5px] font-medium transition-colors"
          >
            Contact Us <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
