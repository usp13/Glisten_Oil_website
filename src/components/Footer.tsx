import Link from "next/link";
import { COMPANY } from "@/data/company";
import { ArrowUpRight, Instagram, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#FAF7F2] border-t border-[#E7DDD0] text-[#1F1A15] pb-20 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-md overflow-hidden bg-white border border-[#E7DDD0] flex items-center justify-center">
                <img
                  src="/images/glisten-logo.jpeg"
                  alt="Glisten International"
                  width={56}
                  height={56}
                  loading="lazy"
                  decoding="async"
                  className="w-14 h-14 object-contain mix-blend-multiply scale-110"
                />
              </div>
              <div>
                <p className="text-[15px] font-semibold tracking-[0.18em]">GLISTEN</p>
                <p className="text-[10px] font-medium tracking-[0.26em] text-[#9A6324] uppercase mt-0.5">
                  International
                </p>
              </div>
            </div>
            <p className="text-[14px] leading-relaxed text-[#665B50] max-w-sm">
              Trusted Indian processor and bulk exporter of industrial, cosmetic, and pharmacopoeia-grade castor oils
              and specialty derivatives shipped to 35+ countries worldwide.
            </p>
            <div className="space-y-2.5 text-[13px] text-[#4D4339] pt-1">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#9A6324] shrink-0 mt-0.5" />
                <span>{COMPANY.hqAddress}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#9A6324] shrink-0" />
                <a href={`mailto:${COMPANY.email}`} className="hover:text-[#9A6324] transition-colors">
                  {COMPANY.email}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#9A6324] shrink-0" />
                <a href={`tel:${COMPANY.phoneHref}`} className="hover:text-[#9A6324] transition-colors">
                  {COMPANY.phone}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Instagram className="w-4 h-4 text-[#9A6324] shrink-0" />
                <a
                  href={COMPANY.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#9A6324] transition-colors"
                >
                  {COMPANY.instagramHandle}
                </a>
              </p>
            </div>
          </div>

          {/* Core pages */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A6324] mb-5">Company</h3>
            <ul className="space-y-3 text-[13.5px] text-[#4D4339]">
              <li><Link href="/" className="hover:text-[#9A6324] transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-[#9A6324] transition-colors">About Us</Link></li>
              <li><Link href="/products" className="hover:text-[#9A6324] transition-colors">Products Catalog</Link></li>
              <li><Link href="/industries" className="hover:text-[#9A6324] transition-colors">Industries</Link></li>
              <li><Link href="/quality" className="hover:text-[#9A6324] transition-colors">Quality &amp; Certifications</Link></li>
              <li><Link href="/contact" className="hover:text-[#9A6324] transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* B2B & Export */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A6324] mb-5">B2B &amp; Export</h3>
            <ul className="space-y-3 text-[13.5px] text-[#4D4339]">
              <li><Link href="/quote" className="hover:text-[#9A6324] transition-colors">Request a Quote (RFQ)</Link></li>
              <li><Link href="/packaging" className="hover:text-[#9A6324] transition-colors">Packaging &amp; Logistics</Link></li>
              <li><Link href="/global-presence" className="hover:text-[#9A6324] transition-colors">Global Presence</Link></li>
              <li><Link href="/sustainability" className="hover:text-[#9A6324] transition-colors">Sustainability &amp; Sourcing</Link></li>
              <li><Link href="/resources" className="hover:text-[#9A6324] transition-colors">Resource Center (COA / MSDS)</Link></li>
            </ul>
          </div>

          {/* Export CTA */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A6324] mb-5">Direct Export Desk</h3>
            <div className="bg-white border border-[#E7DDD0] rounded-xl p-5 space-y-4">
              <p className="text-[13px] leading-relaxed text-[#665B50]">
                Need current FOB Mundra / CIF destination pricing or lot-specific COA samples?
              </p>
              <Link
                href="/quote"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#9A6324] hover:bg-[#744716] text-white px-4 py-2.5 text-[13px] font-medium transition-colors"
              >
                Start Bulk Inquiry
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <p className="text-[11.5px] text-[#665B50] text-center">
                Ports: Mundra (INMUN) &amp; Kandla (INIXY)
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 sm:mt-14 pt-6 border-t border-[#E7DDD0] flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-4 text-[12px] text-[#665B50] text-center sm:text-left">
          <p>© 2026 Glisten International. All rights reserved.</p>
          <p>Castor Oil Processors &amp; Global Exporters — Gujarat, India</p>
        </div>
      </div>
    </footer>
  );
}
