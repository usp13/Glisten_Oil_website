import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Droplets, Leaf, Recycle, Users } from "lucide-react";
import { PageHero, SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Sustainability & Sourcing",
  description:
    "How Glisten International ensures ethical smallholder farmer partnerships, drought-resilient castor sourcing, and zero-waste manufacturing.",
};

const IMPACT_METRICS = [
  { value: "1,800+", label: "Partner Farming Families" },
  { value: "100%", label: "Zero-Waste Meal Utilization" },
  { value: "62%", label: "Process Water Recycled" },
  { value: "Non-GMO", label: "Traceable Seed Heritage" },
];

export default function SustainabilityPage() {
  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Sustainability & Sourcing"
        title="Renewable Chemistry Starts in Healthy Soil."
        description="Castor is a remarkably drought-tolerant, non-food crop that thrives on semi-arid land without displacing food staples—powering a truly circular bio-economy."
      />

      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-[#E7DDD0] aspect-[4/3] sm:aspect-[16/7] bg-[#FAF7F2]">
            <img
              src="/images/sustainability-farm.jpg"
              alt="Sunlit organic castor farm in Gujarat"
              width={1120}
              height={630}
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="mt-8 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
            {IMPACT_METRICS.map((m) => (
              <div key={m.label} className="bg-[#FAF7F2] border border-[#E7DDD0] rounded-2xl p-4 sm:p-6 text-center">
                <p className="font-display text-[30px] sm:text-4xl font-semibold text-[#9A6324] leading-none">{m.value}</p>
                <p className="text-[11.5px] sm:text-[12.5px] font-medium text-[#665B50] mt-2">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[#FAF7F2] border-y border-[#E7DDD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeader
            eyebrow="Responsible Supply Chain"
            title="Four Commitments Across Every Harvest"
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                icon: Users,
                title: "Direct Smallholder Partnerships",
                desc: "We source directly from audited grower groups across Banaskantha and Mehsana districts in Gujarat, ensuring fair mandi-benchmarked payouts, agronomy workshops, and transparent weighing.",
              },
              {
                icon: Recycle,
                title: "Zero-Waste Circular Processing",
                desc: "Every kilogram of seed generates high-value oil plus nutrient-rich de-oiled castor cake, which returns to soil as slow-release organic fertilizer instead of becoming landfill waste.",
              },
              {
                icon: Droplets,
                title: "Water & Thermal Efficiency",
                desc: "Closed-loop condensate recovery and heat-exchanger integration recycle 62% of process cooling water while reducing steam fuel consumption year over year.",
              },
              {
                icon: Leaf,
                title: "Bio-Based Alternative to Petrochemicals",
                desc: "Our high-ricinoleic oil and 12-HSA derivatives help global formulators replace fossil-derived lubricants, polyols, and solvents with biodegradable plant chemistry.",
              },
            ].map((item) => (
              <div key={item.title} className="bg-white border border-[#E7DDD0] rounded-2xl p-8 space-y-3">
                <div className="w-11 h-11 rounded-full bg-[#FAF7F2] border border-[#E7DDD0] flex items-center justify-center text-[#9A6324]">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="text-[19px] font-semibold text-[#1F1A15]">{item.title}</h3>
                <p className="text-[14.5px] leading-relaxed text-[#665B50]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-[30px] sm:text-4xl font-medium text-[#1F1A15]">
              Interested in organic or traceable supply programs?
            </h3>
            <p className="text-[14.5px] text-[#665B50] mt-2">
              Request certified USDA / NPOP Organic lot documentation and sustainability declarations.
            </p>
          </div>
          <Link
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#9A6324] hover:bg-[#744716] text-white px-7 py-3.5 min-h-[48px] text-[14px] font-medium transition-colors shrink-0"
          >
            Connect With Sourcing Team <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
