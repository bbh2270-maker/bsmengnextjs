import { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { generatePageMetadata } from "@/lib/metadata";
import { getBreadcrumbSchema } from "@/lib/schemas";
import { PageBanner } from "@/components/site/PageBanner";
import { Button } from "@/components/ui/button";
import original from "@/components/site/site-original.json";
import electrical from "@/components/site/original-services/electrical-work.json";
import drywall from "@/components/site/original-services/drywall-partition-work.json";
import busduct from "@/components/site/original-services/bus-duct-work.json";

export const metadata: Metadata = generatePageMetadata({
  title: "Projects & Site Work Singapore | Proven Track Record",
  description: "Explore BSM Engineering’s track record of successful site deliveries in Singapore: office reinstatement, awning roofs, commercial electrical installations, and partition works.",
  path: "/projects",
  image: "/__l5e/assets-v1/8a99f077-2800-4c04-aef6-d71090d84ae5/reinstatement-0.png",
  keywords: [
    "BSM Engineering projects",
    "Singapore construction projects",
    "reinstatement track record Singapore",
    "completed electrical works",
    "commercial site work Singapore",
  ],
});

const scopes = [
  {
    title: "Reinstatement Work",
    image: "/__l5e/assets-v1/8a99f077-2800-4c04-aef6-d71090d84ae5/reinstatement-0.png",
    to: "/reinstatement-hacking-work",
    source: "Reinstatement Work",
  },
  {
    title: "Awning & Canopy Work",
    image: "/__l5e/assets-v1/d6eba95c-9f20-40ec-bdd1-ea7a33143b6c/awning-glass.jpg",
    to: "/awning-work",
    source: "Awning Service",
  },
  {
    title: "Electrical Installation",
    image: electrical.images[0]?.url,
    to: "/electrical-work",
    source: "Electrical Work",
  },
  {
    title: "Drywall & Partition Work",
    image: drywall.images[0]?.url,
    to: "/drywall-partition-work",
    source: "Drywall Partition",
  },
  {
    title: "Bus Duct Installation",
    image: busduct.images[0]?.url,
    to: "/bus-duct-work",
    source: "Bus Duct Work",
  },
] as const;

export default function ProjectsPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Projects", url: "/projects" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PageBanner title="Projects" />
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-border pb-8">
            <div>
              <p className="eyebrow">BSM Engineering Track Record</p>
              <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl text-navy">
                On site, every day across Singapore.
              </h1>
              <p className="mt-4 max-w-xl leading-7 text-muted-foreground">
                A look at the kinds of engineering, reinstatement, and construction work our teams deliver for clients island-wide.
              </p>
            </div>
            <Button asChild variant="outline">
              <Link href="/gallery">
                View Photo Gallery <ArrowUpRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="divide-y divide-border">
            {scopes.map((scope, index) => (
              <article
                key={scope.to}
                className="grid items-center gap-7 py-9 md:grid-cols-2 lg:gap-14"
              >
                <Link
                  href={scope.to}
                  className={`group block overflow-hidden rounded-md ${
                    index % 2 ? "md:order-2" : ""
                  }`}
                  aria-label={scope.title}
                >
                  <img
                    src={scope.image}
                    alt={`${scope.title} - BSM Engineering Singapore`}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
                <div>
                  <span className="font-display text-sm font-bold text-brand">
                    0{index + 1} / SITE WORK
                  </span>
                  <h2 className="mt-4 font-display text-2xl font-extrabold sm:text-3xl text-navy">
                    {scope.title}
                  </h2>
                  <p className="mt-5 max-w-lg leading-8 text-muted-foreground">
                    {
                      original.services.blocks.find(
                        (block) => block.title === scope.source
                      )?.text
                    }
                  </p>
                  <Button asChild variant="outline" className="mt-6">
                    <Link href={scope.to}>
                      View Service Details <ArrowUpRight className="ml-1 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-border bg-offwhite">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6 py-10 lg:px-10">
          <h2 className="font-display text-2xl font-extrabold text-navy">
            Your next project starts here.
          </h2>
          <Button asChild className="bg-brand text-on-dark hover:bg-brand-accent">
            <Link href="/get-a-quote">
              Request Free Quote <ArrowUpRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
