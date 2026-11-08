import Link from 'next/link';
import { ArrowRight, ShieldCheck, CheckCircle2, PhoneCall, Award } from 'lucide-react';
import { contact } from '@/lib/contact';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      {/* Background Image with Dark Navy Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/hero-1.jpg"
          alt="BSM Engineering construction site workers in Singapore"
          className="h-full w-full object-cover object-center"
          loading="eager"
        />
        {/* Multi-layer Dark Gradient for optimal text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-black/30" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-20 sm:py-28 lg:px-10 lg:py-36">
        <div className="max-w-3xl">
          {/* Eyebrow Trust Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-orange-400">
            <ShieldCheck className="h-4 w-4" />
            <span>Singapore BCA Registered & bizSAFE Level 3 Certified</span>
          </div>

          {/* Big Impact Headline */}
          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Trusted Manpower &{' '}
            <span className="text-orange-500">Reinstatement Solutions</span> in Singapore
          </h1>

          {/* Short Supporting Text */}
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            BSM Engineering delivers certified skilled trade workforce, turnkey office & commercial reinstatement, false ceilings, electrical, and structural repair works on time and to exact landlord specifications.
          </p>

          {/* Action Buttons (High-Conversion Orange Button + Secondary Button) */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/get-a-quote"
              className="inline-flex items-center gap-2.5 rounded-lg bg-orange-600 px-8 py-4 font-display text-base font-bold text-white shadow-lg transition-all duration-200 hover:bg-orange-700 hover:shadow-orange-600/30 hover:-translate-y-0.5"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="h-5 w-5" />
            </Link>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300/40 bg-white/10 px-7 py-4 font-display text-base font-bold text-white backdrop-blur-sm transition-all duration-200 hover:bg-white hover:text-navy"
            >
              <span>Our Services</span>
            </Link>

            <a
              href={`tel:${contact.tel}`}
              className="hidden items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-orange-400 sm:inline-flex ml-2"
            >
              <PhoneCall className="h-4 w-4 text-orange-500" />
              <span>{contact.phone}</span>
            </a>
          </div>

          {/* Key Trust Points */}
          <div className="mt-14 grid grid-cols-2 gap-4 border-t border-slate-700/60 pt-8 sm:grid-cols-4">
            <div>
              <span className="block font-display text-2xl font-extrabold text-white sm:text-3xl">
                25+
              </span>
              <span className="mt-1 block text-xs font-medium text-slate-400">
                Years of Experience
              </span>
            </div>
            <div>
              <span className="block font-display text-2xl font-extrabold text-orange-500 sm:text-3xl">
                100%
              </span>
              <span className="mt-1 block text-xs font-medium text-slate-400">
                On-Time Handover
              </span>
            </div>
            <div>
              <span className="block font-display text-2xl font-extrabold text-white sm:text-3xl">
                500+
              </span>
              <span className="mt-1 block text-xs font-medium text-slate-400">
                Projects Completed
              </span>
            </div>
            <div>
              <span className="block font-display text-2xl font-extrabold text-white sm:text-3xl">
                CoreTrade
              </span>
              <span className="mt-1 block text-xs font-medium text-slate-400">
                BCA Certified Crew
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
