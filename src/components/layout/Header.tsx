'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Phone,
  Mail,
  Clock,
  ChevronDown,
  Menu,
  X,
  HardHat,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { contact } from '@/lib/contact';

const servicesList = [
  { title: 'Reinstatement Works', to: '/reinstatement-hacking-work', desc: 'Commercial & office tenancy handover' },
  { title: 'Electrical Works', to: '/electrical-work', desc: 'EMA licensed installation & troubleshooting' },
  { title: 'Plumbing Works', to: '/plumbing-work', desc: 'PUB licensed piping & sanitary repairs' },
  { title: 'Ceiling Works', to: '/ceiling-work', desc: 'False ceiling, plasterboard & acoustic grids' },
  { title: 'Awning Works', to: '/awning-work', desc: 'Canvas, glass & polycarbonate canopies' },
  { title: 'Drywall Partition', to: '/drywall-partition-work', desc: 'Acoustic & fire-rated room dividers' },
  { title: 'Painting Works', to: '/painting-work', desc: 'Commercial, office & reinstatement repainting' },
  { title: 'Manpower Supply', to: '/manpower-supply', desc: 'BCA & MOM compliant certified trade crews' },
  { title: 'Bus Duct Work', to: '/bus-duct-work', desc: 'Industrial power distribution systems' },
  { title: 'Waterproofing Works', to: '/waterproofing-works', desc: 'Roof, toilet & basement leakage repair' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  }, [pathname]);

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm transition-all duration-200">
      {/* 1. TOP BAR */}
      <div className="hidden border-b border-slate-100 bg-navy text-xs text-slate-300 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2.5 lg:px-10">
          <div className="flex items-center gap-6">
            <a
              href={`tel:${contact.tel}`}
              className="flex items-center gap-2 transition-colors hover:text-orange-400"
            >
              <Phone className="h-3.5 w-3.5 text-orange-500" />
              <span>{contact.phone}</span>
            </a>
            <a
              href={`mailto:${contact.emails[0]}`}
              className="flex items-center gap-2 transition-colors hover:text-orange-400"
            >
              <Mail className="h-3.5 w-3.5 text-orange-500" />
              <span>{contact.emails[0]}</span>
            </a>
            <div className="hidden items-center gap-2 text-slate-400 xl:flex">
              <Clock className="h-3.5 w-3.5 text-orange-500" />
              <span>{contact.hours}</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 font-medium text-slate-200">
              <ShieldCheck className="h-3.5 w-3.5 text-orange-500" />
              BCA Registered & bizSAFE Level 3
            </span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-300">Singapore</span>
          </div>
        </div>
      </div>

      {/* 2. MAIN NAVIGATION BAR */}
      <div
        className={`bg-white transition-all duration-200 ${
          isScrolled ? 'py-3 shadow-md' : 'py-4'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          {/* Logo on the Left */}
          <Link href="/" className="group flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy text-orange-500 transition-colors group-hover:bg-navy-dark">
              <HardHat className="h-6 w-6" />
            </div>
            <div>
              <span className="block font-display text-xl font-extrabold uppercase tracking-tight text-navy group-hover:text-orange-600 transition-colors sm:text-2xl">
                BSM <span className="text-orange-600">Engineering</span>
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                & Construction Pte Ltd • Singapore
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Menu */}
          <nav className="hidden items-center gap-8 lg:flex">
            <Link
              href="/"
              className={`text-sm font-semibold transition-colors hover:text-orange-600 ${
                isActive('/') ? 'text-orange-600 font-bold' : 'text-slate-700'
              }`}
            >
              Home
            </Link>

            <Link
              href="/about"
              className={`text-sm font-semibold transition-colors hover:text-orange-600 ${
                isActive('/about') ? 'text-orange-600 font-bold' : 'text-slate-700'
              }`}
            >
              About Us
            </Link>

            {/* Services with Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => setServicesDropdownOpen(false)}
            >
              <Link
                href="/services"
                className={`flex items-center gap-1.5 text-sm font-semibold transition-colors hover:text-orange-600 ${
                  isActive('/services') ||
                  servicesList.some((s) => pathname.startsWith(s.to))
                    ? 'text-orange-600 font-bold'
                    : 'text-slate-700'
                }`}
              >
                Services
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    servicesDropdownOpen ? 'rotate-180 text-orange-600' : 'text-slate-400'
                  }`}
                />
              </Link>

              {/* Mega Dropdown */}
              {servicesDropdownOpen && (
                <div className="absolute left-1/2 top-full z-50 w-[580px] -translate-x-1/2 pt-3">
                  <div className="grid grid-cols-2 gap-2 rounded-xl border border-slate-100 bg-white p-4 shadow-xl">
                    {servicesList.map((service) => (
                      <Link
                        key={service.to}
                        href={service.to}
                        className="group flex flex-col rounded-lg p-2.5 transition-colors hover:bg-slate-50"
                      >
                        <span className="font-display text-sm font-bold text-navy group-hover:text-orange-600 transition-colors">
                          {service.title}
                        </span>
                        <span className="text-xs text-slate-500">
                          {service.desc}
                        </span>
                      </Link>
                    ))}
                    <div className="col-span-2 mt-2 border-t border-slate-100 pt-3">
                      <Link
                        href="/services"
                        className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-orange-600 hover:text-orange-700"
                      >
                        <span>View All 10 Services</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/gallery"
              className={`text-sm font-semibold transition-colors hover:text-orange-600 ${
                isActive('/gallery') ? 'text-orange-600 font-bold' : 'text-slate-700'
              }`}
            >
              Gallery
            </Link>

            <Link
              href="/testimonials"
              className={`text-sm font-semibold transition-colors hover:text-orange-600 ${
                isActive('/testimonials') ? 'text-orange-600 font-bold' : 'text-slate-700'
              }`}
            >
              Testimonials
            </Link>

            <Link
              href="/contact-us"
              className={`text-sm font-semibold transition-colors hover:text-orange-600 ${
                isActive('/contact-us') || isActive('/contact')
                  ? 'text-orange-600 font-bold'
                  : 'text-slate-700'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right Side: Prominent "Get Quote" Button + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/get-a-quote"
              className="hidden rounded-lg bg-orange-600 px-6 py-2.5 font-display text-sm font-bold text-white shadow-md transition-all duration-200 hover:bg-orange-700 hover:shadow-lg sm:inline-flex items-center gap-2"
            >
              <span>Get Quote</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-navy hover:bg-slate-50 lg:hidden"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* 3. MOBILE MENU (Drawer) */}
      {mobileMenuOpen && (
        <div className="border-b border-slate-200 bg-white px-6 py-6 shadow-xl lg:hidden">
          <nav className="space-y-4">
            <Link
              href="/"
              className={`block text-base font-bold ${
                isActive('/') ? 'text-orange-600' : 'text-navy'
              }`}
            >
              Home
            </Link>
            <Link
              href="/about"
              className={`block text-base font-bold ${
                isActive('/about') ? 'text-orange-600' : 'text-navy'
              }`}
            >
              About Us
            </Link>

            <div>
              <div className="flex items-center justify-between text-base font-bold text-navy">
                <Link href="/services">Services</Link>
              </div>
              <div className="mt-2 space-y-2 border-l-2 border-orange-500 pl-4">
                {servicesList.slice(0, 8).map((s) => (
                  <Link
                    key={s.to}
                    href={s.to}
                    className="block text-sm text-slate-600 hover:text-orange-600"
                  >
                    {s.title}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/gallery"
              className={`block text-base font-bold ${
                isActive('/gallery') ? 'text-orange-600' : 'text-navy'
              }`}
            >
              Work Gallery
            </Link>

            <Link
              href="/testimonials"
              className={`block text-base font-bold ${
                isActive('/testimonials') ? 'text-orange-600' : 'text-navy'
              }`}
            >
              Testimonials
            </Link>

            <Link
              href="/contact-us"
              className={`block text-base font-bold ${
                isActive('/contact-us') ? 'text-orange-600' : 'text-navy'
              }`}
            >
              Contact Us
            </Link>

            <div className="pt-4">
              <Link
                href="/get-a-quote"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-orange-600 py-3 text-center font-display text-sm font-bold text-white shadow-md hover:bg-orange-700"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-4 text-xs text-slate-500">
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-orange-600" />
                <span>Call Us: {contact.phone}</span>
              </div>
              <div className="mt-2 flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-orange-600" />
                <span>{contact.emails[0]}</span>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
