import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import { PageHero, SectionHeader } from "@/components/SectionHeader";
import { GlobalMapClient } from "@/components/GlobalMapClient";
import { TRADE_SHOWS } from "@/data/company";

export const metadata: Metadata = {
  title: "Global Presence & Export Markets",
  description:
    "Explore Glisten International's export footprint across 35+ countries, transit times, key destination ports, and upcoming trade exhibitions.",
};

export default function GlobalPresencePage() {
  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Global Presence"
        title="Supplying 35+ Countries Across Five Continents"
        description="Direct weekly vessel departures from Mundra and Kandla ports connect Gujarat's finest castor oil grades with industrial hubs worldwide."
      />

      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <GlobalMapClient />
        </div>
      </section>

      {/* Trade shows */}
      <section className="py-14 sm:py-20 bg-[#FAF7F2] border-y border-[#E7DDD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeader
            eyebrow="Exhibitions"
            title="Meet Us at Upcoming Trade Shows"
            description="Book a private consultation with our export leadership to review grades, pricing structures, and annual supply agreements."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TRADE_SHOWS.map((show) => (
              <div key={show.name} className="bg-white border border-[#E7DDD0] rounded-2xl p-6 space-y-3">
                <p className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#9A6324]">
                  <Calendar className="w-3.5 h-3.5" /> {show.date}
                </p>
                <h3 className="text-[17px] font-semibold text-[#1F1A15] leading-snug">{show.name}</h3>
                <p className="text-[13px] text-[#665B50] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#9A6324] shrink-0" /> {show.location}
                </p>
                <p className="text-[12px] font-medium text-[#744716] pt-2 border-t border-[#F3ECE1]">{show.booth}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Distributor Inquiry */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-[30px] sm:text-4xl font-medium text-[#1F1A15]">
              Interested in representing Glisten International in your region?
            </h3>
            <p className="text-[14.5px] text-[#665B50] mt-2">
              We partner with qualified chemical and cosmetic raw-material distributors globally.
            </p>
          </div>
          <Link
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#9A6324] hover:bg-[#744716] text-white px-7 py-3.5 min-h-[48px] text-[14px] font-medium transition-colors shrink-0"
          >
            Distributor Inquiry <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
