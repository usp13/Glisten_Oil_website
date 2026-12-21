import type { Metadata } from "next";
import { Mail, Phone, MapPin, MessageCircle, Clock, Instagram } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { ContactForm, PageHero } from "@/components/site/SharedSections";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Glisten International for castor oil inquiries, quotations and partnership opportunities.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let&apos;s start a{" "}
            <em className="not-italic font-display italic text-gold-soft">conversation.</em>
          </>
        }
        sub="Tell us about your requirement — our export desk responds within one business day."
      />

      <section className="py-20 lg:py-24 bg-white">
        <div className="container-x grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <Reveal>
              <span className="eyebrow">Business Information</span>
              <h2 className="font-display text-3xl text-navy mt-5">
                Glisten <br />
                International
              </h2>
              <p className="mt-5 text-muted-foreground">
                Reach our export desk directly via email, phone, WhatsApp, or Instagram.
              </p>
            </Reveal>

            <div className="space-y-3 pt-4">
              {[
                {
                  Icon: Mail,
                  label: "Email",
                  value: COMPANY.email,
                  href: `mailto:${COMPANY.email}`,
                  external: false,
                },
                {
                  Icon: Phone,
                  label: "Phone",
                  value: COMPANY.phone,
                  href: `tel:${COMPANY.phoneHref}`,
                  external: false,
                },
                {
                  Icon: Instagram,
                  label: "Instagram",
                  value: COMPANY.instagramHandle,
                  href: COMPANY.instagramUrl,
                  external: true,
                },
                { Icon: MapPin, label: "Office Address", value: COMPANY.hqAddress, external: false },
                { Icon: Clock, label: "Hours", value: "Mon – Sat · 9:00 to 18:00 IST", external: false },
              ].map(({ Icon, label, value, href, external }) => (
                <a
                  key={label}
                  href={href ?? "#"}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="flex items-start gap-4 p-5 rounded-2xl border border-border hover:border-green transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-green/10 flex items-center justify-center group-hover:bg-green group-hover:text-white transition-colors shrink-0">
                    <Icon className="w-4 h-4 text-green group-hover:text-white" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                      {label}
                    </div>
                    <div className="text-navy font-medium mt-0.5 break-all">{value}</div>
                  </div>
                </a>
              ))}
            </div>

            <a
              href={`https://wa.me/${COMPANY.whatsappHref}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 bg-green text-white px-5 py-3 rounded-full font-medium hover:bg-green-dark transition-colors"
            >
              <MessageCircle className="w-4 h-4" fill="white" stroke="none" /> WhatsApp Us
            </a>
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
