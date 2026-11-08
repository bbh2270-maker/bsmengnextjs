import { ArrowUpRight, Check } from "lucide-react";
import { ServicePageLayout } from "./ServicePageLayout";
import { ServiceParagraphs } from "./ServiceParagraphs";
import { Button } from "@/components/ui/button";
import { getServiceSchema, getBreadcrumbSchema } from "@/lib/schemas";

export type ServiceCopy = {
  title: string;
  sourceUrl: string;
  blocks: { heading?: string; paragraphs?: string[]; items?: string[] }[];
  images: { url: string; alt: string }[];
};

export function OriginalServicePage({ content }: { content: ServiceCopy }) {
  const cover = content.images[0];
  const labels = [
    ...new Set(
      content.blocks
        .filter((block) => block.heading && !block.paragraphs?.length && !block.items?.length)
        .map((block) => block.heading!)
    ),
  ];

  const path = content.sourceUrl
    ? content.sourceUrl.replace("https://www.bsmengg.com", "").replace(/\/$/, "")
    : "/services";

  const firstDesc =
    content.blocks.find((b) => b.paragraphs && b.paragraphs.length > 0)?.paragraphs?.[0] ||
    `${content.title} services in Singapore provided by BSM Engineering & Construction Pte Ltd.`;

  const serviceSchema = getServiceSchema({
    title: `${content.title} Singapore`,
    description: firstDesc,
    path: path || "/services",
    image: cover?.url,
  });

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: content.title, url: path || "/services" },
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
      <ServicePageLayout title={content.title} image={cover?.url} imageAlt={cover?.alt || `${content.title} Singapore - BSM Engineering`}>
        {labels.length > 0 && (
          <div className="mb-7 flex flex-wrap gap-x-5 gap-y-3 border-b border-border pb-5">
            {labels.map((label) => (
              <span key={label} className="flex items-center gap-2 text-xs font-semibold">
                <Check className="h-3.5 w-3.5 shrink-0 text-primary" />
                {label}
              </span>
            ))}
          </div>
        )}
        {content.images.length > 1 && (
          <div className="mb-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {content.images.slice(1).map((image, i) => (
              <figure key={i} className="group overflow-hidden rounded-md">
                <img
                  src={image.url}
                  alt={image.alt || `${content.title} project in Singapore ${i + 1}`}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                />
              </figure>
            ))}
          </div>
        )}
        <div>
          {content.blocks
            .filter((block) => block.paragraphs?.length || block.items?.length)
            .map((block, index) => (
              <section
                key={index}
                className="service-copy-section border-b border-border py-7 first:pt-0"
              >
                {block.heading && (
                  <div className="mb-5 flex items-start gap-4">
                    <span
                      aria-hidden="true"
                      className="mt-1 border-b-2 border-primary pb-1 text-xs font-bold text-primary"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="max-w-3xl text-2xl font-extrabold leading-snug text-navy">
                      {block.heading}
                    </h2>
                  </div>
                )}
                {block.paragraphs && (
                  <ServiceParagraphs paragraphs={block.paragraphs} lead={index === 0} />
                )}
                {block.items && (
                  <ul className="mt-5 grid gap-x-6 gap-y-0 sm:grid-cols-2">
                    {block.items.map((item, i) => (
                      <li
                        key={i}
                        className="flex gap-3 border-b border-border py-3 text-sm leading-6"
                      >
                        <Check className="mt-1 h-4 w-4 shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
        </div>
        <Button asChild className="mt-6 bg-brand text-on-dark hover:bg-brand-accent">
          <a href="#quick-contact">
            Request a quote <ArrowUpRight className="ml-1 h-4 w-4" />
          </a>
        </Button>
      </ServicePageLayout>
    </>
  );
}
