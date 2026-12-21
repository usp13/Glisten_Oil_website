import type { Metadata } from "next";
import { ProductsPageClient } from "@/components/site/ProductsPageClient";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore Glisten International's castor oil catalogue: Castor Oil Commercial, Castor Oil F.S.G, and Castor Oil P.P. (Pale Press).",
};

export default function ProductsPage() {
  return <ProductsPageClient />;
}
