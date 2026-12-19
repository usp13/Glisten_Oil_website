import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/SectionHeader";
import { INDUSTRIES } from "@/data/company";

export const metadata: Metadata = {
  title: "Industries & Applications",
  description:
    "Discover how Glisten International castor oil grades serve cosmetics, pharmaceuticals, industrial lubricants, coatings, and regenerative agriculture.",
};

export default function IndustriesPage() {
  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Industries & Applications"
        title="One Botanical Chemistry. Five Global Sectors."
        description="Castor oil's unique 88%+ ricinoleic acid backbone delivers unmatched lubricity, polarity, and oxidative stability across demanding industrial and consumer applications."
      />

      <section className="py-12 sm:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-14 sm:space-y-20">
          {INDUSTRIES.map((industry, index) => {
            const reversed = index % 2 === 1;
            return (
              <div
                key={industry.id}
                id={industry.id}
                className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-16 items-center pb-12 sm:pb-16 border-b border-[#E7DDD0] last:border-b-0 last:pb-0"
              >
                <div className={`lg:col-span-6 ${reversed ? "lg:order-2" : ""}`}>
                  <div className="rounded-2xl overflow-hidden border border-[#E7DDD0] bg-[#FAF7F2] aspect-[4/3]">
                    <img
                      src={industry.image}
                      alt={industry.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-6 space-y-5 ${reversed ? "lg:order-1" : ""}`}>
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A6324]">
                    Sector 0{index + 1}
                  </span>
                  <h2 className="font-display text-4xl font-medium text-[#1F1A15] leading-[1.08]">
                    {industry.title}
                  </h2>
                  <p className="text-[15px] leading-relaxed text-[#665B50]">{industry.summary}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="bg-[#FAF7F2] border border-[#E7DDD0] rounded-xl p-4">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9A6324] mb-3">
                        Typical Uses
                      </p>
                      <ul className="space-y-2 text-[13px] text-[#4D4339]">
                        {industry.applications.map((app) => (
                          <li key={app} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#9A6324] mt-0.5 shrink-0" />
                            <span>{app}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-white border border-[#E7DDD0] rounded-xl p-4">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9A6324] mb-3">
                        Recommended Grades
                      </p>
                      <ul className="space-y-2 text-[13px] font-medium text-[#1F1A15]">
                        {industry.recommendedGrades.map((grade) => (
                          <li key={grade} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#9A6324] mt-2 shrink-0" />
                            <span>{grade}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap gap-3">
                    <Link
                      href="/products"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#9A6324] hover:bg-[#744716] text-white px-6 py-3 min-h-[44px] text-[13px] font-medium transition-colors"
                    >
                      Explore Grades <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      href="/quote"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D8CBB8] hover:border-[#9A6324] px-6 py-3 min-h-[44px] text-[13px] font-medium text-[#1F1A15] hover:text-[#9A6324] transition-colors"
                    >
                      Request Application Sample
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
