import { Metadata } from "next";
import { Mail, MapPin, Clock, Phone, ArrowUpRight } from "lucide-react";
import { generatePageMetadata } from "@/lib/metadata";
import { getBreadcrumbSchema } from "@/lib/schemas";
import { contact } from "@/lib/contact";
import { ServiceContact } from "@/components/site/ServiceContact";
import { PageBanner } from "@/components/site/PageBanner";
import { Button } from "@/components/ui/button";
import original from "@/components/site/site-original.json";

export const metadata: Metadata = generatePageMetadata({
  title: "Contact BSM Engineering & Construction Singapore",
  description: "Contact BSM Engineering for office reinstatement, manpower supply, electrical, ceiling, and construction works in Singapore. Visit Pioneer Point office or call (+65) 9359 0914.",
  path: "/contact-us",
  image: "/assets/hero-1.jpg",
  keywords: [
    "contact BSM Engineering",
    "reinstatement contractor contact",
    "BSM Engineering Singapore address",
    "Singapore construction contractor phone number",
  ],
});

export default function ContactUsPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Contact Us", url: "/contact-us" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PageBanner title="Contact Us" />
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-10 lg:grid-cols-[1fr_1fr] lg:px-10">
        <section>
          <p className="eyebrow">Get in touch</p>
          <h1 className="mb-5 mt-4 font-display text-3xl font-extrabold text-navy sm:text-4xl">
            BSM Engineering<br />& Construction Pte. Ltd.
          </h1>
          <p className="mb-7 text-sm leading-7 text-muted-foreground">
            {original.contact.paragraphs[0]}
          </p>
          <div className="divide-y divide-border border-y border-border">
            <div className="flex gap-4 py-5">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-brand" />
              <div>
                <h2 className="font-bold text-navy text-base">Office Address</h2>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">
                  {contact.address.join(", ")}
                </p>
                <Button asChild variant="link" className="mt-2 h-auto p-0 text-brand">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=5+Soon+Lee+Street+Pioneer+Point+Singapore+627607"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Get directions on Google Maps <ArrowUpRight className="ml-1 h-3.5 w-3.5" />
                  </a>
                </Button>
              </div>
            </div>
            <div className="flex gap-4 py-5">
              <Phone className="mt-1 h-5 w-5 shrink-0 text-brand" />
              <div>
                <h2 className="font-bold text-navy text-base">Call Us</h2>
                <a
                  className="mt-2 block text-xl font-semibold text-navy hover:text-brand transition-colors"
                  href={`tel:${contact.tel}`}
                >
                  {contact.phone}
                </a>
              </div>
            </div>
            <div className="flex gap-4 py-5">
              <Mail className="mt-1 h-5 w-5 shrink-0 text-brand" />
              <div className="min-w-0">
                <h2 className="font-bold text-navy text-base">Email Us</h2>
                {contact.emails.map((email) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                    className="mt-2 block break-all text-sm text-muted-foreground hover:text-brand transition-colors"
                  >
                    {email}
                  </a>
                ))}
              </div>
            </div>
            <div className="flex gap-4 py-5">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-brand" />
              <div>
                <h2 className="font-bold text-navy text-base">Opening Hours</h2>
                <p className="mt-2 text-sm text-muted-foreground">{contact.hours}</p>
              </div>
            </div>
          </div>
        </section>
        <section className="border-l-2 border-brand bg-offwhite p-6 sm:p-8 rounded-sm">
          <ServiceContact service="Construction & Manpower" />
        </section>
      </div>
      <section className="border-t border-border">
        <iframe
          title="BSM Engineering location at Pioneer Point Singapore"
          src="https://maps.google.com/maps?q=5%20Soon%20Lee%20Street%20Pioneer%20Point%20Singapore%20627607&output=embed"
          className="h-80 w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
}
