import { NextRequest, NextResponse } from "next/server";
import { addQuote, listQuotes, type QuoteItem } from "@/lib/store";

export async function GET() {
  const quotes = await listQuotes();
  return NextResponse.json({ count: quotes.length, quotes });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const companyName = String(body.companyName ?? "").trim();
    const contactName = String(body.contactName ?? "").trim();
    const email = String(body.email ?? "").trim();
    const country = String(body.country ?? "").trim();
    const items: QuoteItem[] = Array.isArray(body.items) ? body.items : [];

    if (!companyName || !contactName || !email || !country) {
      return NextResponse.json(
        { error: "Please complete company name, contact name, email, and destination country." },
        { status: 400 }
      );
    }

    if (items.length === 0) {
      return NextResponse.json(
        { error: "Please add at least one product grade to your quote request." },
        { status: 400 }
      );
    }

    const refSuffix = String(Math.floor(1000 + Math.random() * 9000));
    const quote = {
      id: `GI-RFQ-2026-${refSuffix}`,
      createdAt: new Date().toISOString(),
      companyName,
      contactName,
      email,
      phone: String(body.phone ?? "").trim(),
      country,
      destinationPort: String(body.destinationPort ?? "").trim(),
      incoterm: String(body.incoterm ?? "FOB Mundra").trim(),
      targetTimeline: String(body.targetTimeline ?? "Within 30 days").trim(),
      notes: String(body.notes ?? "").trim(),
      items: items.map((item) => ({
        slug: String(item.slug ?? ""),
        name: String(item.name ?? ""),
        quantity: Number(item.quantity) || 1,
        unit: String(item.unit ?? "MT"),
        packaging: String(item.packaging ?? "200 kg Steel Drums"),
      })),
    };

    await addQuote(quote);

    return NextResponse.json(
      {
        message: "Your bulk quote request has been registered with our export desk.",
        referenceId: quote.id,
        quote,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
