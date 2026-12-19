import { NextRequest, NextResponse } from "next/server";
import { RESOURCES } from "@/data/resources";
import { getProductBySlug } from "@/data/products";
import { generateSimplePdf } from "@/lib/pdf";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const resource = RESOURCES.find((r) => r.id === id);

  if (resource) {
    const pdf = generateSimplePdf({
      title: resource.title,
      code: resource.code,
      category: resource.category,
      version: resource.version,
      updatedAt: resource.updatedAt,
      summary: resource.summary,
      bullets: resource.details,
    });

    return new NextResponse(new Uint8Array(pdf), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${resource.code.toLowerCase()}.pdf"`,
        "Cache-Control": "no-store",
      },
    });
  }

  // Dynamic fallback: generate a product TDS PDF by product slug (e.g. product-tds-<slug>)
  if (id.startsWith("product-")) {
    const parts = id.split("-");
    const docType = (parts[1] ?? "tds").toUpperCase();
    const slug = parts.slice(2).join("-");
    const product = getProductBySlug(slug);

    if (product) {
      const bullets =
        docType === "MSDS"
          ? [
              `Product: ${product.name} (CAS: ${product.casNumber})`,
              `HS Code: ${product.hsCode} | Origin: ${product.origin}`,
              "Hazard Classification: Not classified as hazardous under GHS / CLP",
              "Transport: Non-regulated cargo for sea, road, and air freight",
              "Storage: Cool, dry, sealed containers away from strong oxidizing agents",
              `Shelf Life: ${product.shelfLife}`,
            ]
          : docType === "COA"
          ? [
              `Sample Lot Reference: GI-26114 (${product.shortName})`,
              `Origin: ${product.origin} | Grade: ${product.grade}`,
              ...product.specs.slice(0, 6).map((s) => `${s.parameter}: ${s.specification} [${s.testMethod}] - PASS`),
            ]
          : [
              `Grade: ${product.grade} | CAS: ${product.casNumber} | HS: ${product.hsCode}`,
              `Appearance: ${product.appearance}`,
              `MOQ: ${product.moq} | Shelf Life: ${product.shelfLife}`,
              ...product.specs.map((s) => `${s.parameter}: ${s.specification} (${s.testMethod})`),
            ];

      const pdf = generateSimplePdf({
        title: `${product.name} - ${docType === "COA" ? "Sample COA" : docType}`,
        code: `GI-${docType}-${product.slug.slice(0, 8).toUpperCase()}`,
        category: docType,
        version: "2026 Edition",
        updatedAt: "December 2026",
        summary: product.description,
        bullets,
      });

      return new NextResponse(new Uint8Array(pdf), {
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment; filename="glisten-${product.slug}-${docType.toLowerCase()}.pdf"`,
          "Cache-Control": "no-store",
        },
      });
    }
  }

  return NextResponse.json({ error: "Document not found." }, { status: 404 });
}
