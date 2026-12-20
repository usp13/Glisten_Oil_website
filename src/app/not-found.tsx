import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="pt-44 pb-28 bg-navy-dark text-white text-center px-6 min-h-[75vh] flex flex-col items-center justify-center">
      <span className="eyebrow justify-center" style={{ color: "var(--gold-soft)" }}>
        404 — Page Not Found
      </span>
      <h1 className="font-display text-5xl sm:text-6xl text-white mt-5">
        This page could not be found.
      </h1>
      <p className="text-white/70 mt-4 max-w-md mx-auto">
        The grade or page you requested may have moved. Explore our catalog or return home.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link href="/" className="btn-primary">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
        <Link href="/products" className="btn-ghost">
          View Products
        </Link>
      </div>
    </section>
  );
}
