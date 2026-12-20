import type { Metadata } from "next";
import { ProductsPageClient } from "@/components/site/ProductsPageClient";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Premium castor oil grades, pale pressed, refined, and hydrogenated castor oil derivatives for global export.",
};

export default function ProductsPage() {
  return <ProductsPageClient />;
}
