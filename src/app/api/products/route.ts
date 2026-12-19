import { NextRequest, NextResponse } from "next/server";
import { PRODUCTS } from "@/data/products";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const query = searchParams.get("q")?.trim().toLowerCase();

  let items = PRODUCTS;

  if (category && category !== "All") {
    items = items.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  }

  if (query) {
    items = items.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.grade.toLowerCase().includes(query) ||
        p.casNumber.toLowerCase().includes(query) ||
        p.applications.some((a) => a.toLowerCase().includes(query))
    );
  }

  return NextResponse.json({
    count: items.length,
    products: items,
  });
}
