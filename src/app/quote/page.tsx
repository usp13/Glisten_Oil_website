import type { Metadata } from "next";
import { PageHero } from "@/components/SectionHeader";
import { QuoteBuilderClient } from "@/components/QuoteBuilderClient";

export const metadata: Metadata = {
  title: "Request a Quote (RFQ)",
  description: "Build a multi-product bulk export quotation request with FOB/CIF terms and custom packaging.",
};

export default function QuotePage() {
  return (
    <div className="bg-white">
      <PageHero
        eyebrow="B2B Bulk Inquiry"
        title="Request a Quote (RFQ)"
        description="Configure your castor oil grades, quantities, packaging format, and preferred Incoterms. Our Gujarat export desk responds with transparent CIF/FOB pricing within 24 hours."
      />
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <QuoteBuilderClient />
        </div>
      </section>
    </div>
  );
}
