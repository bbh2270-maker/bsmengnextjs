import Link from 'next/link';
import { ArrowRight, CheckCircle2, ShieldCheck, HardHat, Users2 } from 'lucide-react';

const trustHighlights = [
  'Singapore-registered & BCA accredited engineering contractor',
  'Specialists in turnkey office, retail & industrial reinstatement',
  'Direct in-house certified tradesmen — electricians, plumbers, plasterers',
  '100% security deposit recovery & landlord handover approval record',
  'Strict adherence to Singapore WSH (Workplace Safety and Health) acts',
  'Transparent itemized quotations with zero surprise surcharges',
];

export function AboutTrustSection() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Visual Showcase & Experience Badge */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Primary Image */}
              <div className="overflow-hidden rounded-2xl shadow-2xl">
                <img
                  src="/assets/hero-2.jpg"
                  alt="BSM Engineering team executing commercial reinstatement in Singapore"
                  className="h-[420px] w-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Floating Stat Card */}
              <div className="absolute -bottom-8 -right-4 rounded-xl border border-slate-100 bg-navy p-6 text-white shadow-2xl sm:-bottom-10 sm:right-6 sm:p-7">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-orange-600 text-white">
                    <HardHat className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="font-display text-3xl font-extrabold text-white">
                      500<span className="text-orange-500">+</span>
                    </div>
                    <div className="text-xs font-semibold text-slate-300">
                      Projects Completed in Singapore
                    </div>
                  </div>
                </div>
              </div>

              {/* Secondary Floating Accent */}
              <div className="absolute -left-4 -top-6 hidden rounded-lg border border-orange-200 bg-orange-50 p-4 shadow-lg sm:flex sm:items-center sm:gap-3">
                <ShieldCheck className="h-7 w-7 text-orange-600" />
                <div className="text-xs">
                  <p className="font-bold text-navy">Singapore Based</p>
                  <p className="text-slate-600">Local Office & Fast Mobilization</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative & Trust Proof */}
          <div className="lg:col-span-6">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-1 text-xs font-bold uppercase tracking-wider text-orange-700">
                <Users2 className="h-4 w-4" />
                <span>About BSM Engineering & Construction</span>
              </div>

              <h2 className="font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-5xl">
                Your Trusted Reinstatement & Construction Specialists
              </h2>

              <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
                Based in Singapore, <strong>BSM Engineering & Construction Pte Ltd</strong> has built an enduring reputation as the premier partner for commercial reinstatement works, facility maintenance, and technical manpower supply.
              </p>

              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                Whether vacating a prime CBD office, decommissioning retail premises, or requiring a certified workforce for complex building services, our professional in-house team handles every phase from initial site inspection to final building management handover.
              </p>

              {/* Checklist */}
              <div className="pt-2">
                <ul className="grid gap-3 sm:grid-cols-1">
                  {trustHighlights.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" />
                      <span className="text-sm font-medium text-slate-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Call to Action Button */}
              <div className="pt-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2.5 rounded-lg bg-navy px-7 py-3.5 font-display text-sm font-bold text-white shadow-md transition-all duration-200 hover:bg-slate-800 hover:shadow-lg hover:-translate-y-0.5"
                >
                  <span>Learn More About Us</span>
                  <ArrowRight className="h-4 w-4 text-orange-500" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
