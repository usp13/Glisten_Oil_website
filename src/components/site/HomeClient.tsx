"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Truck,
  Globe2,
  Award,
  Flower2,
  FileText,
  CheckCircle2,
  Building2,
  FlaskConical,
  Beaker,
  Droplets,
  Paintbrush,
  Layers,
  Leaf as LeafIcon,
  Shirt,
  Zap,
  ChevronRight,
  Download,
} from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { ScrollVideoHero } from "@/components/landing/ScrollVideoHero";

export const AGRI_PRODUCTS = [
  {
    name: "Castor Oil Commercial",
    category: "Commercial",
    cas: "8001-79-4",
    hs: "1515.30",
    acidValue: "≤ 4.0 mg KOH/g",
    desc: "Industrial-grade castor oil for bulk manufacturing, lubricants, coatings, and polymers.",
    apps: "Coatings, polymers, industrial",
    img: "/agri/product-oil.jpg",
  },
  {
    name: "Castor Oil F.S.G",
    category: "F.S.G",
    cas: "8001-79-4",
    hs: "1515.30",
    acidValue: "≤ 2.0 mg KOH/g",
    desc: "First Special Grade with consistent clarity, high viscosity, and low moisture for export.",
    apps: "Chemical synthesis, lubricants",
    img: "/agri/product-oil.jpg",
  },
  {
    name: "Castor Oil P.P. (Pale Press)",
    category: "Pale Press",
    cas: "8001-79-4",
    hs: "1515.30",
    acidValue: "≤ 0.8 mg KOH/g",
    desc: "Low-color, low-acid pale pressed oil for cosmetics, clear coatings, and specialty inks.",
    apps: "Cosmetics, soaps, inks",
    img: "/agri/product-oil.jpg",
  },
];

const standards = ["ISO 9001", "FSSAI", "APEDA", "GACC", "REACH", "Kosher", "Halal", "USDA"];

const industries = [
  { name: "Pharmaceuticals", Icon: FlaskConical },
  { name: "Cosmetics & Personal Care", Icon: Flower2 },
  { name: "Lubricants", Icon: Droplets },
  { name: "Paints & Coatings", Icon: Paintbrush },
  { name: "Chemicals", Icon: Beaker },
  { name: "Plastics", Icon: Layers },
  { name: "Textiles", Icon: Shirt },
  { name: "Agriculture", Icon: LeafIcon },
  { name: "Biofuels", Icon: Zap },
];

const whyUs = [
  { title: "Premium Quality Products", desc: "Hand-picked sourcing, lab-verified for every shipment.", Icon: Award },
  { title: "Global Export Readiness", desc: "Prepared to serve buyers across Europe, Americas, Middle East & Asia.", Icon: Globe2 },
  { title: "Reliable Supply Chain", desc: "Direct producer relationships in Gujarat's castor belt.", Icon: Truck },
  { title: "Competitive Pricing", desc: "Transparent FOB, CIF and DDP pricing models.", Icon: Building2 },
  { title: "Customized Packaging", desc: "Flexi-tanks, ISO tanks, IBC drums, and retail packs.", Icon: Layers },
  { title: "Timely Dispatch", desc: "Coordinated port logistics via Mundra and Kandla.", Icon: Zap },
  { title: "Export Documentation", desc: "Full COA, COO, MSDS and customs paperwork support.", Icon: FileText },
  { title: "Long-Term Partnerships", desc: "Flexible order volumes and annual supply agreements.", Icon: ShieldCheck },
];

const steps = [
  { n: "01", t: "Inquiry Received", d: "Buyer submits specs, volume and destination port." },
  { n: "02", t: "Product Selection", d: "Match grade and packaging to end-use." },
  { n: "03", t: "Quotation", d: "FOB / CIF / DDP pricing with Incoterms." },
  { n: "04", t: "Order Confirmation", d: "Proforma invoice, LC or T/T terms agreed." },
  { n: "05", t: "Quality Inspection", d: "Independent COA and pre-shipment QC." },
  { n: "06", t: "Packaging", d: "Flexi-tank, ISO tank or drums as required." },
  { n: "07", t: "Shipment", d: "FCL/LCL booking with priority carriers." },
  { n: "08", t: "Delivery", d: "Port-to-port tracking + post-arrival support." },
];

