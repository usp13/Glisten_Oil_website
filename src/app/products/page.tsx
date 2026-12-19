import type { Metadata } from "next";
import { PRODUCTS } from "@/data/products";
import { PageHero } from "@/components/SectionHeader";
import { ProductCatalogClient } from "@/components/ProductCatalogClient";

export const metadata: Metadata = {
  title: "Products Catalog",
  description:
    "Explore Glisten International's complete range of castor oil grades, pharmacopoeia oils, industrial derivatives, and organic castor meal.",
};

export default function ProductsPage() {
  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Products Catalog"
        title="Castor Oils & Specialty Derivatives"
        description="Filter by grade category, CAS number, HS code, or end-use application. Every export lot is supported by AOCS-verified lab analysis and flexible bulk packaging."
      />
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <ProductCatalogClient products={PRODUCTS} />
        </div>
      </section>
    </div>
  );
}
