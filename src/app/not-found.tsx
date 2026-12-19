import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="bg-white py-28 px-6 text-center">
      <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#9A6324]">404 — Page Not Found</p>
      <h1 className="font-display text-5xl sm:text-6xl font-medium text-[#1F1A15] mt-4">
        This page could not be found.
      </h1>
      <p className="text-[15px] text-[#665B50] mt-4 max-w-md mx-auto">
        The grade or document you requested may have moved. Explore our main catalog or return home.
      </p>
      <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 max-w-xs sm:max-w-none mx-auto">
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#9A6324] hover:bg-[#744716] text-white px-6 py-3 min-h-[46px] text-[13.5px] font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
        <Link
          href="/products"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D8CBB8] hover:border-[#9A6324] px-6 py-3 min-h-[46px] text-[13.5px] font-medium text-[#1F1A15] transition-colors"
        >
          Products Catalog
        </Link>
      </div>
    </div>
  );
}
