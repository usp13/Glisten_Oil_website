"use client";

import Link from "next/link";
import { useState } from "react";
import { Download, FileText, ChevronRight, Filter } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { AGRI_PRODUCTS } from "./HomeClient";
import { CTABanner, PageHero } from "./SharedSections";

const FILTERS = ["All", "Commercial", "F.S.G", "Pale Press"];

export function ProductsPageClient() {
  const [active, setActive] = useState("All");
  const filtered =
    active === "All" ? AGRI_PRODUCTS : AGRI_PRODUCTS.filter((p) => p.category === active);

  return (
    <>
      <PageHero
        eyebrow="Our Products"
        title={
          <>
            Our core{" "}
            <em className="not-italic font-display italic text-gold-soft">castor oil grades</em>{" "}
            for global export.
          </>
        }
        sub="Castor Oil Commercial, Castor Oil F.S.G, and Castor Oil P.P. (Pale Press) — supplied with consistent quality, lab-verified specs, and export-ready packaging."
      />

      <section className="py-16 lg:py-20 bg-white">
        <div className="container-x">
          <div className="flex flex-wrap items-center gap-3 mb-12 text-sm">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <span className="text-muted-foreground">Browse by:</span>
            {FILTERS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setActive(t)}
                className={`px-4 py-1.5 rounded-full border transition-colors cursor-pointer ${
                  active === t
                    ? "bg-navy text-white border-navy"
                    : "border-border hover:border-green hover:text-green text-navy"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <StaggerItem key={p.name}>
                <article className="group h-full bg-white border border-border rounded-xl overflow-hidden hover:border-green/50 hover:shadow-lg hover:shadow-navy/5 transition-all duration-300 flex flex-col">
                  <div className="aspect-[5/4] overflow-hidden bg-secondary">
                    <img
                      src={p.img}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="p-7 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.16em] font-semibold">
                      <span className="text-green">{p.apps}</span>
                      <span className="text-muted-foreground">HS {p.hs}</span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl text-navy">{p.name}</h3>
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">
                      {p.desc}
                    </p>
                    <div className="mt-4 pt-3 border-t border-border/70 flex items-center justify-between text-xs text-muted-foreground">
                      <span>CAS {p.cas}</span>
                      <span className="font-medium text-navy">{p.acidValue}</span>
                    </div>
                    <div className="mt-4 pt-4 border-t border-border flex flex-wrap items-center gap-3 text-sm">
                      <a
                        href="/catalog/glisten-international-corporate-brochure.pdf"
                        download
                        className="inline-flex items-center gap-1.5 text-navy font-medium hover:text-green"
                      >
                        <Download className="w-3.5 h-3.5" /> Spec sheet
                      </a>
                      <span className="text-border">·</span>
                      <Link
                        href="/inquiry"
                        className="inline-flex items-center gap-1 text-green font-medium"
                      >
                        Inquire <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section
        className="py-16 lg:py-20 bg-cream"
        style={{ background: "color-mix(in oklab, var(--cream) 60%, white)" }}
      >
        <div className="container-x">
          <Reveal>
            <div className="bg-white border border-border rounded-3xl p-8 sm:p-10 lg:p-14 grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <span className="eyebrow">Specifications</span>
                <h2 className="font-display text-3xl lg:text-4xl text-navy mt-4">
                  Need detailed specifications?
                </h2>
                <p className="mt-4 text-muted-foreground">
                  Download our complete product catalog with grade-wise COA, packaging options and
                  Incoterms.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:justify-end">
                <a
                  href="/catalog/glisten-international-corporate-brochure.pdf"
                  download
                  className="btn-primary"
                >
                  <Download className="w-4 h-4" /> Full Catalog (PDF)
                </a>
                <a
                  href="/api/documents/tds-fsg-castor-oil"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-dark"
                >
                  <FileText className="w-4 h-4" /> View Spec Sheet
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABanner image="/agri/export.jpg" />
    </>
  );
}
