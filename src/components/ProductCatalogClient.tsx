"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { PRODUCT_CATEGORIES, type Product } from "@/data/products";
import { AddToQuoteButton } from "./AddToQuoteButton";

export function ProductCatalogClient({ products }: { products: Product[] }) {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const catMatch = category === "All" || p.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.grade.toLowerCase().includes(q) ||
        p.casNumber.toLowerCase().includes(q) ||
        p.hsCode.toLowerCase().includes(q) ||
        p.applications.some((a) => a.toLowerCase().includes(q))
      );
    });
  }, [products, category, query]);

  return (
    <div className="space-y-10">
      {/* Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-5 pb-5 sm:pb-6 border-b border-[#E7DDD0]">
        <div className="flex flex-nowrap sm:flex-wrap overflow-x-auto no-scrollbar gap-2 -mx-4 px-4 sm:mx-0 sm:px-0 pb-1 sm:pb-0">
          {PRODUCT_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 min-h-[40px] text-[13px] font-medium transition-colors cursor-pointer border ${
                  active
                    ? "bg-[#9A6324] border-[#9A6324] text-white"
                    : "bg-white border-[#E7DDD0] text-[#4D4339] hover:border-[#9A6324] hover:text-[#9A6324]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-[#9A6324] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search grade, CAS, HS code, use..."
            className="w-full rounded-full border border-[#E7DDD0] bg-[#FAF7F2] focus:bg-white focus:border-[#9A6324] focus:outline-none pl-11 pr-4 py-2.5 min-h-[44px] text-[16px] sm:text-[13.5px] text-[#1F1A15] placeholder:text-[#8A7D6F]"
          />
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between text-[13px] text-[#665B50]">
        <p>
          Showing <span className="font-semibold text-[#1F1A15]">{filtered.length}</span> of {products.length} product grades
        </p>
        {(category !== "All" || query) && (
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
            className="text-[#9A6324] hover:text-[#744716] font-medium cursor-pointer"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="border border-[#E7DDD0] bg-[#FAF7F2] rounded-2xl p-12 text-center">
          <p className="font-display text-2xl text-[#1F1A15]">No matching grades found</p>
          <p className="text-[14px] text-[#665B50] mt-2">
            Try clearing your search or contact our export desk for custom-blended castor oil specifications.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((product) => (
            <div
              key={product.slug}
              className="group bg-white border border-[#E7DDD0] rounded-2xl overflow-hidden flex flex-col hover:border-[#C6934B] transition-all hover:shadow-[0_18px_45px_-22px_rgba(116,71,22,0.18)]"
            >
              <Link href={`/products/${product.slug}`} className="block aspect-[16/11] overflow-hidden bg-[#FAF7F2]">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </Link>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#9A6324]">
                    {product.category}
                  </span>
                  <span className="rounded-full bg-[#FAF7F2] border border-[#E7DDD0] px-2.5 py-0.5 text-[11px] font-medium text-[#665B50]">
                    CAS {product.casNumber}
                  </span>
                </div>

                <Link href={`/products/${product.slug}`} className="mt-3 block">
                  <h3 className="text-[18px] font-semibold text-[#1F1A15] group-hover:text-[#9A6324] transition-colors leading-snug">
                    {product.name}
                  </h3>
                </Link>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#665B50] flex-1">{product.tagline}</p>

                <dl className="mt-5 grid grid-cols-2 gap-3 text-[12px] border-t border-[#F3ECE1] pt-4">
                  <div>
                    <dt className="text-[#8A7D6F]">Acid Value</dt>
                    <dd className="font-medium text-[#1F1A15] mt-0.5">{product.acidValueMax}</dd>
                  </div>
                  <div>
                    <dt className="text-[#8A7D6F]">MOQ</dt>
                    <dd className="font-medium text-[#1F1A15] mt-0.5">{product.moq.split("(")[0].trim()}</dd>
                  </div>
                </dl>

                <div className="mt-5 pt-4 border-t border-[#F3ECE1] flex items-center justify-between gap-3">
                  <Link
                    href={`/products/${product.slug}`}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1F1A15] hover:text-[#9A6324]"
                  >
                    View Specifications <ArrowUpRight className="w-4 h-4" />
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
      )}
    </div>
  );
}
