import type { Metadata } from "next";
import { ShieldCheck, BadgeCheck, FlaskConical, Leaf, Search, FileCheck } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/site/Reveal";
import { PageHero, CTABanner } from "@/components/site/SharedSections";

export const metadata: Metadata = {
  title: "Certifications & Quality Assurance",
  description:
    "ISO, FSSAI, APEDA, REACH and pharmacopeia-grade compliance for every batch of castor oil exported.",
};

const certs = [
  { Icon: ShieldCheck, t: "Quality Tested Products", d: "FFA, moisture, color, viscosity and density tested for every batch." },
  { Icon: BadgeCheck, t: "International Export Standards", d: "USP, BP, EP, IP pharmacopeia and REACH compliance." },
  { Icon: Search, t: "Batch-wise Inspection", d: "Pre-shipment QC sampling and third-party verification at port." },
  { Icon: Leaf, t: "Sustainable Sourcing", d: "Direct farmer engagement programs in Gujarat's castor belt." },
  { Icon: FileCheck, t: "Traceable Supply Chain", d: "Lot-level traceability from farm gate to FOB shipment." },
  { Icon: FlaskConical, t: "Lab-Verified Documentation", d: "COA, COO, MSDS and customs paperwork with every shipment." },
];

const standards = [
  "ISO 9001:2015",
  "FSSAI Licensed",
  "APEDA Registered",
  "GACC Approved",
  "REACH Compliant",
  "Kosher Certified",
  "Halal Certified",
  "USDA Listed",
];

export default function CertificationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Certifications & Quality"
        title={
          <>
            Compliance built for the world&apos;s{" "}
            <em className="not-italic font-display italic text-gold-soft">strictest buyers.</em>
          </>
        }
        sub="From farm to FOB, every step is audited — so your inbound team never has to chase paperwork."
      />

      <section className="py-20 lg:py-28 bg-white">
        <div className="container-x grid lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden">
              <img
                src="/agri/quality.jpg"
                alt="Quality control laboratory"
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal>
              <span className="eyebrow">What We Test</span>
              <h2 className="section-title mt-5 text-balance">
                Six layers of quality, baked into every shipment.
              </h2>
            </Reveal>
            <Stagger className="mt-12 space-y-4">
              {certs.map(({ Icon, t, d }) => (
                <StaggerItem key={t}>
                  <div className="flex gap-5 p-6 rounded-2xl border border-border hover:border-green transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-green/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-green" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="font-display text-xl text-navy">{t}</h3>
                      <p className="mt-1 text-muted-foreground">{d}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      <section
        className="py-20 bg-cream"
        style={{ background: "color-mix(in oklab, var(--cream) 60%, white)" }}
      >
        <div className="container-x">
          <Reveal className="text-center">
            <span className="eyebrow mx-auto justify-center">Recognized Standards</span>
            <h2 className="section-title mt-5">Built to global quality benchmarks.</h2>
          </Reveal>
          <Stagger className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {standards.map((s) => (
              <StaggerItem key={s}>
                <div className="aspect-square bg-white rounded-2xl border border-border flex items-center justify-center p-6 text-center hover:border-gold transition-colors">
                  <div>
                    <BadgeCheck className="w-7 h-7 text-gold mx-auto" strokeWidth={1.5} />
                    <div className="mt-3 font-display text-navy">{s}</div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CTABanner image="/agri/quality.jpg" />
    </>
  );
}
