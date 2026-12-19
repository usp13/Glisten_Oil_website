import { promises as fs } from "fs";
import path from "path";

export interface QuoteItem {
  slug: string;
  name: string;
  quantity: number;
  unit: string;
  packaging: string;
}

export interface QuoteSubmission {
  id: string;
  createdAt: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  country: string;
  destinationPort: string;
  incoterm: string;
  targetTimeline: string;
  notes: string;
  items: QuoteItem[];
}

export interface ContactSubmission {
  id: string;
  createdAt: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
}

interface StoreShape {
  quotes: QuoteSubmission[];
  contacts: ContactSubmission[];
}

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_FILE = path.join(DATA_DIR, "submissions.json");

let memoryStore: StoreShape = { quotes: [], contacts: [] };

async function readStore(): Promise<StoreShape> {
  try {
    const raw = await fs.readFile(STORE_FILE, "utf-8");
    const parsed = JSON.parse(raw) as Partial<StoreShape>;
    return {
      quotes: Array.isArray(parsed.quotes) ? parsed.quotes : [],
      contacts: Array.isArray(parsed.contacts) ? parsed.contacts : [],
    };
  } catch {
    return memoryStore;
  }
}

async function writeStore(store: StoreShape): Promise<void> {
  memoryStore = store;
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(STORE_FILE, JSON.stringify(store, null, 2), "utf-8");
  } catch {
    // Graceful fallback to memoryStore in read-only environments
  }
}

export async function addQuote(quote: QuoteSubmission): Promise<void> {
  const store = await readStore();
  store.quotes.unshift(quote);
  await writeStore(store);
}

export async function listQuotes(): Promise<QuoteSubmission[]> {
  const store = await readStore();
  return store.quotes;
}

export async function addContact(contact: ContactSubmission): Promise<void> {
  const store = await readStore();
  store.contacts.unshift(contact);
  await writeStore(store);
}

export async function listContacts(): Promise<ContactSubmission[]> {
  const store = await readStore();
  return store.contacts;
}
