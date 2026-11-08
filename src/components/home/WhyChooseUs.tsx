import { Award, ShieldCheck, Clock, CheckCircle2 } from 'lucide-react';

const pillars = [
  {
    icon: Award,
    title: '25+ Years Experience',
    desc: 'Decades of proven civil engineering, tenancy reinstatement, and construction craftsmanship across Singapore.',
    highlight: 'Decades of Excellence',
  },
  {
    icon: ShieldCheck,
    title: 'BCA Certified Team',
    desc: 'Fully registered with the Building and Construction Authority (BCA) and bizSAFE Level 3 accredited for safety compliance.',
    highlight: 'BCA & bizSAFE Accredited',
  },
  {
    icon: Clock,
    title: 'On-Time Delivery',
    desc: 'Disciplined project milestones, dedicated site supervisors, and guaranteed handover schedules with zero landlord penalties.',
    highlight: '100% On-Time Record',
  },
  {
    icon: CheckCircle2,
    title: 'Quality Workmanship',
    desc: 'Direct in-house skilled tradesmen ensuring superior finishes, rigorous inspection standards, and enduring quality.',
    highlight: 'Stringent Quality Control',
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-slate-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-orange-100 px-4 py-1 text-xs font-bold uppercase tracking-wider text-orange-700">
            Why Partner With BSM
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-5xl">
            Why Singapore Businesses Choose Us
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            We eliminate landlord handover disputes and project delays through qualified in-house expertise, transparent pricing, and unwavering safety standards.
          </p>
        </div>

        {/* 4 Key Points Layout */}
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group relative rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl"
              >
                {/* Accent top border highlight on hover */}
                <div className="absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-transparent transition-colors group-hover:bg-orange-600" />

                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-orange-50 text-orange-600 transition-colors group-hover:bg-orange-600 group-hover:text-white">
                  <Icon className="h-7 w-7" />
                </div>

                <div className="mt-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-orange-600">
                    {item.highlight}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom trust bar */}
        <div className="mt-12 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:flex sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-navy text-orange-500 font-extrabold text-lg">
              SG
            </div>
            <div>
              <p className="font-display text-base font-bold text-navy">
                Strict Compliance with Singapore Building Regulations
              </p>
              <p className="text-xs text-slate-500">
                Adhering to BCA Codes, EMA Electrical Regulations, PUB Sanitary Standards, and SCDF Fire Safety.
              </p>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-6 text-xs font-semibold text-slate-700 sm:mt-0">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              100% In-House Trades
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Free Site Inspection
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Zero Hidden Costs
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
