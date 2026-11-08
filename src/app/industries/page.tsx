import { Metadata } from 'next';
import Link from 'next/link';
import { generatePageMetadata } from '@/lib/metadata';
import { getBreadcrumbSchema } from '@/lib/schemas';
import { PageBanner } from '@/components/site/PageBanner';
import { Button } from '@/components/ui/button';
import { ArrowUpRight } from 'lucide-react';

export const metadata: Metadata = generatePageMetadata({
  title: 'Industries We Serve | Marine, Construction & Industrial Engineering Singapore',
  description: 'BSM Engineering provides skilled technical manpower and engineering solutions across Marine, Oil & Gas, Commercial Construction, Power Plants, and Industrial sectors in Singapore.',
  path: '/industries',
  image: '/assets/ind-commercial.jpg',
  keywords: [
    'marine engineering manpower',
    'construction manpower Singapore',
    'oil and gas turnaround manpower',
    'industrial engineering solutions Singapore',
  ],
});

const industries = [
  {
    title: 'Marine & Offshore Engineering',
    image: '/assets/ind-commercial.jpg',
    desc: 'Certified marine welders, hull fitters, marine electricians, and supervisory personnel for shipyard and drydock projects.',
    tags: ['Shipyard Overhaul', 'FPSO Conversion', 'Offshore Rig Refits'],
  },
  {
    title: 'Oil & Gas / Petrochemical',
    desc: 'Shutdown maintenance crews, turnaround teams, ASME 6G certified welders, and explosion-proof electrical technicians.',
    image: '/assets/ind-warehouse.jpg',
    tags: ['Refinery Turnarounds', 'Pipeline Fabrication', 'Ex-Rated Instrumentation'],
  },
  {
    title: 'Commercial Construction & Infrastructure',
    image: '/assets/hero-1.jpg',
    desc: 'Structural steel erection crews, rebar and formwork specialists, certified riggers, and comprehensive civil site tradesmen.',
    tags: ['High-Rise Commercial', 'Reinstatement & Hacking', 'Structural MEP'],
  },
  {
    title: 'Power Generation & Renewable Energy',
    image: '/assets/hero-3.jpg',
    desc: 'High-voltage substation technicians, bus duct specialists, solar EPC tradesmen, and turbine maintenance personnel.',
    tags: ['Bus Duct Systems', 'Substation MV/HV', 'Turbine Maintenance'],
  },
];

export default function IndustriesPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Industries We Serve', url: '/industries' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PageBanner title="Industries We Serve" image="/assets/ind-commercial.jpg" />

      <section className="bg-background py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="eyebrow">Industry Expertise</p>
            <h1 className="mt-4 font-display text-3xl font-extrabold text-navy sm:text-5xl">
              Specialized solutions for mission-critical sectors
            </h1>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              From heavy shipyard drydocking and petrochemical plant turnarounds to Singapore commercial reinstatement and M&E installations, BSM Engineering supplies vetted, certified tradesmen and turnkey technical execution.
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {industries.map((ind, i) => (
              <div
                key={ind.title}
                className="group overflow-hidden rounded-md border border-border bg-background transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src={ind.image}
                    alt={`${ind.title} - BSM Engineering`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" />
                  <span className="absolute bottom-4 left-4 font-display text-xs font-bold uppercase tracking-widest text-brand-light">
                    Sector 0{i + 1}
                  </span>
                </div>
                <div className="p-6 sm:p-8">
                  <h2 className="font-display text-2xl font-bold text-navy group-hover:text-brand transition-colors">
                    {ind.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {ind.desc}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {ind.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-offwhite px-3 py-1 text-xs font-semibold text-slate-deep border border-border"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-8 border-t border-border pt-5">
                    <Button asChild variant="outline" className="w-full justify-between">
                      <Link href="/get-a-quote">
                        Request Quote For This Sector <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-md border-l-4 border-brand bg-offwhite p-8">
            <div>
              <h3 className="font-display text-xl font-bold text-navy">
                Have a customized project requirement?
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Our workforce coordinators and project engineers can mobilise qualified teams within 48 to 72 hours.
              </p>
            </div>
            <Button asChild className="bg-brand text-on-dark hover:bg-brand-accent">
              <Link href="/contact-us">
                Speak With Our Engineers <ArrowUpRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
