import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { ContactForm, PageHero } from "@/components/site/SharedSections";

export const metadata: Metadata = {
  title: "Request a Quote",
  description: "Request a transparent castor oil quote — FOB, CIF and DDP pricing within 24 hours.",
};

export default function InquiryPage() {
  return (
    <>
      <PageHero
        eyebrow="Request a Quote"
        title={
          <>
            Get a transparent quote in{" "}
            <em className="not-italic font-display italic text-gold-soft">24 hours.</em>
          </>
        }
        sub="Tell us your specs, destination port and Incoterm — we'll respond with detailed pricing and lead times."
      />

      <section className="py-20 lg:py-24 bg-white">
        <div className="container-x grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <Reveal>
              <span className="eyebrow">What Happens Next</span>
              <h2 className="font-display text-3xl text-navy mt-5">A clear, four-step process.</h2>
            </Reveal>
            <ul className="mt-10 space-y-5">
              {[
                "We review your inquiry and confirm product availability.",
                "Our export desk sends a detailed quotation with FOB / CIF / DDP options.",
                "We share COA samples and answer technical questions.",
                "Order is confirmed, QC scheduled, shipment booked.",
              ].map((step, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <li className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-green text-white text-sm font-medium flex items-center justify-center flex-shrink-0">
                      {i + 1}
                    </div>
                    <div className="text-navy pt-1">{step}</div>
                  </li>
                </Reveal>
              ))}
            </ul>
            <div
              className="mt-10 p-6 rounded-2xl bg-cream border border-border"
              style={{ background: "color-mix(in oklab, var(--cream) 60%, white)" }}
            >
              <div className="flex items-center gap-2 text-green font-medium">
                <CheckCircle2 className="w-5 h-5" /> Response guarantee
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                Every inquiry receives a personalized response from our export desk within one
                business day, Monday to Saturday.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
