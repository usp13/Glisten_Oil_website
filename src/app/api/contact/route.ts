import { NextRequest, NextResponse } from "next/server";
import { addContact, listContacts } from "@/lib/store";

export async function GET() {
  const contacts = await listContacts();
  return NextResponse.json({ count: contacts.length, contacts });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const message = String(body.message ?? "").trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Please fill in your name, email address, and message." },
        { status: 400 }
      );
    }

    const refSuffix = String(Math.floor(1000 + Math.random() * 9000));
    const contact = {
      id: `GI-INQ-2026-${refSuffix}`,
      createdAt: new Date().toISOString(),
      name,
      company: String(body.company ?? "").trim(),
      email,
      phone: String(body.phone ?? "").trim(),
      topic: String(body.topic ?? "General Export Inquiry").trim(),
      message,
    };

    await addContact(contact);

    return NextResponse.json(
      {
        message: "Thank you for contacting Glisten International. Our team will respond within one business day.",
        referenceId: contact.id,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
