import { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, ChevronRight, Mail, Phone } from "lucide-react";
import { generatePageMetadata } from "@/lib/metadata";
import { getServiceSchema, getBreadcrumbSchema } from "@/lib/schemas";
import { contact } from "@/lib/contact";
import { Credentials } from "@/components/site/Sections";
import { Button } from "@/components/ui/button";
import original from "@/components/site/manpower-original.json";
import { ManpowerContent } from "@/components/site/ManpowerContent";

export const metadata: Metadata = generatePageMetadata({
  title: "Technical Manpower Supply Singapore | Skilled Construction Tradesmen",
  description: "MOM-compliant technical manpower supply in Singapore. BSM Engineering supplies certified welders (6G/SMAW/TIG), pipe fitters, electricians, riggers, and site supervisors for short & long-term projects.",
  path: "/manpower-supply",
  image: "/__l5e/assets-v1/0b000d19-8c60-4521-9170-6d6aa7efcb83/workforce-manpower.webp",
  keywords: [
    "manpower supply Singapore",
    "construction manpower Singapore",
    "certified welders Singapore",
    "marine electricians Singapore",
    "riggers and signalmen supply",
    "site supervisor supply Singapore",
    "MOM licensed manpower supply",
  ],
});

function enquiryLink(role: string) {
  return `mailto:${contact.emails[0]}?subject=${encodeURIComponent(`Manpower enquiry — ${role}`)}&body=${encodeURIComponent(`Hello BSM Engineering,\n\nI am looking for ${role}.\n\nCompany:\nNumber of workers:\nSite location:\nStart date:\nDuration:\nContact number:\n\nThank you.`)}`;
}

export default function ManpowerPage() {
  const roles = original.roles;

  const serviceSchema = getServiceSchema({
    title: "Technical Manpower Supply Singapore",
    description: "MOM-compliant technical manpower supply in Singapore for construction, marine, and industrial engineering projects.",
    path: "/manpower-supply",
    image: "/__l5e/assets-v1/0b000d19-8c60-4521-9170-6d6aa7efcb83/workforce-manpower.webp",
  });

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: "Manpower Supply", url: "/manpower-supply" },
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
      <section className="relative overflow-hidden bg-navy">
        <img
          src="/__l5e/assets-v1/0b000d19-8c60-4521-9170-6d6aa7efcb83/workforce-manpower.webp"
          alt="Technical manpower supply in Singapore"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-overlay-hero" />
        <div className="relative mx-auto max-w-7xl px-6 pb-10 pt-14 lg:px-10 lg:pb-10 lg:pt-16">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-semibold text-on-dark">
            <Link href="/" className="hover:text-brand-light">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/services" className="hover:text-brand-light">Our Services</Link>
            <ChevronRight className="h-3 w-3" />
            <span>Manpower Supply</span>
          </nav>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h1 className="max-w-xl font-display text-4xl font-extrabold leading-tight text-on-dark sm:text-5xl">
                Manpower Supply Singapore
              </h1>
              <p className="mt-3 max-w-md text-base leading-relaxed text-on-dark">
                The right people. For the work ahead. Certified, safety-inducted, and ready to deploy.
              </p>
            </div>
            <Button asChild size="lg" className="h-12 bg-brand text-on-dark hover:bg-brand-accent">
              <a href="#workforce">Explore our workforce <ArrowDown className="ml-1 h-4 w-4" /></a>
            </Button>
          </div>
        </div>
      </section>

      <section id="workforce" className="scroll-mt-24 bg-background py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <h2 className="mb-8 border-b-2 border-brand pb-5 text-center font-display text-2xl font-extrabold uppercase leading-tight sm:text-3xl text-navy">
            Trusted & Reliable Manpower Supply Solutions
          </h2>
          <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {roles.map((role, index) => (
              <article
                key={role.name}
                className="group flex flex-col overflow-hidden rounded-md border border-border bg-card transition-colors hover:border-brand"
              >
                <a
                  href={enquiryLink(role.name)}
                  aria-label={`Enquire about ${role.name}`}
                  className="relative block aspect-[4/3] overflow-hidden"
                >
                  <img
                    src={role.image}
                    alt={`${role.name} supply in Singapore`}
                    loading="lazy"
                    className="img-zoom h-full w-full object-cover group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 bg-background px-2 py-1 font-display text-xs font-bold text-navy">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </a>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="font-display text-lg font-bold leading-6 text-navy">
                    {role.name}
                  </h3>
                  <p className="mb-4 mt-3 text-sm leading-6 text-muted-foreground">
                    {role.description}
                  </p>
                  <Button
                    asChild
                    variant="link"
                    className="mt-auto h-10 justify-between border-t border-border px-0 text-brand"
                  >
                    <a href={enquiryLink(role.name)}>
                      Enquire about this role <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ManpowerContent />
      <Credentials />

      <section className="bg-navy py-14 text-center text-on-dark">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
            Need skilled manpower for your next project?
          </h2>
          <p className="mt-4 text-base text-on-dark-muted">
            Contact BSM Engineering today to discuss trade requirements, crew sizing, and deployment timelines.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="bg-brand text-on-dark hover:bg-brand-accent">
              <Link href="/get-a-quote">Request Manpower Quote <ArrowUpRight className="ml-1 h-4 w-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-on-dark text-on-dark hover:bg-on-dark hover:text-navy">
              <a href={`tel:${contact.tel}`}><Phone className="mr-2 h-4 w-4" /> {contact.phone}</a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
