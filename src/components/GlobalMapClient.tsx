"use client";

import { useState } from "react";
import { EXPORT_REGIONS } from "@/data/company";
import { Anchor, Clock, Globe2 } from "lucide-react";

const ORIGIN_HUB = { x: 650, y: 198, label: "Gujarat, India (Mundra / Kandla)" };

export function GlobalMapClient() {
  const [selectedId, setSelectedId] = useState<string>(EXPORT_REGIONS[0].id);
  const activeRegion = EXPORT_REGIONS.find((r) => r.id === selectedId) ?? EXPORT_REGIONS[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* Interactive Route Visualization */}
      <div className="lg:col-span-8 bg-[#FAF7F2] border border-[#E7DDD0] rounded-2xl sm:rounded-3xl p-4 sm:p-8 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3 sm:mb-4">
          <p className="text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] sm:tracking-[0.22em] text-[#9A6324]">
            Interactive Maritime Trade Lanes
          </p>
          <span className="text-[11.5px] sm:text-[12px] text-[#665B50]">Tap any region to inspect</span>
        </div>

        <div className="w-full overflow-hidden">
          <svg
            viewBox="0 0 960 400"
            className="w-full h-auto block"
            role="img"
            aria-label="Global export routes from Gujarat, India"
          >
            {/* Subtle latitude/longitude grid */}
            {[80, 160, 240, 320].map((y) => (
              <line key={y} x1="20" y1={y} x2="940" y2={y} stroke="#EAE0D2" strokeWidth="1" strokeDasharray="4 6" />
            ))}
            {[160, 320, 480, 640, 800].map((x) => (
              <line key={x} x1={x} y1="20" x2={x} y2="380" stroke="#EAE0D2" strokeWidth="1" strokeDasharray="4 6" />
            ))}

            {/* Minimalist stylized continent silhouettes in warm champagne */}
            <path d="M120,100 Q175,75 260,95 L295,145 L255,190 L210,195 L165,165 Z" fill="#EFE6D8" />
            <path d="M235,210 Q275,205 295,245 L278,325 L245,340 L225,280 Z" fill="#EFE6D8" />
            <path d="M465,100 Q530,85 575,110 L560,165 L495,172 L462,145 Z" fill="#EFE6D8" />
            <path d="M475,180 Q555,175 595,220 L570,310 L520,320 L485,250 Z" fill="#EFE6D8" />
            <path d="M585,105 Q710,80 825,135 L805,215 L695,225 L635,230 L590,175 Z" fill="#EFE6D8" />
            <path d="M770,275 Q835,268 860,305 L830,335 L775,325 Z" fill="#EFE6D8" />

            {/* Curved trade route arcs from Gujarat */}
            {EXPORT_REGIONS.map((reg) => {
              const midX = (ORIGIN_HUB.x + reg.cx) / 2;
              const midY = Math.min(ORIGIN_HUB.y, reg.cy) - 48;
              const isSelected = reg.id === activeRegion.id;
              return (
                <path
                  key={reg.id}
                  d={`M ${ORIGIN_HUB.x} ${ORIGIN_HUB.y} Q ${midX} ${midY} ${reg.cx} ${reg.cy}`}
                  fill="none"
                  stroke={isSelected ? "#9A6324" : "#C6934B"}
                  strokeWidth={isSelected ? 2.8 : 1.4}
                  strokeDasharray={isSelected ? undefined : "5 5"}
                  opacity={isSelected ? 1 : 0.6}
                  className="transition-all duration-300"
                />
              );
            })}

            {/* Origin Hub (Gujarat, India) */}
            <g>
              <circle cx={ORIGIN_HUB.x} cy={ORIGIN_HUB.y} r="14" fill="#9A6324" opacity="0.16" />
              <circle cx={ORIGIN_HUB.x} cy={ORIGIN_HUB.y} r="6.5" fill="#3B2816" stroke="#FFFFFF" strokeWidth="2" />
              <text
                x={ORIGIN_HUB.x}
                y={ORIGIN_HUB.y + 24}
                textAnchor="middle"
                className="fill-[#3B2816] text-[10px] font-semibold uppercase tracking-wider"
              >
                Gujarat (Origin)
              </text>
            </g>

            {/* Region Destination Nodes */}
            {EXPORT_REGIONS.map((reg) => {
              const isSelected = reg.id === activeRegion.id;
              return (
                <g
                  key={reg.id}
                  onClick={() => setSelectedId(reg.id)}
                  className="cursor-pointer"
                >
                  {isSelected && (
                    <circle cx={reg.cx} cy={reg.cy} r="18" fill="#9A6324" opacity="0.18" />
                  )}
                  <circle
                    cx={reg.cx}
                    cy={reg.cy}
                    r={isSelected ? 8 : 6}
                    fill={isSelected ? "#9A6324" : "#FFFFFF"}
                    stroke="#9A6324"
                    strokeWidth="2.5"
                  />
                  <text
                    x={reg.cx}
                    y={reg.cy - 14}
                    textAnchor="middle"
                    className={`text-[10.5px] font-semibold ${
                      isSelected ? "fill-[#744716]" : "fill-[#4D4339]"
                    }`}
                  >
                    {reg.region.split(" ")[0]} ({reg.share})
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Region pills */}
        <div className="mt-4 sm:mt-5 flex flex-nowrap sm:flex-wrap overflow-x-auto no-scrollbar gap-2 -mx-4 px-4 sm:mx-0 sm:px-0 pb-1 sm:pb-0">
          {EXPORT_REGIONS.map((reg) => (
            <button
              key={reg.id}
              type="button"
              onClick={() => setSelectedId(reg.id)}
              className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 min-h-[40px] text-[12.5px] font-medium transition-colors cursor-pointer border ${
                reg.id === activeRegion.id
                  ? "bg-[#9A6324] border-[#9A6324] text-white"
                  : "bg-white border-[#E7DDD0] text-[#4D4339] hover:border-[#9A6324]"
              }`}
            >
              {reg.region}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Region Card */}
      <div className="lg:col-span-4 bg-white border border-[#E7DDD0] rounded-2xl sm:rounded-3xl p-5 sm:p-7 flex flex-col justify-between space-y-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A6324]">
              <Globe2 className="w-3.5 h-3.5" /> Active Region
            </span>
            <span className="rounded-full bg-[#FAF7F2] border border-[#E7DDD0] px-3 py-1 text-[12px] font-semibold text-[#744716]">
              {activeRegion.share} Export Share
            </span>
          </div>

          <h3 className="font-display text-3xl sm:text-4xl font-medium text-[#1F1A15]">
            {activeRegion.region}
          </h3>

          <div className="space-y-3 pt-2 border-t border-[#F3ECE1] text-[13.5px]">
            <div className="flex items-start gap-2.5">
              <Anchor className="w-4 h-4 text-[#9A6324] shrink-0 mt-0.5" />
              <div>
                <p className="text-[11px] uppercase tracking-[0.12em] text-[#8A7D6F]">Key Discharge Ports</p>
                <p className="font-medium text-[#1F1A15] mt-0.5">{activeRegion.keyPorts}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-[#9A6324] shrink-0 mt-0.5" />
              <div>
                <p className="text-[11px] uppercase tracking-[0.12em] text-[#8A7D6F]">Typical Ocean Transit</p>
                <p className="font-medium text-[#1F1A15] mt-0.5">{activeRegion.transitDays}</p>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <p className="text-[11px] uppercase tracking-[0.12em] text-[#8A7D6F] mb-2.5">Countries Served</p>
            <div className="flex flex-wrap gap-2">
              {activeRegion.countries.map((country) => (
                <span
                  key={country}
                  className="rounded-full bg-[#FAF7F2] border border-[#E7DDD0] px-3 py-1 text-[12px] text-[#4D4339]"
                >
                  {country}
                </span>
              ))}
            </div>
          </div>
        </div>

        <a
          href="/quote"
          className="w-full inline-flex items-center justify-center rounded-full bg-[#9A6324] hover:bg-[#744716] text-white px-6 py-3 text-[13.5px] font-medium transition-colors"
        >
          Request CIF Pricing for {activeRegion.region.split(" ")[0]}
        </a>
      </div>
    </div>
  );
}
