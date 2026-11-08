import { Metadata } from "next";
import Link from "next/link";
import { Star, Quote, ArrowUpRight } from "lucide-react";
import { generatePageMetadata } from "@/lib/metadata";
import { getBreadcrumbSchema } from "@/lib/schemas";
import { PageBanner } from "@/components/site/PageBanner";
import { Button } from "@/components/ui/button";
import original from "@/components/site/site-original.json";

export const metadata: Metadata = generatePageMetadata({
  title: "Client Testimonials & Reviews | BSM Engineering Singapore",
  description: "Read verified client reviews and testimonials for BSM Engineering Singapore regarding office reinstatement, ceiling repairs, glass canopy roofs, and construction works.",
  path: "/testimonials",
  image: "/assets/hero-1.jpg",
  keywords: [
    "BSM Engineering reviews",
    "reinstatement contractor reviews",
    "client testimonials Singapore construction",
  ],
});

export default function TestimonialsPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Testimonials", url: "/testimonials" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PageBanner title="Testimonials" />
      <section className="bg-offwhite py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="eyebrow">Our Clients</p>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-navy sm:text-4xl">
            What our clients say about BSM Engineering
          </h1>
          <p className="mt-4 text-sm leading-7 text-muted-foreground">
            Don&apos;t just take our word for it; read verified feedback from business owners, landlords, and facility managers across Singapore.
          </p>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {original.testimonials.map((review) => (
              <figure
                key={review.name}
                className="flex flex-col rounded-md border border-border bg-background p-7 shadow-sm transition hover:shadow-md"
              >
                <Quote className="h-9 w-9 text-brand" />
                <div aria-label="5 out of 5 stars" className="my-5 flex gap-1 text-brand">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="flex-1 text-base leading-8 text-foreground">
                  {review.quote}
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-4 border-t border-border pt-5">
                  <img
                    src={review.image}
                    alt={`${review.name} - Verified Client`}
                    className="h-14 w-14 rounded-full border-2 border-brand object-cover"
                  />
                  <div>
                    <span className="block font-display font-extrabold text-brand">
                      {review.name}
                    </span>
                    <span className="text-xs text-muted-foreground">Verified Client</span>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-border pt-8">
            <h2 className="font-display text-xl font-bold text-navy sm:text-2xl">
              Your next project starts here.
            </h2>
            <Button asChild className="bg-brand text-on-dark hover:bg-brand-accent">
              <Link href="/get-a-quote">
                Request Free Quote <ArrowUpRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
