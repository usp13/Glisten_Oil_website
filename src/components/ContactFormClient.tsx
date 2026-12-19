"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";

export function ContactFormClient() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    topic: "General Export Inquiry",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successRef, setSuccessRef] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccessRef("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Unable to send your message. Please try again.");
      } else {
        setSuccessRef(data.referenceId);
        setForm({
          name: "",
          company: "",
          email: "",
          phone: "",
          topic: "General Export Inquiry",
          message: "",
        });
      }
    } catch {
      setError("Network error. Please try again shortly.");
    } finally {
      setLoading(false);
    }
  }

  if (successRef) {
    return (
      <div className="bg-[#FAF7F2] border border-[#E7DDD0] rounded-2xl p-8 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-white border border-[#E7DDD0] flex items-center justify-center mx-auto text-[#9A6324]">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="font-display text-3xl text-[#1F1A15]">Inquiry Received</h3>
        <p className="text-[14px] text-[#665B50] max-w-md mx-auto">
          Thank you for reaching out to Glisten International. Our export team will respond within one business day.
        </p>
        <p className="inline-block rounded-full bg-white border border-[#E7DDD0] px-4 py-1.5 text-[12.5px] font-semibold text-[#9A6324]">
          Reference ID: {successRef}
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={() => setSuccessRef("")}
            className="text-[13px] font-medium text-[#744716] hover:underline cursor-pointer"
          >
            Send another inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-[#E7DDD0] rounded-2xl p-5 sm:p-9 space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#665B50] mb-2">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your full name"
            className="w-full rounded-xl border border-[#E7DDD0] bg-[#FAF7F2] focus:bg-white focus:border-[#9A6324] focus:outline-none px-4 py-3 min-h-[46px] text-[16px] sm:text-[14px]"
          />
        </div>
        <div>
          <label className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#665B50] mb-2">
            Company Name
          </label>
          <input
            type="text"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder="Organization"
            className="w-full rounded-xl border border-[#E7DDD0] bg-[#FAF7F2] focus:bg-white focus:border-[#9A6324] focus:outline-none px-4 py-3 min-h-[46px] text-[16px] sm:text-[14px]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#665B50] mb-2">
            Business Email *
          </label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="name@company.com"
            className="w-full rounded-xl border border-[#E7DDD0] bg-[#FAF7F2] focus:bg-white focus:border-[#9A6324] focus:outline-none px-4 py-3 min-h-[46px] text-[16px] sm:text-[14px]"
          />
        </div>
        <div>
          <label className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#665B50] mb-2">
            Phone / WhatsApp
          </label>
          <input
            type="text"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+1 / +44 / +91..."
            className="w-full rounded-xl border border-[#E7DDD0] bg-[#FAF7F2] focus:bg-white focus:border-[#9A6324] focus:outline-none px-4 py-3 min-h-[46px] text-[16px] sm:text-[14px]"
          />
        </div>
      </div>

      <div>
        <label className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#665B50] mb-2">
          Inquiry Topic
        </label>
        <select
          value={form.topic}
          onChange={(e) => setForm({ ...form, topic: e.target.value })}
          className="w-full rounded-xl border border-[#E7DDD0] bg-[#FAF7F2] focus:bg-white focus:border-[#9A6324] focus:outline-none px-4 py-3 min-h-[46px] text-[16px] sm:text-[14px]"
        >
          <option>General Export Inquiry</option>
          <option>Lab / Evaluation Sample Request</option>
          <option>Distributor / Regional Partnership</option>
          <option>Quality, COA &amp; Compliance Docs</option>
          <option>Private Label / OEM Inquiry</option>
        </select>
      </div>

      <div>
        <label className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#665B50] mb-2">
          Message *
        </label>
        <textarea
          rows={5}
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us about your application, estimated volume, or documentation requirements..."
          className="w-full rounded-xl border border-[#E7DDD0] bg-[#FAF7F2] focus:bg-white focus:border-[#9A6324] focus:outline-none px-4 py-3 min-h-[46px] text-[16px] sm:text-[14px] resize-none"
        />
      </div>

      {error && <p className="text-[13px] text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-2.5">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#9A6324] hover:bg-[#744716] disabled:opacity-60 text-white px-8 py-3.5 min-h-[48px] text-[14px] font-medium transition-colors cursor-pointer"
      >
        <Send className="w-4 h-4" />
        {loading ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
