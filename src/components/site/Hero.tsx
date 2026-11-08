'use client';

import { ArrowUpRight, Phone } from "lucide-react";
import { contact } from "./Header";

export function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden bg-navy">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="/videos/hero-bg.mp4"
        poster="/assets/hero-1.jpg"
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="absolute inset-0 bg-overlay-hero" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-6 py-24 lg:px-10">
        <div className="max-w-3xl animate-in fade-in slide-in-from-bottom-6 duration-1000">
          <p className="eyebrow mb-6 text-brand-light">Engineering & Construction</p>
          <h1 className="font-display text-4xl font-extrabold leading-[1.02] text-on-dark sm:text-5xl lg:text-7xl">
            Engineering Excellence.<br />
            <span className="text-brand-light">Built for Singapore.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-on-dark-muted">
            Construction, reinstatement and M&E works delivered with precision across Singapore.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#services" className="group inline-flex items-center gap-2 bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground transition hover:bg-brand">
              Explore Services <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a href={`tel:${contact.tel}`} className="inline-flex items-center gap-2 border border-on-dark/40 px-7 py-4 text-sm font-semibold text-on-dark transition hover:bg-on-dark hover:text-navy">
              <Phone className="h-4 w-4" /> {contact.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
