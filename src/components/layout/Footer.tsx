import Link from 'next/link';
import { Phone, Mail, MapPin, Clock, ArrowRight, ShieldCheck, HardHat } from 'lucide-react';
import { contact } from '@/lib/contact';

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Our Services', href: '/services' },
  { label: 'Work Gallery', href: '/gallery' },
  { label: 'Projects Track Record', href: '/projects' },
  { label: 'Client Testimonials', href: '/testimonials' },
  { label: 'Contact Us', href: '/contact-us' },
  { label: 'Request a Quote', href: '/get-a-quote' },
];

const serviceLinks = [
  { label: 'Reinstatement Works', href: '/reinstatement-hacking-work' },
  { label: 'Electrical Works', href: '/electrical-work' },
  { label: 'Plumbing Works', href: '/plumbing-work' },
  { label: 'Ceiling Works', href: '/ceiling-work' },
  { label: 'Awning Works', href: '/awning-work' },
  { label: 'Drywall Partition', href: '/drywall-partition-work' },
  { label: 'Painting Works', href: '/painting-work' },
  { label: 'Technical Manpower Supply', href: '/manpower-supply' },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-navy text-slate-300">
      {/* Main 4 Columns */}
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Company Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-orange-500">
                <HardHat className="h-6 w-6" />
              </div>
              <div>
                <span className="block font-display text-lg font-extrabold uppercase tracking-tight text-white">
                  BSM <span className="text-orange-500">Engineering</span>
                </span>
                <span className="block text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                  & Construction Pte Ltd
                </span>
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-slate-400">
              BSM Engineering & Construction Pte Ltd is a BCA-registered Singapore contractor specializing in commercial office reinstatement, skilled trade manpower, electrical, false ceiling, and turnkey building repair solutions.
            </p>

            <div className="pt-2">
              <div className="inline-flex items-center gap-2 rounded-md border border-slate-700 bg-slate-900/60 px-3 py-1.5 text-xs font-semibold text-slate-200">
                <ShieldCheck className="h-4 w-4 text-orange-500" />
                <span>BCA Registered • bizSAFE Level 3</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="border-b border-slate-800 pb-3 font-display text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-2 transition-colors hover:translate-x-1 hover:text-orange-400"
                  >
                    <span className="text-orange-500 text-xs">›</span>
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div>
            <h4 className="border-b border-slate-800 pb-3 font-display text-sm font-bold uppercase tracking-wider text-white">
              Our Services
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {serviceLinks.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="flex items-center gap-2 transition-colors hover:translate-x-1 hover:text-orange-400"
                  >
                    <span className="text-orange-500 text-xs">›</span>
                    <span>{service.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h4 className="border-b border-slate-800 pb-3 font-display text-sm font-bold uppercase tracking-wider text-white">
              Contact Us
            </h4>
            <ul className="mt-4 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-orange-500" />
                <span className="text-slate-400">
                  {contact.address.join(', ')}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-orange-500" />
                <a
                  href={`tel:${contact.tel}`}
                  className="font-semibold text-white transition-colors hover:text-orange-400"
                >
                  {contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                <div className="space-y-1">
                  {contact.emails.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="block break-all text-slate-400 transition-colors hover:text-orange-400"
                    >
                      {email}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-orange-500" />
                <span className="text-slate-400">{contact.hours}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800 bg-navy-dark py-6 text-xs text-slate-500">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 sm:flex-row lg:px-10">
          <p>© 2026 BSM Engineering & Construction Pte Ltd. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/about" className="hover:text-slate-300">
              About
            </Link>
            <Link href="/services" className="hover:text-slate-300">
              Services
            </Link>
            <Link href="/contact-us" className="hover:text-slate-300">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
