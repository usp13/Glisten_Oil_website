"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, FileText } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useQuote } from "./QuoteContext";

const EXPORT_LINKS = [
  { href: "/packaging", label: "Packaging & Logistics", desc: "Drums, IBCs, Flexitanks & ISO tanks" },
  { href: "/global-presence", label: "Global Presence", desc: "35+ export markets & port schedules" },
  { href: "/sustainability", label: "Sustainability & Sourcing", desc: "Traceable farms & zero-waste milling" },
  { href: "/resources", label: "Resource Center", desc: "TDS, MSDS, COA samples & certificates" },
];

const CORE_LINKS = [
  { href: "/products", label: "Products" },
  { href: "/industries", label: "Industries" },
  { href: "/quality", label: "Quality" },
];

export function Navbar() {
  const pathname = usePathname();
  const { totalCount } = useQuote();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isExportActive = EXPORT_LINKS.some((l) => pathname.startsWith(l.href));

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E7DDD0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-20 flex items-center justify-between gap-3 sm:gap-6">
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3 shrink-0 group" aria-label="Glisten International Home">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-md overflow-hidden bg-white flex items-center justify-center border border-[#EFE6D8]">
            <img
              src="/images/glisten-logo.jpeg"
              alt="Glisten International"
              width={56}
              height={56}
              decoding="sync"
              className="w-12 h-12 sm:w-14 sm:h-14 object-contain mix-blend-multiply scale-110"
            />
          </div>
          <div className="leading-tight">
            <span className="block text-[14px] sm:text-[15px] font-semibold tracking-[0.16em] sm:tracking-[0.18em] text-[#1F1A15] group-hover:text-[#9A6324] transition-colors">
              GLISTEN
            </span>
            <span className="block text-[9px] sm:text-[10px] font-medium tracking-[0.24em] sm:tracking-[0.26em] text-[#9A6324] uppercase mt-0.5">
              International
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden lg:flex items-center gap-7 xl:gap-8">
          <Link
            href="/"
            className={`text-[13.5px] font-medium transition-colors ${
              pathname === "/" ? "text-[#9A6324]" : "text-[#4D4339] hover:text-[#9A6324]"
            }`}
          >
            Home
          </Link>
          {CORE_LINKS.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[13.5px] font-medium transition-colors ${
                  active ? "text-[#9A6324]" : "text-[#4D4339] hover:text-[#9A6324]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((v) => !v)}
              className={`flex items-center gap-1.5 text-[13.5px] font-medium transition-colors cursor-pointer ${
                isExportActive || dropdownOpen ? "text-[#9A6324]" : "text-[#4D4339] hover:text-[#9A6324]"
              }`}
              aria-expanded={dropdownOpen}
            >
              B2B &amp; Export
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
            </button>

            {dropdownOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full mt-4 w-80 bg-white border border-[#E7DDD0] shadow-[0_20px_50px_-15px_rgba(59,40,22,0.14)] rounded-xl p-2">
                {EXPORT_LINKS.map((link) => {
                  const active = pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`block rounded-lg px-4 py-3 transition-colors ${
                        active ? "bg-[#FAF7F2]" : "hover:bg-[#FAF7F2]"
                      }`}
                    >
                      <span className={`block text-[13.5px] font-medium ${active ? "text-[#9A6324]" : "text-[#1F1A15]"}`}>
                        {link.label}
                      </span>
                      <span className="block text-[12px] text-[#665B50] mt-0.5">{link.desc}</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <Link
            href="/about"
            className={`text-[13.5px] font-medium transition-colors ${
              pathname === "/about" ? "text-[#9A6324]" : "text-[#4D4339] hover:text-[#9A6324]"
            }`}
          >
            About
          </Link>
          <Link
            href="/contact"
            className={`text-[13.5px] font-medium transition-colors ${
              pathname === "/contact" ? "text-[#9A6324]" : "text-[#4D4339] hover:text-[#9A6324]"
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            href="/quote"
            className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#9A6324] hover:bg-[#744716] text-white px-3.5 sm:px-5 py-2 sm:py-2.5 min-h-[40px] text-[12.5px] sm:text-[13px] font-medium tracking-wide transition-colors shadow-sm"
          >
            <FileText className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">Request Quote</span>
            <span className="sm:hidden">RFQ</span>
            {totalCount > 0 && (
              <span className="ml-0.5 inline-flex items-center justify-center min-w-[18px] h-[18px] sm:min-w-[20px] sm:h-5 px-1 rounded-full bg-white text-[#744716] text-[10.5px] sm:text-[11px] font-semibold">
                {totalCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E7DDD0] text-[#1F1A15] hover:bg-[#FAF7F2]"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 sm:top-20 bottom-0 z-50 bg-white overflow-y-auto px-5 sm:px-6 pt-4 pb-24 space-y-5 border-t border-[#E7DDD0]">
          <div className="grid grid-cols-1 divide-y divide-[#F3ECE1]">
            {[
              { href: "/", label: "Home" },
              ...CORE_LINKS,
              { href: "/about", label: "About Us" },
              { href: "/contact", label: "Contact Us" },
            ].map((link) => {
              const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center justify-between py-3.5 min-h-[48px] text-[15.5px] font-medium transition-colors ${
                    active ? "text-[#9A6324]" : "text-[#1F1A15] hover:text-[#9A6324]"
                  }`}
                >
                  <span>{link.label}</span>
                  {active && <span className="w-1.5 h-1.5 rounded-full bg-[#9A6324]" />}
                </Link>
              );
            })}
          </div>

          <div className="pt-2">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#9A6324] font-semibold mb-3">
              B2B &amp; Export
            </p>
            <div className="grid grid-cols-1 gap-2.5">
              {EXPORT_LINKS.map((link) => {
                const active = pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`rounded-xl border px-4 py-3 transition-colors ${
                      active ? "bg-[#FAF7F2] border-[#C6934B]" : "bg-[#FAF7F2]/60 border-[#E7DDD0]"
                    }`}
                  >
                    <span className="block text-[14.5px] font-semibold text-[#1F1A15]">{link.label}</span>
                    <span className="block text-[12px] text-[#665B50] mt-0.5">{link.desc}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="pt-2">
            <Link
              href="/quote"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#9A6324] hover:bg-[#744716] text-white px-6 py-3.5 min-h-[48px] text-[14.5px] font-medium shadow-sm"
            >
              <FileText className="w-4 h-4" />
              Request Bulk Quote (RFQ)
              {totalCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-white text-[#744716] text-[11px] font-semibold">
                  {totalCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
