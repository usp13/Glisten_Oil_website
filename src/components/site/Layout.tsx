"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { COMPANY } from "@/data/company";

const Linkedin = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14zM8 10H5v9h3v-9zm-1.5-5a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5zM19 14.5c0-2.5-1.6-3.7-3.3-3.7-1.3 0-2 .7-2.3 1.2V11h-3v9h3v-4.9c0-.4 0-.8.1-1.1.3-.7.9-1.4 1.9-1.4 1.3 0 1.8 1 1.8 2.5V20h3v-5.5z" />
  </svg>
);
const Facebook = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.2-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.2H8v3h2.5V21h3z" />
  </svg>
);
const Instagram = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
  </svg>
);

export const SITE_NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/markets", label: "Export Markets" },
  { href: "/certifications", label: "Certifications" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const DARK_HERO_ROUTES = ["/", "/about", "/products", "/markets", "/certifications", "/contact", "/inquiry"];
  const onDarkHero = DARK_HERO_ROUTES.includes(pathname);
  const transparent = onDarkHero && !scrolled && !open;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        transparent
          ? "bg-transparent"
          : "bg-white/88 backdrop-blur-xl border-b border-border/60 shadow-[0_1px_0_0_rgba(0,0,0,0.02)]"
      }`}
    >
      <div className="container-x flex h-20 items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2.5 group"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors overflow-hidden p-1 ${
              transparent ? "bg-white/15 backdrop-blur-md" : "bg-green/10"
            }`}
          >
            <img
              src="/agri/GlistenLogoRemovebg.png"
              alt="Glisten International"
              width={40}
              height={40}
              className="w-full h-full object-contain"
            />
          </div>
          <div className="leading-tight">
            <div className={`font-display text-lg ${transparent ? "text-white" : "text-navy"}`}>
              GLISTEN
            </div>
            <div
              className={`text-[10px] tracking-[0.22em] uppercase ${
                transparent ? "text-white/70" : "text-muted-foreground"
              }`}
            >
              International
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {SITE_NAV.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-4 py-2 text-sm font-medium transition-colors ${
                  transparent
                    ? active
                      ? "text-white"
                      : "text-white/85 hover:text-white"
                    : active
                      ? "text-navy"
                      : "text-muted-foreground hover:text-navy"
                }`}
              >
                {item.label}
                {active && !transparent && (
                  <span className="absolute left-4 right-4 bottom-1 h-px bg-gold" />
                )}
                {active && transparent && (
                  <span className="absolute left-4 right-4 bottom-1 h-px bg-gold-soft" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link href="/inquiry" className="btn-primary text-sm py-2.5 px-5">
            Request a Quote
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className={`lg:hidden p-2 rounded-md cursor-pointer ${transparent ? "text-white" : "text-navy"}`}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-white border-t border-border shadow-lg max-h-[calc(100dvh-5rem)] overflow-y-auto">
          <div className="container-x py-6 flex flex-col gap-1">
            {SITE_NAV.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-3 text-base font-medium rounded-lg ${
                    active ? "bg-secondary text-navy" : "text-navy hover:bg-secondary"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link href="/inquiry" className="btn-primary mt-3">
              Request a Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-navy-dark text-white/80 relative overflow-hidden">
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_20%_0%,color-mix(in_oklab,var(--green)_40%,transparent),transparent_50%),radial-gradient(circle_at_80%_100%,color-mix(in_oklab,var(--gold)_25%,transparent),transparent_50%)]" />
      <div className="container-x relative py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-xl bg-green/20 flex items-center justify-center p-1 overflow-hidden">
                <img
                  src="/agri/GlistenLogoRemovebg.png"
                  alt="Glisten International"
                  width={44}
                  height={44}
                  loading="lazy"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="font-display text-xl text-white">GLISTEN</div>
                <div className="text-[10px] tracking-[0.22em] uppercase text-white/50">
                  International
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed max-w-md text-white/65">
              India&apos;s trusted partner for premium castor oil and derivatives — connecting global buyers
              with reliable Indian supply chains from day one.
            </p>
            <div className="flex gap-3 mt-8">
              <a
                href={COMPANY.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center hover:bg-green hover:border-green transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${COMPANY.whatsappHref}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center hover:bg-green hover:border-green transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center hover:bg-green hover:border-green transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center hover:bg-green hover:border-green transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs uppercase tracking-[0.2em] text-gold-soft mb-5">Navigate</div>
            <ul className="space-y-3 text-sm">
              {SITE_NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="hover:text-white transition-colors">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="text-xs uppercase tracking-[0.2em] text-gold-soft mb-5">Get in Touch</div>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-0.5 text-green shrink-0" />
                <a href={`mailto:${COMPANY.email}`} className="hover:text-white break-all">
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-0.5 text-green shrink-0" />
                <a href={`tel:${COMPANY.phoneHref}`} className="hover:text-white">
                  {COMPANY.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-green shrink-0" />
                <span>Gujarat, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="hairline my-12"
          style={{
            backgroundImage: "linear-gradient(to right, transparent, rgba(255,255,255,0.15), transparent)",
          }}
        />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/50">
          <p>© 2026 Glisten International. All Rights Reserved.</p>
          <p>Designed for global trade · Made in India</p>
        </div>
      </div>
    </footer>
  );
}

export function FloatingActions() {
  return (
    <Link
      href="/inquiry"
      className="fixed bottom-6 left-6 z-40 hidden md:inline-flex items-center gap-2 bg-navy text-white px-5 py-3 rounded-full shadow-2xl shadow-navy/30 hover:bg-navy-dark transition-all text-sm font-medium"
    >
      <Mail className="w-4 h-4 text-gold-soft" />
      Sticky Inquiry
    </Link>
  );
}
