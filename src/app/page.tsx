import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, FileDown, Globe2, Sprout } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { CERTIFICATIONS, COMPANY, INDUSTRIES } from "@/data/company";
import { SectionHeader } from "@/components/SectionHeader";
import { AddToQuoteButton } from "@/components/AddToQuoteButton";

export default function HomePage() {
  const featured = PRODUCTS.filter((p) => p.featured);

  return (
    <div className="bg-white">
      {/* HERO */}
      <section className="relative overflow-hidden bg-white border-b border-[#E7DDD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
          <div className="lg:col-span-6 relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E7DDD0] bg-[#FAF7F2] px-3.5 sm:px-4 py-1.5 mb-5 sm:mb-7">
              <span className="w-1.5 h-1.5 rounded-full bg-[#9A6324] shrink-0" />
              <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#744716]">
                Export-Grade Castor Oil &amp; Derivatives
              </span>
            </div>

            <h1 className="font-display text-[40px] sm:text-5xl lg:text-[68px] font-medium tracking-tight text-[#1F1A15] leading-[1.04]">
              Pure Golden Oil. <br />
              <span className="text-[#9A6324] italic">Global Industrial</span> Standard.
            </h1>

            <p className="mt-4 sm:mt-6 text-[14.5px] sm:text-[16px] leading-relaxed text-[#665B50] max-w-xl">
              Glisten International refines and exports First Special Grade, Pale Pressed, Cold Pressed Virgin, and
              BP/USP/EP Castor Oils from Gujarat, India—serving formulators in 35+ countries with certified batch purity.
            </p>

            <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#9A6324] hover:bg-[#744716] text-white px-7 py-3.5 min-h-[48px] text-[14px] font-medium tracking-wide transition-colors shadow-sm"
              >
                Request Bulk Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D8CBB8] hover:border-[#9A6324] hover:text-[#9A6324] bg-white text-[#1F1A15] px-7 py-3.5 min-h-[48px] text-[14px] font-medium transition-colors"
              >
                Explore Product Grades
              </Link>
            </div>

            <div className="mt-7 sm:mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] sm:text-[12.5px] text-[#665B50]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#9A6324]" /> ISO 9001 &amp; GMP
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#9A6324]" /> REACH Registered
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#9A6324]" /> FOB Mundra / CIF Global
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden border border-[#EFE6D8] bg-[#FAF7F2] aspect-[4/3] sm:aspect-[16/11] shadow-[0_28px_70px_-30px_rgba(116,71,22,0.22)]">
              <img
                src="/images/hero-castor-oil.jpg"
                alt="Golden-brown castor oil pouring into clear glass laboratory vessel"
                width={1200}
                height={675}
                fetchPriority="high"
                decoding="sync"
                className="w-full h-full object-cover object-right"
              />
            </div>
          </div>
        </div>
      </section>

      {/* STATS RIBBON */}
      <section className="bg-[#FAF7F2] border-b border-[#E7DDD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10 grid grid-cols-2 lg:grid-cols-4 gap-y-7 gap-x-4 sm:gap-8">
          {COMPANY.stats.map((stat) => (
            <div key={stat.label} className="text-center lg:text-left lg:border-l lg:first:border-l-0 lg:border-[#E7DDD0] lg:pl-8 lg:first:pl-0">
              <p className="font-display text-[32px] sm:text-4xl lg:text-[44px] font-semibold text-[#9A6324] leading-none">
                {stat.value}
              </p>
              <p className="mt-2 text-[11px] sm:text-[12.5px] font-medium uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#665B50]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-14 sm:py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeader
            eyebrow="Signature Portfolio"
            title="Core Castor Oil Grades"
            description="Engineered for pharmaceutical compliance, cosmetic elegance, and heavy industrial reliability—available in drums, IBC totes, flexitanks, and ISO tanks."
            action={
              <Link
                href="/products"
                className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#9A6324] hover:text-[#744716] transition-colors"
              >
                View All {PRODUCTS.length} Grades
                <ArrowRight className="w-4 h-4" />
              </Link>
            }
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((product) => (
              <div
                key={product.slug}
                className="group bg-white border border-[#E7DDD0] rounded-2xl overflow-hidden flex flex-col hover:border-[#C6934B] transition-all hover:shadow-[0_18px_45px_-22px_rgba(116,71,22,0.2)]"
              >
                <Link href={`/products/${product.slug}`} className="block aspect-[4/3] overflow-hidden bg-[#FAF7F2]">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#9A6324]">
                    <span>{product.category}</span>
                    <span className="text-[#665B50] font-medium">HS {product.hsCode}</span>
                  </div>
                  <Link href={`/products/${product.slug}`} className="mt-2.5 block">
                    <h3 className="text-[16.5px] font-semibold text-[#1F1A15] group-hover:text-[#9A6324] transition-colors leading-snug">
                      {product.shortName}
                    </h3>
                  </Link>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#665B50] flex-1">{product.tagline}</p>

                  <div className="mt-5 pt-4 border-t border-[#F3ECE1] flex items-center justify-between gap-2">
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#1F1A15] hover:text-[#9A6324]"
                    >
                      Specs <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                    <AddToQuoteButton
                      slug={product.slug}
                      name={product.name}
                      defaultPackaging={product.packagingOptions[0]}
                      variant="compact"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ORIGIN SPLIT SECTION */}
      <section className="py-14 sm:py-20 lg:py-24 bg-[#FAF7F2] border-y border-[#E7DDD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-[#E7DDD0] bg-white aspect-[4/3]">
              <img
                src="/images/castor-seeds-harvest.jpg"
                alt="Natural speckled castor beans and golden castor oil on white ceramic"
                width={900}
                height={675}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9A6324] mb-3">
              Farm-to-Port Heritage
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-medium tracking-tight text-[#1F1A15] leading-[1.08]">
              Harvested in Gujarat. <br /> Refined for the World.
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-[#665B50]">
              Located in India&apos;s premier castor-growing belt, Glisten International partners directly with
              regional farming cooperatives to ensure high oil yield, consistent ricinoleic acid profiles, and
              complete lot traceability from seed intake to Mundra port loading.
            </p>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white border border-[#E7DDD0] rounded-xl p-4">
                <Sprout className="w-5 h-5 text-[#9A6324] mb-2" />
                <p className="text-[14px] font-semibold text-[#1F1A15]">Zero-Waste Processing</p>
                <p className="text-[12.5px] text-[#665B50] mt-1">100% of de-oiled cake repurposed as organic fertilizer.</p>
              </div>
              <div className="bg-white border border-[#E7DDD0] rounded-xl p-4">
                <Globe2 className="w-5 h-5 text-[#9A6324] mb-2" />
                <p className="text-[14px] font-semibold text-[#1F1A15]">Seamless Documentation</p>
                <p className="text-[12.5px] text-[#665B50] mt-1">COA, MSDS, Phytosanitary &amp; COO prepared pre-shipment.</p>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-6">
              <Link href="/about" className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#9A6324] hover:text-[#744716]">
                Our Story <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/sustainability" className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#1F1A15] hover:text-[#9A6324]">
                Sustainability Practices <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="py-14 sm:py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeader
            eyebrow="Applications"
            title="Industries We Supply"
            description="Tailored viscosity, color, and hydroxyl specifications engineered around each sector's formulation standards."
            action={
              <Link href="/industries" className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#9A6324] hover:text-[#744716]">
                Explore All Sectors <ArrowRight className="w-4 h-4" />
              </Link>
            }
          />
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES.slice(0, 3).map((ind) => (
              <Link
                key={ind.id}
                href={`/industries#${ind.id}`}
                className="group border border-[#E7DDD0] rounded-2xl overflow-hidden bg-white hover:border-[#C6934B] transition-colors flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#FAF7F2]">
                  <img
                    src={ind.image}
                    alt={ind.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-[18px] font-semibold text-[#1F1A15] group-hover:text-[#9A6324] transition-colors">
                    {ind.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#665B50] flex-1">{ind.summary}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#9A6324]">
                    View Recommended Grades <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* QUALITY & CERTIFICATIONS */}
      <section className="py-14 sm:py-20 lg:py-24 bg-[#FAF7F2] border-y border-[#E7DDD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9A6324] mb-3">
              Laboratory &amp; Compliance
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-medium tracking-tight text-[#1F1A15] leading-[1.08]">
              Verified Purity in Every Consignment
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#665B50]">
              Our in-house analytical lab verifies acid value, moisture, Lovibond color, peroxide index, and GC-FID
              fatty-acid composition before release—ensuring zero surprises at destination customs.
            </p>

            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-3">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.code} className="bg-white border border-[#E7DDD0] rounded-xl px-4 py-3.5">
                  <p className="text-[13px] font-semibold text-[#9A6324]">{cert.code}</p>
                  <p className="text-[11.5px] text-[#665B50] mt-0.5 leading-snug">{cert.title}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/quality"
                className="inline-flex items-center gap-2 rounded-full bg-[#9A6324] hover:bg-[#744716] text-white px-6 py-3 text-[13.5px] font-medium transition-colors"
              >
                Quality Process
              </Link>
              <Link
                href="/resources"
                className="inline-flex items-center gap-2 rounded-full border border-[#D8CBB8] hover:border-[#9A6324] bg-white px-6 py-3 text-[13.5px] font-medium text-[#1F1A15] hover:text-[#9A6324] transition-colors"
              >
                <FileDown className="w-4 h-4" /> Download TDS / MSDS
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="rounded-2xl overflow-hidden border border-[#E7DDD0] bg-white aspect-[4/3]">
              <img
                src="/images/lab-quality.jpg"
                alt="Glisten International quality testing laboratory with golden castor oil samples"
                width={900}
                height={675}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* EXPORT CTA */}
      <section className="py-14 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="rounded-2xl sm:rounded-3xl bg-[#3B2816] text-white p-7 sm:p-12 lg:p-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-7 sm:gap-10 relative overflow-hidden">
            <div className="max-w-2xl relative z-10">
              <p className="text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] sm:tracking-[0.26em] text-[#DFB271] mb-3">
                B2B Export Partnerships
              </p>
              <h2 className="font-display text-[30px] sm:text-4xl lg:text-5xl font-medium leading-[1.08]">
                Ready to source bulk castor oil with transparent export pricing?
              </h2>
              <p className="mt-4 text-[14px] sm:text-[15px] text-[#E6D9C7] leading-relaxed">
                Share your target grade, packaging format (Drums, IBC, Flexitank, ISO Tank), and destination port. Our
                export desk delivers formal quotations and sample dispatch schedules within 24 hours.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0 w-full lg:w-auto relative z-10">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C6934B] hover:bg-[#B27E35] text-white px-7 py-3.5 min-h-[48px] text-[14px] font-medium transition-colors"
              >
                Build an RFQ Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/packaging"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 hover:border-white/60 text-white px-7 py-3.5 min-h-[48px] text-[14px] font-medium transition-colors"
              >
                View Packaging Specs
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
