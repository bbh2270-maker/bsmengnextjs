'use client';

import { useState } from "react";
import { ArrowUpRight, BadgeCheck, CalendarCheck, ClipboardList, Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { contact } from "@/lib/contact";
import { PageBanner } from "@/components/site/PageBanner";
import { Button } from "@/components/ui/button";
import { serviceLinks } from "@/components/site/service-links";

const steps = [
  { icon: ClipboardList, title: "Share your requirements", text: "Pick the service, tell us the scope, site location and when you need it." },
  { icon: BadgeCheck, title: "Get a detailed quote", text: "We review your request and reply with pricing, manpower and timeline." },
  { icon: CalendarCheck, title: "We mobilise the team", text: "Once you approve, our workers, supervisors and engineers get to work." },
];

const timelines = ["Immediate", "Within 1–2 weeks", "1–2 months", "Flexible / planning ahead"];

const field = "h-11 w-full rounded-sm border border-input bg-background px-3 text-sm text-foreground outline-none focus:border-brand";
const fieldArea = "w-full rounded-sm border border-input bg-background p-3 text-sm text-foreground outline-none focus:border-brand";
const labelCls = "text-xs font-semibold text-muted-foreground";

export function QuoteView() {
  const [service, setService] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const data = {
      service: formData.get("service") as string,
      company: formData.get("company") as string,
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      location: formData.get("location") as string,
      timeline: formData.get("timeline") as string,
      details: formData.get("details") as string,
    };

    try {
      setStatus("Submitting your quote request...");
      const res = await fetch("/api/rfq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setStatus("Your request has been received! Our engineering team will contact you shortly.");
      } else {
        const body = `Hello BSM Engineering,\n\nQuote Request\nService: ${data.service}\nCompany: ${data.company}\nName: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nSite Location: ${data.location}\nTimeline: ${data.timeline}\n\nProject details:\n${data.details}`;
        window.location.href = `mailto:${contact.emails[0]}?subject=${encodeURIComponent(`Quote request — ${data.service}`)}&body=${encodeURIComponent(body)}`;
      }
    } catch {
      const body = `Hello BSM Engineering,\n\nQuote Request\nService: ${data.service}\nCompany: ${data.company}\nName: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nSite Location: ${data.location}\nTimeline: ${data.timeline}\n\nProject details:\n${data.details}`;
      window.location.href = `mailto:${contact.emails[0]}?subject=${encodeURIComponent(`Quote request — ${data.service}`)}&body=${encodeURIComponent(body)}`;
    }
  };

  return (
    <>
      <PageBanner title="Get a Quote" image="/assets/hero-2.jpg" />

      {/* Steps */}
      <section className="border-b border-border bg-background py-10">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 sm:grid-cols-3 lg:px-10">
          {steps.map((step, i) => (
            <div key={step.title} className="flex gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-sm bg-brand text-on-dark">
                <step.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-xs font-bold uppercase tracking-[0.15em] text-brand">
                  Step {i + 1}
                </p>
                <h2 className="mt-1 font-display text-lg font-extrabold text-navy">{step.title}</h2>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Form + aside */}
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-6 py-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:px-10">
        <section>
          <p className="eyebrow">Quote request</p>
          <h2 className="mb-6 mt-3 font-display text-2xl font-extrabold text-navy sm:text-3xl">
            Tell us about your project
          </h2>
          <form className="grid gap-5 sm:grid-cols-2" onSubmit={handleSubmit}>
            <label className={labelCls}>
              Service Required
              <select
                name="service"
                required
                value={service}
                onChange={(e) => setService(e.target.value)}
                className={`mt-2 ${field} [&>option]:text-foreground`}
              >
                <option value="" disabled>Select a service</option>
                {serviceLinks.map((s) => (
                  <option key={s.to} value={s.title}>{s.title}</option>
                ))}
                <option value="Manpower Supply">Manpower Supply</option>
                <option value="General Handyman & Repair">General Handyman & Repair</option>
                <option value="Other / Not sure yet">Other / Not sure yet</option>
              </select>
            </label>
            <label className={labelCls}>
              Company Name
              <input name="company" required className={`mt-2 ${field}`} placeholder="Your company or project name" />
            </label>
            <label className={labelCls}>
              Contact Person
              <input name="name" required className={`mt-2 ${field}`} placeholder="Your full name" />
            </label>
            <label className={labelCls}>
              Email Address
              <input name="email" type="email" required className={`mt-2 ${field}`} placeholder="name@company.com" />
            </label>
            <label className={labelCls}>
              Phone Number
              <input name="phone" type="tel" className={`mt-2 ${field}`} placeholder="+65 8000 0000" />
            </label>
            <label className={labelCls}>
              Site Location / Address
              <input name="location" required className={`mt-2 ${field}`} placeholder="e.g. Jurong East, Singapore" />
            </label>
            <label className={labelCls}>
              When do you need it?
              <select name="timeline" required defaultValue="" className={`mt-2 ${field} [&>option]:text-foreground`}>
                <option value="" disabled>Select a timeline</option>
                {timelines.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </label>
            <label className={`${labelCls} sm:col-span-2`}>
              Project Details
              <textarea
                name="details"
                required
                rows={5}
                className={`mt-2 ${fieldArea}`}
                placeholder="Describe the scope of work, site conditions, man-days needed or anything else we should know."
              />
            </label>
            {status && (
              <div className="rounded-md bg-brand/10 p-4 text-sm font-semibold text-brand sm:col-span-2">
                {status}
              </div>
            )}
            <Button type="submit" className="h-12 bg-brand text-on-dark hover:bg-brand-accent sm:col-span-2">
              Request Free Quote <ArrowUpRight className="ml-1 h-4 w-4" />
            </Button>
            <p className="text-xs text-muted-foreground sm:col-span-2">
              Our engineering team responds promptly within 1 business day. For urgent deployments, call{" "}
              <a href={`tel:${contact.tel}`} className="text-brand font-semibold hover:underline">
                {contact.phone}
              </a>.
            </p>
          </form>
        </section>

        <aside className="space-y-6">
          <div className="border-t-4 border-brand bg-offwhite p-6 shadow-sm">
            <h2 className="border-b-2 border-brand pb-3 font-display text-lg font-extrabold uppercase text-navy">
              Direct Contact
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-6 text-muted-foreground">
              <a href={`tel:${contact.tel}`} className="flex items-center gap-3 hover:text-brand font-semibold text-navy">
                <Phone className="h-4 w-4 shrink-0 text-brand" />
                {contact.phone}
              </a>
              {contact.emails.map((email) => (
                <a key={email} href={`mailto:${email}`} className="flex items-start gap-3 break-all hover:text-brand">
                  <Mail className="mt-1 h-4 w-4 shrink-0 text-brand" />
                  {email}
                </a>
              ))}
              <p className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-brand" />
                {contact.address.join(", ")}
              </p>
              <p className="flex items-start gap-3">
                <Clock className="mt-1 h-4 w-4 shrink-0 text-brand" />
                {contact.hours}
              </p>
            </div>
          </div>

          <div className="border border-border bg-background p-6 rounded-md">
            <div className="flex items-center gap-2 text-brand font-bold text-sm">
              <ShieldCheck className="h-5 w-5" />
              <span>Certified & Compliant</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              All personnel deployed are BCA certified, bizSAFE Level 3 compliant, and fully insured under Singapore MOM regulations.
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
