import { Metadata } from "next";
import { ArrowUpRight, Check } from "lucide-react";
import { getPageBySlug } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";
import { getServiceSchema, getBreadcrumbSchema } from "@/lib/schemas";
import { ServicePageLayout } from "@/components/site/ServicePageLayout";
import { contact } from "@/lib/contact";
import { Button } from "@/components/ui/button";
import content from "@/components/site/reinstatement-original.json";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageBySlug('reinstatement-hacking-work');

  return buildPageMetadata(page?.seo, {
    fallbackTitle: "Reinstatement Contractor Singapore | Commercial & Office Hacking Works",
    fallbackDescription: "BCA-registered reinstatement contractor in Singapore. BSM Engineering provides office, commercial, retail shop and industrial reinstatement, partition hacking, floor removal & handover restoration.",
    path: "/reinstatement-hacking-work",
    image: "/assets/svc-hacking.jpg",
  });
}

const properties = [
  { title: "Commercial Property", image: "/__l5e/assets-v1/f6b11232-3caa-477c-81e6-e220f251ed41/reinstatement-1.jpg" },
  { title: "Office & Shops", image: "/__l5e/assets-v1/cb2cc43b-d890-4b52-866c-e5af843a879e/reinstatement-2.jpg" },
  { title: "Private Property", image: "/__l5e/assets-v1/17c4f184-36b3-4fd8-8ee3-816fe2d74b99/reinstatement-3.png" },
];

const scopeImage = "/__l5e/assets-v1/8a99f077-2800-4c04-aef6-d71090d84ae5/reinstatement-0.png";

const enquiry = `mailto:${contact.emails[0]}?subject=${encodeURIComponent("Reinstatement & Hacking enquiry")}`;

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

function DetailRows({ group }: { group: { title: string; items: string[]; paragraphs: string[] } }) {
  return (
    <section className="border-t border-border py-9">
      <h2 className="mb-6 font-display text-2xl font-extrabold leading-snug text-navy">{group.title}</h2>
      <div className="divide-y divide-border">
        {group.items.map((item, index) => (
          <div key={item} className="grid gap-3 py-5 sm:grid-cols-[0.8fr_1.6fr]">
            <h3 className="flex gap-3 text-base font-bold text-navy">
              <span className="text-sm text-brand">{String(index + 1).padStart(2, "0")}</span>
              {item.replace(/:$/, "")}
            </h3>
            <p className="text-sm leading-7 text-muted-foreground">{group.paragraphs[index]}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default async function ReinstatementPage() {
  const page = await getPageBySlug('reinstatement-hacking-work');

  const serviceSchema = getServiceSchema({
    title: "Reinstatement & Hacking Work Singapore",
    description: "BSM Engineering provides commercial, office, retail shop and private property reinstatement, demolition and hacking services in Singapore.",
    path: "/reinstatement-hacking-work",
    image: "/assets/svc-hacking.jpg",
  });

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: "Reinstatement & Hacking Work", url: "/reinstatement-hacking-work" },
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
      <ServicePageLayout title="Reinstatement & Hacking" image="/assets/svc-hacking.jpg" imageAlt="Interior hacking and reinstatement work Singapore">
        <section id="overview" className="scroll-mt-24">
          <p className="mb-3 text-xs font-bold uppercase text-brand">Reinstatement & Hacking Work Singapore</p>
          <h1 className="mb-5 max-w-2xl font-display text-3xl font-extrabold leading-tight text-navy">
            We Reinstate Commercial and Industrial Properties
          </h1>
          <Paragraphs paragraphs={[content.intro]} />
          <div className="mt-7 grid items-start gap-6 xl:grid-cols-2">
            <div>
              <h2 className="mb-5 border-l-2 border-brand pl-3 text-sm font-bold uppercase text-navy">Our Scope of Work</h2>
              <WorkList items={content.scope} />
            </div>
            <img src={scopeImage} alt="Office and commercial reinstatement works in Singapore" className="aspect-[4/3] w-full rounded-md border border-border object-cover" loading="lazy" />
          </div>
          <h3 className="mb-4 mt-8 font-display text-xl font-extrabold text-navy">{content.choosing.title}</h3>
          <Paragraphs paragraphs={content.choosing.paragraphs} />
          <div className="my-7 border-l-4 border-brand bg-offwhite p-5">
            <h3 className="mb-3 font-display text-lg font-bold text-navy">{content.importance.title}</h3>
            <Paragraphs paragraphs={content.importance.paragraphs} />
          </div>
        </section>

        <section className="py-7">
          <h2 className="mb-7 border-b border-border pb-5 font-display text-2xl font-extrabold leading-snug text-navy">{content.services.title}</h2>
          <div className="mb-7 grid gap-5 sm:grid-cols-3">
            {properties.map((property, index) => (
              <article key={property.title} className="group overflow-hidden rounded-md border border-border bg-background transition hover:shadow-lg">
                <a href={enquiry} aria-label={`Enquire about ${property.title}`}>
                  <img src={property.image} alt={`${property.title} reinstatement in Singapore`} className="aspect-[4/3] w-full object-cover transition-transform motion-safe:group-hover:scale-105" loading="lazy" />
                  <div className="flex items-center justify-between gap-2 border-t border-border p-4">
                    <h3 className="text-sm font-bold text-navy">{property.title}</h3>
                    <span className="text-xs font-semibold text-brand">0{index + 1}</span>
                  </div>
                </a>
              </article>
            ))}
          </div>
          <Paragraphs paragraphs={content.services.paragraphs} />
          <div className="mt-5">
            <WorkList items={content.services.items} />
          </div>
        </section>

        <section className="border-t border-border py-9">
          <h2 className="mb-5 font-display text-2xl font-extrabold leading-snug text-navy">{content.understanding.title}</h2>
          <Paragraphs paragraphs={content.understanding.paragraphs} />
          <Button asChild className="mt-6 bg-brand text-on-dark hover:bg-brand-accent">
            <a href="#quick-contact">Request a quote <ArrowUpRight className="ml-1 h-4 w-4" /></a>
          </Button>
        </section>
        <DetailRows group={content.components} />
        <section className="border-y border-border bg-offwhite p-6 sm:p-7">
          <h2 className="mb-6 font-display text-2xl font-extrabold leading-snug text-navy">{content.advantages.title}</h2>
          <WorkList items={content.advantages.paragraphs} />
        </section>
        <section className="py-9">
          <h2 className="mb-5 font-display text-2xl font-extrabold leading-snug text-navy">{content.business.title}</h2>
          <Paragraphs paragraphs={content.business.paragraphs} />
        </section>
        <DetailRows group={content.applications} />
        <DetailRows group={content.considerations} />
        <section className="border-t border-border py-8">
          <h2 className="mb-5 font-display text-2xl font-extrabold text-navy">{content.conclusion.title}</h2>
          <Paragraphs paragraphs={content.conclusion.paragraphs} />
        </section>
      </ServicePageLayout>
    </>
  );
}
