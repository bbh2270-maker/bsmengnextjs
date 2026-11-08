import Link from 'next/link';
import {
  Wrench,
  Zap,
  Droplets,
  Layers,
  Umbrella,
  Paintbrush,
  Users,
  Building,
  ArrowRight,
} from 'lucide-react';

const coreServices = [
  {
    title: 'Reinstatement Works',
    href: '/reinstatement-hacking-work',
    icon: Wrench,
    desc: 'Commercial, office, and retail tenancy handover reinstatement, partition hacking, floor grinding, and restoration.',
    badge: 'Popular',
  },
  {
    title: 'Electrical Works',
    href: '/electrical-work',
    icon: Zap,
    desc: 'EMA licensed commercial electrical wiring, power distribution, lighting fixtures, DB box upgrades, and troubleshooting.',
  },
  {
    title: 'Plumbing Works',
    href: '/plumbing-work',
    icon: Droplets,
    desc: 'PUB-licensed sanitary piping, commercial pipe repairs, water line replacement, chokes clearing, and fixture installation.',
  },
  {
    title: 'Ceiling Works',
    href: '/ceiling-work',
    icon: Layers,
    desc: 'False ceilings, acoustic grid ceilings, gypsum plasterboard installation, L-box pelmets, and ceiling damage restoration.',
  },
  {
    title: 'Awning Works',
    href: '/awning-work',
    icon: Umbrella,
    desc: 'Durable canvas, tempered glass, and polycarbonate awnings designed for Singapore weather protection and heat reduction.',
  },
  {
    title: 'Drywall Partition',
    href: '/drywall-partition-work',
    icon: Building,
    desc: 'Soundproof acoustic partitions, office drywall room dividers, and fire-rated gypsum board wall systems.',
  },
  {
    title: 'Painting Works',
    href: '/painting-work',
    icon: Paintbrush,
    desc: 'Professional interior and exterior painting, tenancy reinstatement repainting, and protective epoxy coatings.',
  },
  {
    title: 'Manpower Supply',
    href: '/manpower-supply',
    icon: Users,
    desc: 'MOM-compliant supply of certified 6G welders, electricians, fitters, riggers, and site supervisors across Singapore.',
    badge: 'In-House Crew',
  },
];

export function ServicesOverview() {
  return (
    <section className="bg-slate-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="text-center">
          <p className="font-display text-xs font-bold uppercase tracking-widest text-orange-600">
            What We Do
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-navy sm:text-4xl lg:text-5xl">
            Our Core Services
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600">
            Comprehensive construction, reinstatement, and engineering services delivered by our in-house team of certified tradesmen across Singapore.
          </p>
        </div>

        {/* 8 Services Grid */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {coreServices.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="group relative flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-500 hover:shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-orange-50 text-orange-600 transition-colors group-hover:bg-orange-600 group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    {service.badge && (
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-slate-600">
                        {service.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-navy group-hover:text-orange-600 transition-colors">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {service.desc}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-600 transition-colors group-hover:text-orange-700"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner inside Services */}
        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-display text-sm font-bold text-navy hover:text-orange-600"
          >
            <span>Explore All Specialized Engineering Services</span>
            <ArrowRight className="h-4 w-4 text-orange-600" />
          </Link>
        </div>
      </div>
    </section>
  );
}
