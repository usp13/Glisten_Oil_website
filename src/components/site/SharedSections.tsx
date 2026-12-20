"use client";

import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, CheckCircle2, Send, Sparkles } from "lucide-react";
import { Reveal } from "./Reveal";

export function PageHero({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: ReactNode;
  sub: string;
}) {
  return (
    <section className="pt-36 pb-16 lg:pt-48 lg:pb-28 bg-navy-dark text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-50 bg-[radial-gradient(ellipse_at_top_right,color-mix(in_oklab,var(--gold)_18%,transparent),transparent_60%),radial-gradient(ellipse_at_bottom_left,color-mix(in_oklab,var(--green)_25%,transparent),transparent_60%)]" />
      <div className="container-x relative">
        <Reveal className="max-w-4xl">
          <span className="eyebrow" style={{ color: "var(--gold-soft)" }}>
            {eyebrow}
          </span>
          <h1 className="font-display text-white text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.05] tracking-[-0.025em] mt-5 text-balance">
            {title}
          </h1>
          <p className="mt-6 text-base sm:text-lg text-white/70 max-w-2xl">{sub}</p>
        </Reveal>
      </div>
    </section>
  );
}

export function CTABanner({ image }: { image: string }) {
  return (
    <section className="py-20 lg:py-24 bg-white">
      <div className="container-x">
        <Reveal>
          <div className="relative rounded-3xl overflow-hidden p-8 sm:p-12 lg:p-20 text-white">
            <img
              src={image}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-dark via-navy-dark/85 to-navy-dark/40" />
            <div className="relative max-w-2xl">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
                Let&apos;s make your next shipment <span className="italic text-gold-soft">effortless.</span>
              </h2>
              <p className="mt-5 text-white/70 max-w-lg">
                Share your specs and destination — get a transparent quote within 24 hours.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/inquiry" className="btn-primary">
                  Request a Quote <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/contact" className="btn-ghost">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ComingSoon({ compact = false }: { compact?: boolean }) {
  return (
    <section
      className={`${compact ? "py-20" : "py-28 lg:py-36"} bg-navy-dark text-white relative overflow-hidden`}
    >
      <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_85%_15%,color-mix(in_oklab,var(--gold)_28%,transparent),transparent_55%),radial-gradient(circle_at_10%_90%,color-mix(in_oklab,var(--green)_30%,transparent),transparent_55%)]" />
      <div className="container-x relative">
        <Reveal className="max-w-2xl mx-auto text-center">
          <span
            className="eyebrow inline-flex items-center gap-2"
            style={{ color: "var(--gold-soft)" }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Coming Soon
          </span>
          <h2 className="font-display text-white text-[clamp(1.8rem,3.5vw,2.8rem)] leading-[1.15] tracking-[-0.02em] mt-6 text-balance">
            More products are <span className="italic text-gold-soft">coming soon.</span>
          </h2>
          <p className="mt-4 text-white/70 leading-relaxed max-w-lg mx-auto">
            Stay tuned — we are expanding our product portfolio with new products very soon.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    country: "",
    email: "",
    phone: "",
    product: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [refId, setRefId] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          company: form.company,
          email: form.email,
          phone: form.phone,
          topic: `${form.product || "Castor Oil Inquiry"} (${form.country || "Global"})`,
          message: form.message || `Product requirement: ${form.product}. Destination: ${form.country}.`,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Unable to send inquiry. Please try again.");
      } else {
        setRefId(data.referenceId ?? "SENT");
        setForm({ name: "", company: "", country: "", email: "", phone: "", product: "", message: "" });
      }
    } catch {
      setError("Network error. Please try again shortly.");
    } finally {
      setLoading(false);
    }
  }

  if (refId) {
    return (
      <div
        className="p-8 lg:p-10 rounded-3xl border border-border text-center space-y-4"
        style={{ background: "color-mix(in oklab, var(--cream) 60%, white)" }}
      >
        <div className="w-12 h-12 rounded-full bg-green/10 text-green flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="font-display text-3xl text-navy">Inquiry Received</h3>
        <p className="text-muted-foreground max-w-md mx-auto">
          Thank you for contacting Glisten International. Our export desk will reply within one business day.
        </p>
        <div className="inline-block rounded-full bg-white border border-border px-4 py-1.5 text-sm font-medium text-navy">
          Reference ID: {refId}
        </div>
        <div className="pt-2">
          <button
            type="button"
            onClick={() => setRefId("")}
            className="text-sm font-medium text-green-dark hover:underline cursor-pointer"
          >
            Send another inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-cream p-6 sm:p-8 lg:p-10 rounded-3xl border border-border space-y-5"
      style={{ background: "color-mix(in oklab, var(--cream) 60%, white)" }}
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <Field
          label="Name"
          name="name"
          required
          value={form.name}
          onChange={(v) => setForm({ ...form, name: v })}
        />
        <Field
          label="Company Name"
          name="company"
          required
          value={form.company}
          onChange={(v) => setForm({ ...form, company: v })}
        />
        <Field
          label="Country"
          name="country"
          required
          value={form.country}
          onChange={(v) => setForm({ ...form, country: v })}
        />
        <Field
          label="Email"
          name="email"
          type="email"
          required
          value={form.email}
          onChange={(v) => setForm({ ...form, email: v })}
        />
        <Field
          label="Phone"
          name="phone"
          type="tel"
          value={form.phone}
          onChange={(v) => setForm({ ...form, phone: v })}
        />
        <Field
          label="Product Requirement"
          name="product"
          required
          value={form.product}
          onChange={(v) => setForm({ ...form, product: v })}
        />
      </div>
      <div>
        <label htmlFor="message" className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="mt-2 w-full bg-white border border-border rounded-xl px-4 py-3 text-base sm:text-sm text-navy focus:border-green focus:ring-2 focus:ring-green/15 outline-none transition-all resize-none"
          placeholder="Tell us about your volume, destination port and required Incoterms..."
        />
      </div>
      {error && (
        <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5">
          {error}
        </p>
      )}
      <button type="submit" className="btn-primary w-full sm:w-auto cursor-pointer" disabled={loading}>
        {loading ? "Sending..." : <>Send Inquiry <Send className="w-4 h-4" /></>}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  value,
  onChange,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label htmlFor={name} className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
        {label}
        {required && <span className="text-green ml-1">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full bg-white border border-border rounded-xl px-4 py-3 text-base sm:text-sm text-navy focus:border-green focus:ring-2 focus:ring-green/15 outline-none transition-all"
      />
    </div>
  );
}
