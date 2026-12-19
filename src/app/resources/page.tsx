import type { Metadata } from "next";
import { PageHero } from "@/components/SectionHeader";
import { ResourceCenterClient } from "@/components/ResourceCenterClient";
import { RESOURCES } from "@/data/resources";

export const metadata: Metadata = {
  title: "Resource Center & Downloads",
  description:
    "Download Technical Data Sheets (TDS), Safety Data Sheets (MSDS), sample Certificates of Analysis (COA), ISO certificates, and product brochures.",
};

export default function ResourcesPage() {
  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Resource Center"
        title="Technical Downloads & Compliance Vault"
        description="Access instant downloadable PDF reference sheets for your procurement, regulatory, and R&D teams."
      />
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <ResourceCenterClient resources={RESOURCES} />
        </div>
      </section>
    </div>
  );
}
