import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Clock, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/SectionHeader";
import { ContactFormClient } from "@/components/ContactFormClient";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Connect with Glisten International's Gujarat manufacturing facility and global export desk.",
};

export default function ContactPage() {
  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Contact Us"
        title="Speak Directly With Our Export Desk"
        description="Whether you need technical guidance, lab evaluation samples, or partnership terms, our specialists respond within one business day."
      />

      <section className="py-12 sm:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-[#E7DDD0] rounded-2xl p-6 bg-[#FAF7F2] space-y-4">
              <h2 className="text-[16px] font-semibold text-[#1F1A15] flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#9A6324]" /> Manufacturing Plant
              </h2>
              <p className="text-[14px] leading-relaxed text-[#4D4339]">{COMPANY.hqAddress}</p>
            </div>

            <div className="border border-[#E7DDD0] rounded-2xl p-6 bg-white space-y-4">
              <h2 className="text-[16px] font-semibold text-[#1F1A15] flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#9A6324]" /> Export Corporate Office
              </h2>
              <p className="text-[14px] leading-relaxed text-[#4D4339]">{COMPANY.officeAddress}</p>
            </div>

            <div className="border border-[#E7DDD0] rounded-2xl p-6 bg-white space-y-4 text-[14px] text-[#4D4339]">
              <p className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#9A6324] shrink-0" />
                <a href={`mailto:${COMPANY.email}`} className="hover:text-[#9A6324]">{COMPANY.email}</a>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#9A6324] shrink-0" />
                <a href={`tel:${COMPANY.phoneHref}`} className="hover:text-[#9A6324] transition-colors">
                  {COMPANY.phone} (Call)
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#9A6324] shrink-0" />
                <a
                  href={`https://wa.me/${COMPANY.whatsappHref}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#9A6324] transition-colors"
                >
                  {COMPANY.whatsapp} (WhatsApp Export Desk)
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Instagram className="w-4 h-4 text-[#9A6324] shrink-0" />
                <a
                  href={COMPANY.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#9A6324] transition-colors"
                >
                  {COMPANY.instagramHandle} (Instagram)
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#9A6324] shrink-0" />
                <span>Mon – Sat, 9:00 AM – 6:30 PM IST (UTC +5:30)</span>
              </p>
            </div>

            <div className="border border-[#E7DDD0] bg-[#FAF7F2] rounded-2xl p-6">
              <p className="text-[13.5px] font-medium text-[#1F1A15]">Looking for a multi-product FOB / CIF quotation?</p>
              <Link href="/quote" className="mt-2 inline-block text-[13.5px] font-semibold text-[#9A6324] hover:text-[#744716]">
                Use our interactive RFQ Quote Builder →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactFormClient />
          </div>
        </div>
      </section>
    </div>
  );
}
