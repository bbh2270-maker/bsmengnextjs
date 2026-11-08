import { Metadata } from "next";
import { ArrowUpRight, Check } from "lucide-react";
import { generatePageMetadata } from "@/lib/metadata";
import { getServiceSchema, getBreadcrumbSchema } from "@/lib/schemas";
import { ServicePageLayout } from "@/components/site/ServicePageLayout";
import { contact } from "@/lib/contact";
import { Button } from "@/components/ui/button";
import content from "@/components/site/awning-original.json";

export const metadata: Metadata = generatePageMetadata({
  title: "Awning Contractor Singapore | Canvas, Glass & Polycarbonate Roofs",
  description: "BSM Engineering is a trusted awning and canopy contractor in Singapore. We design, install, repair and maintain canvas, glass, and polycarbonate awnings for commercial and residential properties.",
  path: "/awning-work",
  image: "/__l5e/assets-v1/491ccf2e-1ce2-4cb4-b300-b676a65ff926/awning-cover.png",
  keywords: [
    "awning contractor Singapore",
    "canopy contractor Singapore",
    "glass awning installation",
    "polycarbonate awning Singapore",
    "canvas awning Singapore",
    "outdoor sunshade contractor",
  ],
});

const typeImages: Record<string, string> = {
  "awning-canvas": "/__l5e/assets-v1/a6315ab1-eca1-483a-ad7e-24e775b3e04e/awning-canvas.jpg",
  "awning-glass": "/__l5e/assets-v1/d6eba95c-9f20-40ec-bdd1-ea7a33143b6c/awning-glass.jpg",
  "awning-poly": "/__l5e/assets-v1/393d1611-987a-4b18-83fa-e6ebcdf3d62a/awning-poly.jpg",
};

const coverUrl = "/__l5e/assets-v1/491ccf2e-1ce2-4cb4-b300-b676a65ff926/awning-cover.png";

const enquiry = `mailto:${contact.emails[0]}?subject=${encodeURIComponent("Awning Work enquiry")}`;

function Paragraphs({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="space-y-4 text-sm leading-7 text-muted-foreground">
      {paragraphs.map((text, index) => (
        <p key={index}>{text}</p>
      ))}
    </div>
  );
}

function WorkList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-6">
          <Check className="mt-1 h-4 w-4 shrink-0 text-brand" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function AwningPage() {
  const serviceSchema = getServiceSchema({
    title: "Awning & Canopy Contractor Singapore",
    description: "End-to-end awning and canopy design, installation, and repair in Singapore for commercial and residential properties.",
    path: "/awning-work",
    image: coverUrl,
  });

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: "Awning Work", url: "/awning-work" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServicePageLayout title="Awning Work" image={coverUrl} imageAlt="Awning installation work in Singapore">
        <section id="overview" className="scroll-mt-24">
          <p className="mb-3 text-xs font-bold uppercase text-brand">Awning Contractor Singapore</p>
          <h1 className="mb-5 max-w-2xl font-display text-3xl font-extrabold leading-tight text-navy">
            Awning Contractor for Commercial and Residential Properties
          </h1>
          <Paragraphs paragraphs={content.intro} />
          <div className="mt-7 grid items-start gap-6 xl:grid-cols-2">
            <div>
              <h2 className="mb-5 border-l-2 border-brand pl-3 text-sm font-bold uppercase text-navy">Our Scope of Awning Work</h2>
              <WorkList items={content.scope} />
            </div>
            <img src={coverUrl} alt="Awning service and canopy installation in Singapore" className="aspect-[4/3] w-full rounded-md border border-border object-cover" loading="lazy" />
          </div>
          <div className="my-7 border-l-4 border-brand bg-offwhite p-5">
            <h3 className="mb-3 font-display text-lg font-bold text-navy">Why Choose BSM Engineering?</h3>
            <p className="text-sm leading-7 text-muted-foreground">{content.whyChoose}</p>
          </div>
        </section>

        <section className="py-7">
          <h2 className="mb-7 border-b border-border pb-5 font-display text-2xl font-extrabold leading-snug text-navy">
            BSM Provide the Following Types of Awning Work
          </h2>
          <div className="grid gap-5 sm:grid-cols-3">
            {content.types.map((type, index) => (
              <article key={type.title} className="group overflow-hidden rounded-md border border-border bg-background transition hover:shadow-lg">
                <a href={enquiry} aria-label={`Enquire about ${type.title}`}>
                  <img src={typeImages[type.image]} alt={`${type.title} installation in Singapore`} className="aspect-[4/3] w-full object-cover transition-transform motion-safe:group-hover:scale-105" loading="lazy" />
                  <div className="flex items-center justify-between gap-2 border-t border-border p-4">
                    <h3 className="text-sm font-bold text-navy">{type.title}</h3>
                    <span className="text-xs font-semibold text-brand">0{index + 1}</span>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-border bg-offwhite p-6 sm:p-7">
          <h2 className="mb-5 font-display text-2xl font-extrabold leading-snug text-navy">{content.quality.title}</h2>
          <Paragraphs paragraphs={content.quality.paragraphs} />
        </section>

        <section className="py-9">
          <h2 className="mb-5 font-display text-2xl font-extrabold leading-snug text-navy">{content.services.title}</h2>
          <Paragraphs paragraphs={[content.services.intro]} />
          <div className="mt-7 divide-y divide-border border-t border-border">
            {content.services.items.map((item, index) => (
              <div key={item.title} className="grid gap-3 py-5 sm:grid-cols-[0.8fr_1.6fr]">
                <h3 className="flex gap-3 text-base font-bold text-navy">
                  <span className="text-sm text-brand">{String(index + 1).padStart(2, "0")}</span>
                  {item.title}
                </h3>
                <p className="text-sm leading-7 text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
          <Button asChild className="mt-6 bg-brand text-on-dark hover:bg-brand-accent">
            <a href="#quick-contact">Request a quote <ArrowUpRight className="ml-1 h-4 w-4" /></a>
          </Button>
        </section>
      </ServicePageLayout>
    </>
  );
}
