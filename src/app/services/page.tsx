import { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { generatePageMetadata } from "@/lib/metadata";
import { getBreadcrumbSchema } from "@/lib/schemas";
import { PageBanner } from "@/components/site/PageBanner";
import { serviceLinks } from "@/components/site/service-links";
import original from "@/components/site/site-original.json";
import electrical from "@/components/site/original-services/electrical-work.json";
import waterproofing from "@/components/site/original-services/waterproofing-works.json";
import ceiling from "@/components/site/original-services/ceiling-work.json";
import plumbing from "@/components/site/original-services/plumbing-work.json";
import drywall from "@/components/site/original-services/drywall-partition-work.json";
import painting from "@/components/site/original-services/painting-work.json";
import busduct from "@/components/site/original-services/bus-duct-work.json";

export const metadata: Metadata = generatePageMetadata({
  title: "Engineering, Reinstatement & Construction Services Singapore",
  description: "Explore BSM Engineering’s comprehensive services in Singapore: technical manpower supply, office reinstatement & hacking, awning canopy, electrical wiring, false ceiling, plumbing, waterproofing, and partition works.",
  path: "/services",
  image: "/__l5e/assets-v1/e5393967-1844-452e-a84f-5485f6550de9/workforce-original-0.jpg",
  keywords: [
    "construction services Singapore",
    "reinstatement services Singapore",
    "manpower supply company Singapore",
    "electrical works contractor Singapore",
    "plumbing and sanitary contractor Singapore",
    "false ceiling contractor",
    "waterproofing specialist Singapore",
  ],
});

const photos = [
  "/__l5e/assets-v1/e5393967-1844-452e-a84f-5485f6550de9/workforce-original-0.jpg",
  "/__l5e/assets-v1/8a99f077-2800-4c04-aef6-d71090d84ae5/reinstatement-0.png",
  "/__l5e/assets-v1/491ccf2e-1ce2-4cb4-b300-b676a65ff926/awning-cover.png",
  electrical.images[0]?.url,
  waterproofing.images[0]?.url,
  ceiling.images[0]?.url,
  plumbing.images[0]?.url,
  drywall.images[0]?.url,
  painting.images[0]?.url,
  busduct.images[0]?.url,
];

const descriptions: Record<string, string> = {
  "/reinstatement-hacking-work": original.services.blocks[1]?.text ?? "",
  "/awning-work": original.services.blocks[2]?.text ?? "",
  "/electrical-work": original.services.blocks[3]?.text ?? "",
  "/ceiling-work": original.services.blocks[4]?.text ?? "",
  "/plumbing-work": original.services.blocks[5]?.text ?? "",
  "/drywall-partition-work": original.services.blocks[6]?.text ?? "",
  "/painting-work": original.services.blocks[7]?.text ?? "",
  "/bus-duct-work": original.services.blocks[8]?.text ?? "",
};

export default function ServicesPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Our Services", url: "/services" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PageBanner title="Our Services" />
      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <p className="eyebrow">Construction & Manpower Services</p>
        <h1 className="mt-4 max-w-2xl font-display text-3xl font-extrabold sm:text-4xl text-navy">
          Engineering & Construction Solutions
        </h1>
        <p className="mb-8 mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
          {original.services.blocks[0]?.text}
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {serviceLinks.map((service, index) => (
            <article
              key={service.to}
              className="group overflow-hidden rounded-md border border-border bg-background transition duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <Link href={service.to} className="block">
                {photos[index] && (
                  <div className="overflow-hidden">
                    <img
                      src={photos[index]}
                      alt={`${service.title} in Singapore - BSM Engineering`}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="p-5">
                  <h2 className="flex items-center justify-between gap-3 font-display text-xl font-bold text-navy group-hover:text-brand transition-colors">
                    {service.title}
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-brand" />
                  </h2>
                  {descriptions[service.to] && (
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {descriptions[service.to]}
                    </p>
                  )}
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
