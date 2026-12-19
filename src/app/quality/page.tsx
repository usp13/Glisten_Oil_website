import type { Metadata } from "next";
import Link from "next/link";
import { FileDown, FlaskConical, Microscope, ShieldCheck, ClipboardCheck } from "lucide-react";
import { PageHero, SectionHeader } from "@/components/SectionHeader";
import { CERTIFICATIONS } from "@/data/company";

export const metadata: Metadata = {
  title: "Quality & Certifications",
  description:
    "Explore Glisten International's analytical quality lab, batch traceability protocol, and ISO/GMP/REACH/Organic certifications.",
};

const QA_STEPS = [
  { step: "01", icon: ClipboardCheck, title: "Raw Seed Intake Grading", desc: "Every seed lot is checked for moisture (< 7%), oil content (> 46%), and foreign matter before acceptance." },
  { step: "02", icon: FlaskConical, title: "In-Process Monitoring", desc: "Real-time acidity, temperature, and vacuum bleaching checks preserve color stability and low peroxide value." },
  { step: "03", icon: Microscope, title: "Final GC-FID & AOCS Release", desc: "Finished lots undergo complete fatty-acid profiling, Lovibond color, hydroxyl value, and heavy-metal screening." },
  { step: "04", icon: ShieldCheck, title: "Retention Sample & Seal", desc: "Sealed reference samples are retained for 24 months alongside tamper-evident container and drum seals." },
];

export default function QualityPage() {
  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Quality & Certifications"
        title="Analytical Rigor. Zero Compromise."
        description="Every drum, IBC tote, and bulk flexitank exported by Glisten International carries a signed lot-specific Certificate of Analysis verified in our Gujarat laboratory."
      />

      {/* Lab Showcase */}
      <section className="py-12 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-[#E7DDD0] aspect-[4/3]">
              <img
                src="/images/lab-quality.jpg"
                alt="Glisten quality assurance laboratory"
                width={900}
                height={675}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A6324]">4-Stage Control</p>
            <h2 className="font-display text-4xl font-medium text-[#1F1A15] leading-[1.08]">
              From seed intake to vessel seal verification
            </h2>
            <p className="text-[15px] leading-relaxed text-[#665B50]">
              We also facilitate third-party pre-shipment inspections via SGS, Intertek, or Bureau Veritas prior to
              port loading at Mundra or Kandla upon buyer request.
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-2">
              <a
                href="/api/documents/coa-sample-fsg"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#9A6324] hover:bg-[#744716] text-white px-6 py-3 min-h-[46px] text-[13.5px] font-medium transition-colors"
              >
                <FileDown className="w-4 h-4" /> Download Sample COA (PDF)
              </a>
              <Link
                href="/resources"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D8CBB8] hover:border-[#9A6324] px-6 py-3 min-h-[46px] text-[13.5px] font-medium text-[#1F1A15] hover:text-[#9A6324] transition-colors"
              >
                All Certificates
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Process Grid */}
      <section className="py-14 sm:py-20 bg-[#FAF7F2] border-y border-[#E7DDD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeader eyebrow="QA Protocol" title="Batch Release Workflow" />
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {QA_STEPS.map((s) => (
              <div key={s.step} className="bg-white border border-[#E7DDD0] rounded-2xl p-6">
                <div className="flex items-center justify-between mb-5">
                  <s.icon className="w-5 h-5 text-[#9A6324]" />
                  <span className="font-display text-2xl font-semibold text-[#C6934B]">{s.step}</span>
                </div>
                <h3 className="text-[16px] font-semibold text-[#1F1A15]">{s.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#665B50]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Grid */}
      <section className="py-14 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeader
            eyebrow="Accreditations"
            title="Global Certifications & Standards"
            description="Audited compliance enabling frictionless customs clearance across Europe, North America, Asia-Pacific, and the Middle East."
          />
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CERTIFICATIONS.map((c) => (
              <div key={c.code} className="border border-[#E7DDD0] rounded-2xl p-6 bg-white hover:border-[#C6934B] transition-colors">
                <span className="inline-block rounded-full bg-[#FAF7F2] border border-[#E7DDD0] px-3.5 py-1 text-[12px] font-semibold text-[#9A6324]">
                  {c.code}
                </span>
                <h3 className="text-[17px] font-semibold text-[#1F1A15] mt-4">{c.title}</h3>
                <p className="text-[13.5px] leading-relaxed text-[#665B50] mt-2">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
