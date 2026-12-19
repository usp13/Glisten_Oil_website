import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, FileDown, Package, ShieldCheck } from "lucide-react";
import { PRODUCTS, getProductBySlug } from "@/data/products";
import { AddToQuoteButton } from "@/components/AddToQuoteButton";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.name,
    description: product.tagline,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  const related = PRODUCTS.filter((p) => p.slug !== product.slug && p.category === product.category).slice(0, 3);

  return (
    <div className="bg-white">
      {/* Breadcrumb + Hero */}
      <section className="border-b border-[#E7DDD0] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10 lg:py-16">
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#665B50] hover:text-[#9A6324] mb-6 sm:mb-8"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Products Catalog
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-[#E7DDD0] bg-[#FAF7F2] aspect-[4/3]">
                <img
                  src={product.image}
                  alt={product.name}
                  fetchPriority="high"
                  decoding="sync"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {product.certifications.map((cert) => (
                  <span
                    key={cert}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF7F2] border border-[#E7DDD0] px-3.5 py-1 text-[12px] font-medium text-[#744716]"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-[#9A6324]" /> {cert}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A6324]">
                <span>{product.category}</span>
                <span className="text-[#D8CBB8]">•</span>
                <span>HS {product.hsCode}</span>
                <span className="text-[#D8CBB8]">•</span>
                <span>CAS {product.casNumber}</span>
              </div>

              <h1 className="font-display text-[34px] sm:text-4xl lg:text-5xl font-medium text-[#1F1A15] leading-[1.08] mt-3 sm:mt-4">
                {product.name}
              </h1>
              <p className="mt-3.5 sm:mt-4 text-[14.5px] sm:text-[15.5px] leading-relaxed text-[#665B50]">{product.description}</p>

              {/* Quick facts */}
              <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 bg-[#FAF7F2] border border-[#E7DDD0] rounded-2xl p-4 sm:p-5">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#8A7D6F]">Grade Standard</p>
                  <p className="text-[14px] font-semibold text-[#1F1A15] mt-1">{product.grade}</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#8A7D6F]">Origin</p>
                  <p className="text-[14px] font-semibold text-[#1F1A15] mt-1">{product.origin}</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#8A7D6F]">Shelf Life</p>
                  <p className="text-[14px] font-semibold text-[#1F1A15] mt-1">{product.shelfLife}</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#8A7D6F]">Minimum Order (MOQ)</p>
                  <p className="text-[14px] font-semibold text-[#1F1A15] mt-1">{product.moq}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-3">
                <AddToQuoteButton
                  slug={product.slug}
                  name={product.name}
                  defaultPackaging={product.packagingOptions[0]}
                  variant="primary"
                />
                <Link
                  href="/quote"
                  className="inline-flex items-center justify-center rounded-full border border-[#D8CBB8] hover:border-[#9A6324] hover:text-[#9A6324] bg-white px-6 py-3.5 min-h-[48px] text-[14px] font-medium text-[#1F1A15] transition-colors"
                >
                  Open Quote Builder
                </Link>
              </div>

              {/* Direct PDF Downloads */}
              <div className="mt-7 sm:mt-8 pt-6 border-t border-[#E7DDD0]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8A7D6F] mb-3">
                  Technical Documentation (PDF)
                </p>
                <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-2.5 sm:gap-3">
                  <a
                    href={`/api/documents/product-tds-${product.slug}`}
                    className="inline-flex items-center justify-center sm:justify-start gap-2 rounded-lg border border-[#E7DDD0] bg-white hover:bg-[#FAF7F2] hover:border-[#9A6324] px-4 py-2.5 min-h-[44px] text-[13px] font-medium text-[#1F1A15] transition-colors"
                  >
                    <FileDown className="w-4 h-4 text-[#9A6324]" /> Download TDS
                  </a>
                  <a
                    href={`/api/documents/product-msds-${product.slug}`}
                    className="inline-flex items-center justify-center sm:justify-start gap-2 rounded-lg border border-[#E7DDD0] bg-white hover:bg-[#FAF7F2] hover:border-[#9A6324] px-4 py-2.5 min-h-[44px] text-[13px] font-medium text-[#1F1A15] transition-colors"
                  >
                    <FileDown className="w-4 h-4 text-[#9A6324]" /> Download MSDS
                  </a>
                  <a
                    href={`/api/documents/product-coa-${product.slug}`}
                    className="inline-flex items-center justify-center sm:justify-start gap-2 rounded-lg border border-[#E7DDD0] bg-white hover:bg-[#FAF7F2] hover:border-[#9A6324] px-4 py-2.5 min-h-[44px] text-[13px] font-medium text-[#1F1A15] transition-colors"
                  >
                    <FileDown className="w-4 h-4 text-[#9A6324]" /> Sample COA
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specs Table */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#FAF7F2] border-b border-[#E7DDD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12">
          <div className="lg:col-span-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A6324] mb-2">
              Analytical Profile
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#1F1A15] mb-5 sm:mb-6">
              Technical Specifications
            </h2>

            {/* Mobile stacked specification cards */}
            <div className="sm:hidden space-y-2.5">
              {product.specs.map((spec) => (
                <div key={spec.parameter} className="bg-white border border-[#E7DDD0] rounded-xl p-4 space-y-1">
                  <p className="text-[12.5px] font-semibold text-[#1F1A15]">{spec.parameter}</p>
                  <p className="text-[14px] font-semibold text-[#744716]">{spec.specification}</p>
                  <p className="text-[11.5px] text-[#665B50]">Method: {spec.testMethod}</p>
                </div>
              ))}
            </div>

            {/* Desktop table */}
            <div className="hidden sm:block bg-white border border-[#E7DDD0] rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#FAF7F2] border-b border-[#E7DDD0] text-[11.5px] uppercase tracking-[0.14em] text-[#665B50]">
                      <th className="py-3.5 px-5 font-semibold">Parameter</th>
                      <th className="py-3.5 px-5 font-semibold">Specification</th>
                      <th className="py-3.5 px-5 font-semibold">Test Method</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3ECE1] text-[13.5px]">
                    {product.specs.map((spec) => (
                      <tr key={spec.parameter} className="hover:bg-[#FAF7F2]/60 transition-colors">
                        <td className="py-3.5 px-5 font-medium text-[#1F1A15]">{spec.parameter}</td>
                        <td className="py-3.5 px-5 text-[#744716] font-medium">{spec.specification}</td>
                        <td className="py-3.5 px-5 text-[#665B50]">{spec.testMethod}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-[#E7DDD0] rounded-2xl p-6">
              <h3 className="text-[15px] font-semibold text-[#1F1A15] mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#9A6324]" /> Key Applications
              </h3>
              <ul className="space-y-2.5 text-[13.5px] text-[#4D4339]">
                {product.applications.map((app) => (
                  <li key={app} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#9A6324] mt-2 shrink-0" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-[#E7DDD0] rounded-2xl p-6">
              <h3 className="text-[15px] font-semibold text-[#1F1A15] mb-4 flex items-center gap-2">
                <Package className="w-4 h-4 text-[#9A6324]" /> Export Packaging
              </h3>
              <ul className="space-y-2.5 text-[13.5px] text-[#4D4339]">
                {product.packagingOptions.map((pkg) => (
                  <li key={pkg} className="flex items-center justify-between border-b border-[#F3ECE1] last:border-b-0 pb-2 last:pb-0">
                    <span>{pkg}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/packaging"
                className="mt-4 inline-block text-[12.5px] font-semibold text-[#9A6324] hover:text-[#744716]"
              >
                View container load capacities →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related products */}
      {related.length > 0 && (
        <section className="py-12 sm:py-16 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <h2 className="font-display text-3xl font-medium text-[#1F1A15] mb-8">Related Grades</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/products/${item.slug}`}
                  className="group border border-[#E7DDD0] rounded-2xl p-5 hover:border-[#9A6324] transition-colors bg-white"
                >
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#9A6324]">
                    {item.category}
                  </p>
                  <h3 className="text-[16.5px] font-semibold text-[#1F1A15] group-hover:text-[#9A6324] mt-2">
                    {item.name}
                  </h3>
                  <p className="text-[13px] text-[#665B50] mt-2">{item.tagline}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
