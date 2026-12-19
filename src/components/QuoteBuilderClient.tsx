"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Plus, Send, Trash2 } from "lucide-react";
import { useQuote } from "./QuoteContext";
import { PRODUCTS } from "@/data/products";

const PACKAGING_TYPES = [
  "200 kg Steel Drums",
  "200 kg HDPE Drums",
  "950 kg IBC Totes",
  "22 MT Flexitank",
  "20–24 MT ISO Tank",
  "25 kg / 500 kg Bags (Solids)",
];

const INCOTERMS = ["FOB Mundra", "FOB Kandla", "CIF Destination Port", "CFR Destination Port", "EXW Gujarat"];

export function QuoteBuilderClient() {
  const { items, addItem, removeItem, updateItem, clearItems } = useQuote();
  const [selectedSlug, setSelectedSlug] = useState(PRODUCTS[0].slug);
  const [form, setForm] = useState({
    companyName: "",
    contactName: "",
    email: "",
    phone: "",
    country: "",
    destinationPort: "",
    incoterm: INCOTERMS[0],
    targetTimeline: "Within 30 days",
    notes: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState<{ referenceId: string; count: number } | null>(null);

  const handleQuickAdd = () => {
    const prod = PRODUCTS.find((p) => p.slug === selectedSlug);
    if (!prod) return;
    addItem({
      slug: prod.slug,
      name: prod.name,
      quantity: 16,
      unit: "MT",
      packaging: prod.packagingOptions[0] ?? PACKAGING_TYPES[0],
    });
  };

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (items.length === 0) {
      setError("Please add at least one castor oil grade or derivative to your quote list.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, items }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Unable to submit quote request.");
      } else {
        setConfirmation({ referenceId: data.referenceId, count: items.length });
        clearItems();
        setForm({
          companyName: "",
          contactName: "",
          email: "",
          phone: "",
          country: "",
          destinationPort: "",
          incoterm: INCOTERMS[0],
          targetTimeline: "Within 30 days",
          notes: "",
        });
      }
    } catch {
      setError("Network error while submitting your RFQ. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (confirmation) {
    return (
      <div className="max-w-2xl mx-auto bg-[#FAF7F2] border border-[#E7DDD0] rounded-3xl p-10 text-center space-y-5">
        <div className="w-14 h-14 rounded-full bg-white border border-[#E7DDD0] flex items-center justify-center mx-auto text-[#9A6324]">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h2 className="font-display text-4xl font-medium text-[#1F1A15]">RFQ Submitted Successfully</h2>
        <p className="text-[15px] text-[#665B50] leading-relaxed">
          Your bulk quotation request covering <span className="font-semibold text-[#1F1A15]">{confirmation.count}</span>{" "}
          product line(s) has been logged with our export desk. Expect formal pricing and lead-time details within 24 hours.
        </p>
        <div className="inline-block rounded-full bg-white border border-[#E7DDD0] px-5 py-2 text-[13px] font-semibold text-[#9A6324]">
          RFQ Reference: {confirmation.referenceId}
        </div>
        <div className="pt-3">
          <button
            type="button"
            onClick={() => setConfirmation(null)}
            className="rounded-full bg-[#9A6324] hover:bg-[#744716] text-white px-7 py-3 text-[13.5px] font-medium transition-colors cursor-pointer"
          >
            Create Another Quote
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      {/* Left: Selected Product Lines */}
      <div className="lg:col-span-7 space-y-6">
        <div className="bg-white border border-[#E7DDD0] rounded-2xl p-5 sm:p-7">
          <h2 className="text-[16px] font-semibold text-[#1F1A15]">1. Select Product Grades &amp; Volume</h2>
          <p className="text-[13px] text-[#665B50] mt-1">
            Add one or more grades to build a consolidated FCL or LCL export inquiry.
          </p>

          <div className="mt-5 flex flex-col sm:flex-row gap-3">
            <select
              value={selectedSlug}
              onChange={(e) => setSelectedSlug(e.target.value)}
              className="flex-1 rounded-xl border border-[#E7DDD0] bg-[#FAF7F2] focus:bg-white focus:border-[#9A6324] focus:outline-none px-4 py-3 min-h-[44px] text-[16px] sm:text-[13.5px]"
            >
              {PRODUCTS.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name} (HS {p.hsCode})
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={handleQuickAdd}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#9A6324] hover:bg-[#744716] text-white px-5 py-3 text-[13.5px] font-medium transition-colors shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Add Grade
            </button>
          </div>

          {/* Line items */}
          <div className="mt-6 space-y-4">
            {items.length === 0 ? (
              <div className="border border-dashed border-[#D8CBB8] rounded-xl p-8 text-center bg-[#FAF7F2]/60">
                <p className="text-[14px] text-[#665B50]">
                  Your quote list is empty. Select a grade above and click <span className="font-semibold text-[#1F1A15]">Add Grade</span>.
                </p>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.slug}
                  className="border border-[#E7DDD0] rounded-xl p-4 bg-[#FAF7F2]/70 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-[14.5px] font-semibold text-[#1F1A15]">{item.name}</p>
                    <button
                      type="button"
                      onClick={() => removeItem(item.slug)}
                      className="text-[#8A7D6F] hover:text-red-700 p-1 cursor-pointer"
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.12em] text-[#665B50] mb-1">
                        Quantity
                      </label>
                      <input
                        type="number"
                        min={1}
                        value={item.quantity}
                        onChange={(e) => updateItem(item.slug, { quantity: Number(e.target.value) || 1 })}
                        className="w-full rounded-lg border border-[#E7DDD0] bg-white px-3 py-2 min-h-[42px] text-[16px] sm:text-[13px]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.12em] text-[#665B50] mb-1">
                        Unit
                      </label>
                      <select
                        value={item.unit}
                        onChange={(e) => updateItem(item.slug, { unit: e.target.value })}
                        className="w-full rounded-lg border border-[#E7DDD0] bg-white px-3 py-2 min-h-[42px] text-[16px] sm:text-[13px]"
                      >
                        <option value="MT">Metric Tons (MT)</option>
                        <option value="20' FCL">20&apos; FCL Container</option>
                        <option value="40' FCL">40&apos; FCL Container</option>
                        <option value="Drums">Drums (200 kg)</option>
                        <option value="IBC Totes">IBC Totes (950 kg)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.12em] text-[#665B50] mb-1">
                        Packaging
                      </label>
                      <select
                        value={item.packaging}
                        onChange={(e) => updateItem(item.slug, { packaging: e.target.value })}
                        className="w-full rounded-lg border border-[#E7DDD0] bg-white px-3 py-2 min-h-[42px] text-[16px] sm:text-[13px]"
                      >
                        {PACKAGING_TYPES.map((pkg) => (
                          <option key={pkg} value={pkg}>
                            {pkg}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Shipping Preferences */}
        <div className="bg-white border border-[#E7DDD0] rounded-2xl p-5 sm:p-7 space-y-5">
          <h2 className="text-[16px] font-semibold text-[#1F1A15]">2. Delivery &amp; Incoterms</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#665B50] mb-2">
                Preferred Incoterm
              </label>
              <select
                value={form.incoterm}
                onChange={(e) => setForm({ ...form, incoterm: e.target.value })}
                className="w-full rounded-xl border border-[#E7DDD0] bg-[#FAF7F2] focus:bg-white focus:border-[#9A6324] focus:outline-none px-4 py-3 min-h-[44px] text-[16px] sm:text-[13.5px]"
              >
                {INCOTERMS.map((term) => (
                  <option key={term} value={term}>
                    {term}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#665B50] mb-2">
                Target Dispatch Timeline
              </label>
              <select
                value={form.targetTimeline}
                onChange={(e) => setForm({ ...form, targetTimeline: e.target.value })}
                className="w-full rounded-xl border border-[#E7DDD0] bg-[#FAF7F2] focus:bg-white focus:border-[#9A6324] focus:outline-none px-4 py-3 min-h-[44px] text-[16px] sm:text-[13.5px]"
              >
                <option>Immediate / Spot Order</option>
                <option>Within 30 days</option>
                <option>Quarterly Contract</option>
                <option>Annual Supply Agreement</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#665B50] mb-2">
                Destination Country *
              </label>
              <input
                type="text"
                required
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
                placeholder="e.g., Germany, USA, Japan"
                className="w-full rounded-xl border border-[#E7DDD0] bg-[#FAF7F2] focus:bg-white focus:border-[#9A6324] focus:outline-none px-4 py-3 min-h-[44px] text-[16px] sm:text-[13.5px]"
              />
            </div>
            <div>
              <label className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#665B50] mb-2">
                Destination Sea Port
              </label>
              <input
                type="text"
                value={form.destinationPort}
                onChange={(e) => setForm({ ...form, destinationPort: e.target.value })}
                placeholder="e.g., Rotterdam, Houston, Busan"
                className="w-full rounded-xl border border-[#E7DDD0] bg-[#FAF7F2] focus:bg-white focus:border-[#9A6324] focus:outline-none px-4 py-3 min-h-[44px] text-[16px] sm:text-[13.5px]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Right: Buyer Contact & Summary */}
      <div className="lg:col-span-5">
        <div className="bg-[#FAF7F2] border border-[#E7DDD0] rounded-2xl p-5 sm:p-7 space-y-5 lg:sticky lg:top-28">
          <h2 className="text-[16px] font-semibold text-[#1F1A15]">3. Company Details</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#665B50] mb-1.5">
                Company Name *
              </label>
              <input
                type="text"
                required
                value={form.companyName}
                onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                placeholder="Registered company name"
                className="w-full rounded-xl border border-[#E7DDD0] bg-white focus:border-[#9A6324] focus:outline-none px-4 py-2.5 min-h-[44px] text-[16px] sm:text-[13.5px]"
              />
            </div>
            <div>
              <label className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#665B50] mb-1.5">
                Contact Person *
              </label>
              <input
                type="text"
                required
                value={form.contactName}
                onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                placeholder="Procurement / Sourcing Manager"
                className="w-full rounded-xl border border-[#E7DDD0] bg-white focus:border-[#9A6324] focus:outline-none px-4 py-2.5 min-h-[44px] text-[16px] sm:text-[13.5px]"
              />
            </div>
            <div>
              <label className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#665B50] mb-1.5">
                Business Email *
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="procurement@company.com"
                className="w-full rounded-xl border border-[#E7DDD0] bg-white focus:border-[#9A6324] focus:outline-none px-4 py-2.5 min-h-[44px] text-[16px] sm:text-[13.5px]"
              />
            </div>
            <div>
              <label className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#665B50] mb-1.5">
                Phone / WhatsApp
              </label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+Country code & number"
                className="w-full rounded-xl border border-[#E7DDD0] bg-white focus:border-[#9A6324] focus:outline-none px-4 py-2.5 min-h-[44px] text-[16px] sm:text-[13.5px]"
              />
            </div>
            <div>
              <label className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#665B50] mb-1.5">
                Additional Requirements / Custom Specs
              </label>
              <textarea
                rows={3}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Special certifications (Organic/Kosher), heating pad for flexitank, SGS inspection, sample request..."
                className="w-full rounded-xl border border-[#E7DDD0] bg-white focus:border-[#9A6324] focus:outline-none px-4 py-2.5 min-h-[44px] text-[16px] sm:text-[13.5px] resize-none"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-[#E7DDD0] flex items-center justify-between text-[13px]">
            <span className="text-[#665B50]">Selected Grades</span>
            <span className="font-semibold text-[#1F1A15]">{items.length} item(s)</span>
          </div>

          {error && (
            <p className="text-[12.5px] text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#9A6324] hover:bg-[#744716] disabled:opacity-60 text-white px-7 py-3.5 text-[14px] font-medium transition-colors cursor-pointer shadow-sm"
          >
            <Send className="w-4 h-4" />
            {loading ? "Submitting RFQ..." : "Submit Bulk Quote Request"}
          </button>

          <p className="text-[11.5px] text-[#665B50] text-center">
            Formal quotation, freight estimate, and COA copy delivered within 24 business hours.
          </p>
        </div>
      </div>
    </form>
  );
}
