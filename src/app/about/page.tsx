import type { Metadata } from "next";
import { Award, Globe2, Heart, Target, Eye, Sparkles } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/site/Reveal";
import { PageHero, CTABanner } from "@/components/site/SharedSections";

export const metadata: Metadata = {
  title: "About",
  description:
    "Glisten International is an India-based agricultural export company specializing in premium castor oil and derivatives for global buyers.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={
          <>
            From Gujarat&apos;s castor belt to{" "}
            <em className="text-gold-soft not-italic font-display italic">global markets.</em>
          </>
        }
        sub="An export-oriented company built on trust, traceability and a singular focus on castor oil and its derivatives."
      />

      <section className="py-20 lg:py-28 bg-white">
        <div className="container-x grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal className="lg:col-span-6">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden">
              <img
                src="/agri/about.jpg"
                alt="Processing facility"
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          </Reveal>
          <div className="lg:col-span-6 space-y-8">
            <Reveal>
              <span className="eyebrow">Our Story</span>
              <h2 className="section-title mt-5 text-balance">
                A specialist house, not a generalist trader.
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                Glisten International was founded with a clear mandate: deliver premium-quality
                castor oil and derivatives to international industrial buyers with the consistency,
                compliance and care of a dedicated specialist. We focus on one crop and do it
                exceptionally well.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Headquartered in Gujarat — the heart of India&apos;s castor production — we work directly
                with regional growers and certified crushing units to give our buyers a dependable,
                audit-friendly supply chain.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section
        className="py-20 lg:py-28 bg-cream"
        style={{ background: "color-mix(in oklab, var(--cream) 60%, white)" }}
      >
        <div className="container-x grid md:grid-cols-3 gap-6">
          {[
            {
              Icon: Target,
              t: "Mission",
              d: "To be a reliable castor oil export partner for global industries — measured by long-term repeat relationships, not one-off transactions.",
            },
            {
              Icon: Eye,
              t: "Vision",
              d: "A globally recognized Indian export house known for specialty quality, compliance, and transparent buyer partnerships.",
            },
            {
              Icon: Heart,
              t: "Values",
              d: "Integrity in every contract. Transparency in every shipment. Excellence in every batch we ship out of India.",
            },
          ].map((v, i) => (
            <Reveal key={v.t} delay={i * 0.1}>
              <div className="bg-white p-8 lg:p-10 rounded-3xl h-full border border-border">
                <v.Icon className="w-8 h-8 text-green" strokeWidth={1.5} />
                <h3 className="font-display text-2xl text-navy mt-6">{v.t}</h3>
                <p className="mt-4 text-muted-foreground leading-relaxed">{v.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-navy-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_30%_30%,color-mix(in_oklab,var(--green)_40%,transparent),transparent_50%)]" />
        <div className="container-x relative">
          <Reveal className="max-w-2xl">
            <span className="eyebrow" style={{ color: "var(--gold-soft)" }}>
              What Sets Us Apart
            </span>
            <h2 className="font-display text-white text-3xl sm:text-4xl lg:text-5xl mt-5 leading-tight">
              Built around six pillars that <span className="italic text-gold-soft">define us.</span>
            </h2>
          </Reveal>
          <Stagger className="mt-14 lg:mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 rounded-2xl overflow-hidden border border-white/10">
            {[
              { Icon: Globe2, t: "Export-Oriented Company", d: "Built from day one around international trade standards." },
              { Icon: Award, t: "Direct Gujarat Sourcing", d: "Working directly in India's leading castor-producing belt." },
              { Icon: Sparkles, t: "Quality Assurance", d: "Pharmacopeia-grade testing verified at batch level." },
              { Icon: Target, t: "Competitive Pricing", d: "Direct-from-source advantage with transparent Incoterms." },
              { Icon: Heart, t: "Timely Dispatch", d: "Coordinated shipping through Mundra and Kandla ports." },
              { Icon: Eye, t: "Customer-Centric", d: "Responsive, dedicated support for every inquiry." },
            ].map(({ Icon, t, d }) => (
              <StaggerItem key={t} className="bg-navy-dark hover:bg-navy transition-colors p-8 min-h-[180px]">
                <Icon className="w-6 h-6 text-gold-soft" strokeWidth={1.5} />
                <div className="font-display text-lg text-white mt-5">{t}</div>
                <div className="mt-2 text-sm text-white/60">{d}</div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CTABanner image="/agri/export.jpg" />
    </>
  );
}
