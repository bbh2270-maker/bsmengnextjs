import Link from 'next/link';
import { ArrowRight, PhoneCall, ShieldCheck, Mail, Clock } from 'lucide-react';
import { contact } from '@/lib/contact';

export function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-navy py-16 text-white sm:py-20 lg:py-24">
      {/* Background Accent Gradients & Subtle Grid */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(#ea580c_1px,transparent_1px)] [background-size:24px_24px] opacity-10" />
      <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-orange-600/20 blur-3xl" />
      <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-4xl text-center">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-orange-400">
            <ShieldCheck className="h-4 w-4" />
            <span>Fast Turnaround • Free On-Site Inspection</span>
          </div>

          {/* Exact requested text */}
          <h2 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Need Reliable Construction or{' '}
            <span className="text-orange-500">Reinstatement Services?</span>
          </h2>

          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            Connect with Singapore’s trusted reinstatement and engineering team. Get an itemized, transparent quote within 24 hours with zero hidden fees.
          </p>

          {/* Action Buttons */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/get-a-quote"
              className="inline-flex items-center gap-2.5 rounded-lg bg-orange-600 px-8 py-4 font-display text-base font-bold text-white shadow-xl transition-all duration-200 hover:bg-orange-700 hover:shadow-orange-600/30 hover:-translate-y-0.5"
            >
              <span>Get a Free Quote Today</span>
              <ArrowRight className="h-5 w-5" />
            </Link>

            <a
              href={`tel:${contact.phone.replace(/[^0-9+]/g, '')}`}
              className="inline-flex items-center gap-2.5 rounded-lg border border-slate-700 bg-slate-900/80 px-8 py-4 font-display text-base font-semibold text-white backdrop-blur transition-all duration-200 hover:border-slate-600 hover:bg-slate-800 hover:-translate-y-0.5"
            >
              <PhoneCall className="h-5 w-5 text-orange-400" />
              <span>Call {contact.phone}</span>
            </a>
          </div>

          {/* Reassurance pills */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 border-t border-slate-800 pt-8 text-xs font-semibold text-slate-400">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-orange-500" />
              <span>Response Within 2 Hours</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-orange-500" />
              <span>BCA Registered & bizSAFE Level 3</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-orange-500" />
              <span>{contact.emails[0]}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
