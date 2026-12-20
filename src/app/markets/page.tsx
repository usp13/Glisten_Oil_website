import type { Metadata } from "next";
import { Globe2, MapPin } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/site/Reveal";
import { PageHero, CTABanner } from "@/components/site/SharedSections";

export const metadata: Metadata = {
  title: "Export Markets",
  description:
    "Target export shipping lanes and major global discharge ports served from Mundra and Kandla ports in Gujarat, India.",
};

const regions = [
  { name: "Europe", ports: "Rotterdam · Hamburg · Antwerp · Genoa", transit: "22 – 28 days avg transit" },
  { name: "USA & Canada", ports: "New York · Houston · Vancouver", transit: "28 – 36 days avg transit" },
  { name: "South America", ports: "Santos · Buenos Aires · Callao", transit: "30 – 38 days avg transit" },
  { name: "Middle East", ports: "Jebel Ali · Dammam · Sohar", transit: "6 – 12 days avg transit" },
  { name: "Africa", ports: "Durban · Mombasa · Lagos", transit: "14 – 24 days avg transit" },
  { name: "Southeast Asia", ports: "Singapore · Port Klang · HCMC", transit: "12 – 20 days avg transit" },
];

export default function MarketsPage() {
  return (
    <>
      <PageHero
        eyebrow="Export Lanes"
        title={
          <>
            Delivering Indian excellence to{" "}
            <em className="not-italic font-display italic text-gold-soft">global ports.</em>
          </>
        }
        sub="Export-ready shipping routes from Mundra and Kandla — backed by freight forwarding, flexible Incoterms, and complete customs documentation."
      />

      <section className="py-20 lg:py-28 bg-white">
        <div className="container-x">
          <Stagger className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regions.map((r) => (
              <StaggerItem key={r.name}>
                <div className="group h-full p-8 rounded-2xl border border-border hover:border-green hover:bg-green/[0.02] transition-all">
                  <div className="flex items-center gap-3">
                    <Globe2 className="w-6 h-6 text-green" strokeWidth={1.5} />
                    <h3 className="font-display text-2xl text-navy">{r.name}</h3>
                  </div>
                  <div className="mt-6 flex items-start gap-2 text-sm text-navy font-medium">
                    <MapPin className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                    <span>{r.ports}</span>
                  </div>
                  <p className="mt-3 text-xs uppercase tracking-[0.16em] text-muted-foreground">
                    {r.transit}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="py-20 bg-navy-dark text-white text-center">
        <div className="container-x">
          <Reveal>
            <p className="font-display text-3xl lg:text-5xl text-white max-w-3xl mx-auto leading-tight">
              &ldquo;Wherever industry needs castor oil,{" "}
              <span className="italic text-gold-soft">we ship it.&rdquo;</span>
            </p>
          </Reveal>
        </div>
      </section>

      <CTABanner image="/agri/export.jpg" />
    </>
  );
}