export function HomeClient() {
  return (
    <>
      <ScrollVideoHero mobileFramesDir="/frames-mobile" />
      <Marquee />
      <About />
      <Products />
      <Industries />
      <WhyUs />
      <QualityAssurance />
      <ExportProcess />
      <Catalog />
      <ContactCTA />
    </>
  );
}

function Marquee() {
  return (
    <section className="border-y border-border bg-white py-8 overflow-hidden">
      <div className="container-x">
        <div className="flex items-center gap-3 mb-6">
          <div className="h-px flex-1 bg-border" />
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-muted-foreground text-center">
            Compliance &amp; Quality Standards
          </p>
          <div className="h-px flex-1 bg-border" />
        </div>
        <div className="flex flex-wrap justify-center gap-x-8 sm:gap-x-12 gap-y-4">
          {standards.map((p) => (
            <span key={p} className="text-navy/40 font-display text-xl sm:text-2xl tracking-tight">
              {p}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section
      className="py-20 lg:py-36 bg-cream relative"
      id="about"
      style={{ background: "color-mix(in oklab, var(--cream) 60%, white)" }}
    >
      <div className="container-x">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <img
                src="/agri/about.jpg"
                alt="Castor oil processing facility"
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
            </div>
          </Reveal>

          <div className="lg:col-span-7 lg:pl-8">
            <Reveal>
              <span className="eyebrow">About the Company</span>
              <h2 className="section-title mt-5 text-balance">
                Connecting global buyers to{" "}
                <span className="italic text-green-dark">reliable Indian supply chains.</span>
              </h2>
              <p className="mt-6 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
                Glisten International is an India-based agricultural export company specializing
                in the sourcing, trading, and export of premium-quality castor oil and related products.
                We pair regional Gujarat sourcing with international compliance — so every shipment lands
                on time, on spec, and on budget.
              </p>
            </Reveal>

            <Stagger className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
              {[
                "Export-Oriented Company",
                "Direct Gujarat Sourcing",
                "Quality Assurance",
                "Competitive Pricing",
                "Timely Dispatch",
                "Customer-Centric Approach",
              ].map((item) => (
                <StaggerItem key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green flex-shrink-0" />
                  <span className="text-navy font-medium">{item}</span>
                </StaggerItem>
              ))}
            </Stagger>

            <Reveal delay={0.2}>
              <Link href="/about" className="inline-flex items-center gap-2 mt-10 text-navy font-medium group">
                <span className="border-b border-gold pb-0.5">About Glisten International</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Products() {
  return (
    <section className="py-20 lg:py-36 bg-white" id="products">
      <div className="container-x">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 lg:mb-16">
          <Reveal className="max-w-2xl">
            <span className="eyebrow">Our Product Range</span>
            <h2 className="section-title mt-5 text-balance">
              Castor oil &amp; derivatives, engineered for{" "}
              <span className="italic text-green-dark">global industries.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <Link href="/products" className="btn-dark">
              View all products <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>

        <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {AGRI_PRODUCTS.map((p) => (
            <StaggerItem key={p.name}>
              <article className="group relative h-full bg-white border border-border rounded-xl overflow-hidden hover:border-green/50 hover:shadow-lg hover:shadow-navy/5 transition-all duration-300 flex flex-col">
                <div className="aspect-[4/3] overflow-hidden bg-secondary">
                  <img
                    src={p.img}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.16em] font-semibold">
                    <span className="text-green">{p.apps}</span>
                    <span className="text-muted-foreground">HS {p.hs}</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl text-navy leading-tight">{p.name}</h3>
                  <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed flex-1">{p.desc}</p>
                  <div className="mt-4 pt-3 border-t border-border/70 flex items-center justify-between text-xs text-muted-foreground">
                    <span>CAS {p.cas}</span>
                    <span className="font-medium text-navy">{p.acidValue}</span>
                  </div>
                  <div className="mt-4 pt-4 border-t border-border flex items-center justify-between text-sm">
                    <a
                      href="/catalog/glisten-international-corporate-brochure.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-navy font-medium hover:text-green transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5" /> Spec
                    </a>
                    <Link
                      href="/inquiry"
                      className="inline-flex items-center gap-1 text-green font-medium group/btn"
                    >
                      Inquiry{" "}
                      <ChevronRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Industries() {
  return (
    <section className="py-20 lg:py-32 bg-navy-dark text-white relative overflow-hidden">
      <div className="container-x relative">
        <Reveal className="max-w-3xl">
          <span className="eyebrow" style={{ color: "var(--gold-soft)" }}>
            Industries We Serve
          </span>
          <h2 className="font-display text-white text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.05] tracking-[-0.025em] mt-5 text-balance">
            One ingredient.{" "}
            <span className="italic text-gold-soft">Endless industrial applications.</span>
          </h2>
        </Reveal>

        <Stagger className="mt-14 lg:mt-16 grid grid-cols-2 sm:grid-cols-3 gap-px bg-white/10 border border-white/10 rounded-2xl overflow-hidden">
          {industries.map(({ name, Icon }) => (
            <StaggerItem key={name} className="bg-navy-dark group hover:bg-navy transition-colors duration-500">
              <div className="p-6 sm:p-8 lg:p-10 h-full flex flex-col gap-6 min-h-[160px] sm:min-h-[200px]">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-green/15 flex items-center justify-center group-hover:bg-green/25 transition-colors">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-gold-soft" strokeWidth={1.5} />
                </div>
                <div className="mt-auto">
                  <div className="font-display text-lg sm:text-xl text-white">{name}</div>
                  <div className="mt-2 inline-flex items-center gap-1 text-xs text-white/50 group-hover:text-gold-soft transition-colors">
                    Sector applications <ArrowUpRight className="w-3 h-3" />
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="py-20 lg:py-36 bg-white">
      <div className="container-x">
        <Reveal className="max-w-3xl mb-14 lg:mb-16">
          <span className="eyebrow">Why Choose Us</span>
          <h2 className="section-title mt-5 text-balance">
            Structured for reliable{" "}
            <span className="italic text-green-dark">international procurement.</span>
          </h2>
        </Reveal>

        <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {whyUs.map(({ title, desc, Icon }) => (
            <StaggerItem key={title}>
              <div className="group h-full p-7 rounded-2xl border border-border hover:border-green hover:bg-green/[0.02] transition-all duration-500 relative overflow-hidden">
                <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <Icon className="w-7 h-7 text-green relative" strokeWidth={1.5} />
                <h3 className="font-display text-lg text-navy mt-5 relative">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed relative">{desc}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function QualityAssurance() {
  return (
    <section className="py-20 lg:py-36 bg-white">
      <div className="container-x">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal className="lg:col-span-6 order-2 lg:order-1">
            <span className="eyebrow">Quality Assurance</span>
            <h2 className="section-title mt-5 text-balance">
              Every batch, <span className="italic text-green-dark">independently verified.</span>
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Quality isn&apos;t a checkpoint — it&apos;s the protocol. From farm-gate moisture testing to
              container-load COA, our compliance stack is built to clear the strictest pharmacopeia
              and REACH standards.
            </p>

            <div className="mt-10 space-y-3">
              {[
                { t: "Quality Tested Products", d: "FFA, moisture, color, viscosity, density" },
                { t: "International Export Standards", d: "USP, BP, EP, IP pharmacopeia compliance" },
                { t: "Batch-wise Inspection", d: "Pre-shipment sampling at port" },
                { t: "Sustainable Sourcing", d: "Direct farmer programs in Gujarat" },
                { t: "Traceable Supply Chain", d: "Lot-level traceability from farm to FOB" },
              ].map((q, i) => (
                <Reveal key={q.t} delay={i * 0.06}>
                  <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-secondary transition-colors">
                    <div className="w-9 h-9 rounded-lg bg-green/10 flex items-center justify-center flex-shrink-0">
                      <ShieldCheck className="w-4 h-4 text-green" />
                    </div>
                    <div>
                      <div className="font-medium text-navy">{q.t}</div>
                      <div className="text-sm text-muted-foreground">{q.d}</div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-6 order-1 lg:order-2">
            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden">
                <img
                  src="/agri/quality.jpg"
                  alt="Quality control laboratory"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-6 bg-navy text-white p-6 rounded-2xl shadow-2xl sm:max-w-[260px]">
                <div className="text-xs uppercase tracking-[0.18em] text-gold-soft">Lab Verified</div>
                <div className="mt-2 font-display text-2xl">100% batch QC</div>
                <div className="mt-1 text-sm text-white/65">before every shipment</div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ExportProcess() {
  return (
    <section
      className="py-20 lg:py-36 bg-cream"
      style={{ background: "color-mix(in oklab, var(--cream) 60%, white)" }}
    >
      <div className="container-x">
        <Reveal className="max-w-3xl mb-14 lg:mb-16">
          <span className="eyebrow">Export Process</span>
          <h2 className="section-title mt-5 text-balance">
            From initial inquiry{" "}
            <span className="italic text-green-dark">to port dispatch.</span>
          </h2>
        </Reveal>

        <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-border rounded-2xl overflow-hidden border border-border">
          {steps.map((s) => (
            <StaggerItem key={s.n} className="bg-white p-8 group hover:bg-navy transition-colors duration-500">
              <div className="font-display text-5xl text-green/20 group-hover:text-gold-soft transition-colors">
                {s.n}
              </div>
              <div className="mt-6 font-display text-xl text-navy group-hover:text-white transition-colors">
                {s.t}
              </div>
              <div className="mt-2 text-sm text-muted-foreground group-hover:text-white/65 transition-colors">
                {s.d}
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Catalog() {
  return (
    <section
      className="py-20 lg:py-24 bg-cream"
      style={{ background: "color-mix(in oklab, var(--cream) 60%, white)" }}
    >
      <div className="container-x">
        <Reveal>
          <div className="relative bg-navy-dark text-white rounded-2xl overflow-hidden p-8 sm:p-10 lg:p-14 grid lg:grid-cols-2 gap-10 items-center border border-white/10">
            <div className="relative">
              <span className="eyebrow" style={{ color: "var(--gold-soft)" }}>
                Product Catalog
              </span>
              <h2 className="font-display text-white text-3xl sm:text-4xl lg:text-5xl mt-5 leading-tight">
                Download the full <span className="italic text-gold-soft">product brochure.</span>
              </h2>
              <p className="mt-5 text-white/65 max-w-lg">
                Complete grade-wise specifications, packaging options, application notes and trade
                documentation in one PDF.
              </p>
            </div>
            <div className="relative flex flex-wrap gap-3 lg:justify-end">
              <a
                href="/catalog/glisten-international-corporate-brochure.pdf"
                download
                className="btn-primary"
              >
                <Download className="w-4 h-4" /> Download Catalog (PDF)
              </a>
              <a
                href="/api/documents/tds-fsg-castor-oil"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <FileText className="w-4 h-4" /> Specification Sheet
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ContactCTA() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="container-x">
        <Reveal className="text-center max-w-3xl mx-auto">
          <span className="eyebrow mx-auto justify-center">Start a Conversation</span>
          <h2 className="section-title mt-5 text-balance">
            Ready to source castor oil from a partner you can trust?
          </h2>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/inquiry" className="btn-primary">
              Send Inquiry <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/contact" className="btn-dark">
              Contact Us
            </Link>
          </div>
          <div className="mt-12 relative aspect-[21/9] rounded-2xl overflow-hidden">
            <img
              src="/agri/export.jpg"
              alt="Cargo shipping"
              className="w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/40 to-transparent" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
