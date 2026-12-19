"use client";

import { useState, useMemo } from "react";
import { FileDown, FileText, Search } from "lucide-react";
import type { ResourceDocument } from "@/data/resources";

const CATEGORIES = ["All", "TDS", "MSDS", "COA Sample", "Certificate", "Brochure"] as const;

export function ResourceCenterClient({ resources }: { resources: ResourceDocument[] }) {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return resources.filter((r) => {
      const catOk = category === "All" || r.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        r.code.toLowerCase().includes(q) ||
        r.summary.toLowerCase().includes(q)
      );
    });
  }, [resources, category, query]);

  return (
    <div className="space-y-9">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-5 pb-5 sm:pb-6 border-b border-[#E7DDD0]">
        <div className="flex flex-nowrap sm:flex-wrap overflow-x-auto no-scrollbar gap-2 -mx-4 px-4 sm:mx-0 sm:px-0 pb-1 sm:pb-0">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 min-h-[40px] text-[13px] font-medium transition-colors cursor-pointer border ${
                category === cat
                  ? "bg-[#9A6324] border-[#9A6324] text-white"
                  : "bg-white border-[#E7DDD0] text-[#4D4339] hover:border-[#9A6324] hover:text-[#9A6324]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-[#9A6324] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search TDS, MSDS, code..."
            className="w-full rounded-full border border-[#E7DDD0] bg-[#FAF7F2] focus:bg-white focus:border-[#9A6324] focus:outline-none pl-11 pr-4 py-2.5 min-h-[44px] text-[16px] sm:text-[13.5px]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((doc) => (
          <div
            key={doc.id}
            className="bg-white border border-[#E7DDD0] rounded-2xl p-6 flex flex-col hover:border-[#C6934B] transition-colors"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-[#FAF7F2] border border-[#E7DDD0] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9A6324]">
                {doc.category}
              </span>
              <span className="text-[11.5px] text-[#8A7D6F] font-medium">{doc.code}</span>
            </div>

            <div className="mt-4 flex items-start gap-3">
              <FileText className="w-5 h-5 text-[#9A6324] shrink-0 mt-0.5" />
              <h3 className="text-[16px] font-semibold text-[#1F1A15] leading-snug">{doc.title}</h3>
            </div>
            <p className="mt-3 text-[13px] leading-relaxed text-[#665B50] flex-1">{doc.summary}</p>

            <div className="mt-5 pt-4 border-t border-[#F3ECE1] flex items-center justify-between gap-3">
              <div className="text-[11.5px] text-[#8A7D6F]">
                <span>{doc.version}</span> • <span>{doc.updatedAt}</span>
              </div>
              <a
                href={`/api/documents/${doc.id}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF7F2] hover:bg-[#9A6324] text-[#744716] hover:text-white border border-[#E7DDD0] hover:border-[#9A6324] px-4 py-1.5 text-[12.5px] font-medium transition-colors"
              >
                <FileDown className="w-3.5 h-3.5" /> PDF
              </a>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="border border-[#E7DDD0] bg-[#FAF7F2] rounded-2xl p-12 text-center text-[#665B50]">
          No documents matched your search filter.
        </div>
      )}
    </div>
  );
}
