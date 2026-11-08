import { PageContent } from './types/content';
import { SITE_CONFIG } from './constants';
import { fetchSupabasePage } from './supabase';

export const NATIVE_PAGES: Record<string, PageContent> = {
  home: {
    id: 'page-home',
    slug: 'home',
    title: 'BSM Engineering & Construction Pte Ltd',
    subtitle: 'Engineering Strength. Workforce Excellence.',
    excerpt: 'BSM Engineering delivers certified skilled trade workforce, turnkey office & commercial reinstatement, false ceilings, electrical, and structural repair works across Singapore.',
    featuredImage: '/assets/hero-1.jpg',
    seo: {
      title: 'BSM Engineering | Reinstatement Contractor & Manpower Supply Singapore',
      description: 'BSM Engineering & Construction is Singapore’s trusted BCA-registered contractor for office & commercial reinstatement, skilled technical manpower supply, electrical, ceiling, awning, and waterproofing services.',
      canonical: 'https://www.bsmengg.com',
      keywords: ['reinstatement contractor Singapore', 'manpower supply Singapore', 'commercial reinstatement', 'electrical contractor'],
      ogTitle: 'BSM Engineering | Reinstatement & Manpower Solutions Singapore',
      ogDescription: 'Engineering excellence, tenancy reinstatement, and certified workforce for Singapore construction projects.',
      ogImage: '/assets/hero-1.jpg',
      twitterTitle: 'BSM Engineering | Reinstatement & Manpower Solutions Singapore',
      twitterDescription: 'Engineering excellence, tenancy reinstatement, and certified workforce for Singapore construction projects.',
      twitterImage: '/assets/hero-1.jpg',
    },
  },
  'reinstatement-hacking-work': {
    id: 'page-reinstatement',
    slug: 'reinstatement-hacking-work',
    title: 'Commercial & Office Reinstatement Works Singapore',
    subtitle: '100% Landlord Handover Approval Guarantee',
    excerpt: 'Professional office, retail, and commercial reinstatement and hacking services in Singapore. Full tenancy handover, partition dismantling, floor restoration, and ceiling rectification.',
    featuredImage: '/assets/svc-reinstatement.jpg',
    seo: {
      title: 'Commercial & Office Reinstatement Works Singapore | BSM Engineering',
      description: 'BCA-certified reinstatement contractor in Singapore. Partition hacking, ceiling restoration, floor grinding, electrical dismantling, and 100% landlord handover guarantee.',
      canonical: 'https://www.bsmengg.com/reinstatement-hacking-work',
      keywords: ['office reinstatement Singapore', 'commercial reinstatement', 'hacking works Singapore', 'tenancy handover'],
      ogTitle: 'Commercial & Office Reinstatement Works Singapore | BSM Engineering',
      ogDescription: 'BCA-certified reinstatement contractor in Singapore. 100% landlord handover clearance guaranteed.',
      ogImage: '/assets/svc-reinstatement.jpg',
      twitterTitle: 'Commercial & Office Reinstatement Works Singapore | BSM Engineering',
      twitterDescription: 'BCA-certified reinstatement contractor in Singapore. 100% landlord handover clearance guaranteed.',
      twitterImage: '/assets/svc-reinstatement.jpg',
    },
  },
  'electrical-work': {
    id: 'page-electrical',
    slug: 'electrical-work',
    title: 'Commercial & Industrial Electrical Works Singapore',
    subtitle: 'EMA Licensed Electrical Workers (LEW)',
    excerpt: 'EMA-licensed commercial electrical services, power distribution, DB box upgrading, lighting installation, cable tray routing, and periodic electrical maintenance across Singapore.',
    featuredImage: '/assets/svc-electrical.jpg',
    seo: {
      title: 'Commercial & Industrial Electrical Works Singapore | BSM Engineering',
      description: 'EMA-licensed commercial electrical contractors in Singapore. Complete electrical installations, DB box upgrades, power reticulation, and industrial troubleshooting.',
      canonical: 'https://www.bsmengg.com/electrical-work',
      keywords: ['electrical contractor Singapore', 'EMA licensed electrician', 'commercial electrical works'],
      ogTitle: 'Commercial & Industrial Electrical Works Singapore | BSM Engineering',
      ogDescription: 'EMA-licensed commercial electrical contractors in Singapore. Power reticulation, DB box upgrades, and licensed servicing.',
      ogImage: '/assets/svc-electrical.jpg',
    },
  },
  'plumbing-work': {
    id: 'page-plumbing',
    slug: 'plumbing-work',
    title: 'Commercial & Industrial Plumbing Works Singapore',
    subtitle: 'PUB Licensed Plumbers',
    excerpt: 'PUB-licensed sanitary plumbing and sanitary piping services. Commercial kitchen plumbing, drainage chokes, water pipe replacement, and backflow preventer installations.',
    featuredImage: '/assets/svc-plumbing.jpg',
    seo: {
      title: 'Commercial & Industrial Plumbing Works Singapore | BSM Engineering',
      description: 'PUB-licensed plumbing contractors in Singapore. Commercial drainage, grease trap installation, sanitary piping, leak rectification, and fast emergency repairs.',
      canonical: 'https://www.bsmengg.com/plumbing-work',
      keywords: ['PUB licensed plumber', 'commercial plumbing Singapore', 'sanitary piping works'],
      ogTitle: 'Commercial & Industrial Plumbing Works Singapore | BSM Engineering',
      ogDescription: 'PUB-licensed plumbing contractors in Singapore. Complete sanitary piping and leak rectification.',
      ogImage: '/assets/svc-plumbing.jpg',
    },
  },
  'ceiling-work': {
    id: 'page-ceiling',
    slug: 'ceiling-work',
    title: 'False Ceiling & Acoustic Ceiling Works Singapore',
    subtitle: 'Precision Gypsum, Grid & Acoustic Solutions',
    excerpt: 'Professional false ceiling design, plasterboard installation, acoustic grid ceiling systems, L-box pelmets, and ceiling reinstatement for offices and retail outlets.',
    featuredImage: '/assets/svc-ceiling.jpg',
    seo: {
      title: 'False Ceiling & Acoustic Ceiling Works Singapore | BSM Engineering',
      description: 'Specialist false ceiling contractor in Singapore. High-grade gypsum board, mineral fiber acoustic ceiling tiles, fire-rated ceiling panels, and office restoration.',
      canonical: 'https://www.bsmengg.com/ceiling-work',
      keywords: ['false ceiling Singapore', 'acoustic ceiling grid', 'gypsum ceiling contractor'],
      ogTitle: 'False Ceiling & Acoustic Ceiling Works Singapore | BSM Engineering',
      ogDescription: 'Specialist false ceiling contractor in Singapore. Gypsum board and acoustic grid installation.',
      ogImage: '/assets/svc-ceiling.jpg',
    },
  },
  'awning-work': {
    id: 'page-awning',
    slug: 'awning-work',
    title: 'Commercial & Residential Awning Works Singapore',
    subtitle: 'Engineered Weather Protection Canopies',
    excerpt: 'Custom canvas, tempered glass, and polycarbonate awnings engineered for Singapore weather conditions. Rain shelter and UV protection with high architectural appeal.',
    featuredImage: '/assets/svc-awning.jpg',
    seo: {
      title: 'Commercial & Residential Awning Works Singapore | BSM Engineering',
      description: 'Custom awning fabricators and canopy installers in Singapore. Polycarbonate sheets, tempered glass canopies, heavy-duty retractable canvas awnings.',
      canonical: 'https://www.bsmengg.com/awning-work',
      keywords: ['awning contractor Singapore', 'canopy installation', 'polycarbonate awning'],
      ogTitle: 'Commercial & Residential Awning Works Singapore | BSM Engineering',
      ogDescription: 'Custom awning fabricators and canopy installers in Singapore.',
      ogImage: '/assets/svc-awning.jpg',
    },
  },
  'drywall-partition-work': {
    id: 'page-drywall',
    slug: 'drywall-partition-work',
    title: 'Drywall Partition & Wall Systems Singapore',
    subtitle: 'Acoustic & Fire-Rated Partition Walls',
    excerpt: 'Office partition wall systems, acoustic drywall, fire-rated gypsum drywall, and modular glass partition installation for commercial and industrial premises.',
    featuredImage: '/assets/svc-partition.jpg',
    seo: {
      title: 'Drywall Partition & Wall Systems Singapore | BSM Engineering',
      description: 'Acoustic drywall partitions, fire-rated board walls, office room dividers, and demountable partitions installed across Singapore commercial buildings.',
      canonical: 'https://www.bsmengg.com/drywall-partition-work',
      keywords: ['drywall partition Singapore', 'fire rated partition wall', 'office drywall contractor'],
      ogTitle: 'Drywall Partition & Wall Systems Singapore | BSM Engineering',
      ogDescription: 'Acoustic drywall partitions, fire-rated board walls, and office room dividers in Singapore.',
      ogImage: '/assets/svc-partition.jpg',
    },
  },
  'painting-work': {
    id: 'page-painting',
    slug: 'painting-work',
    title: 'Commercial & Industrial Painting Works Singapore',
    subtitle: 'Certified Nippon & Dulux Commercial Applicators',
    excerpt: 'Commercial interior repainting, office reinstatement paint coats, industrial epoxy floor coating, and external weather-resistant wall coating solutions in Singapore.',
    featuredImage: '/assets/svc-painting.jpg',
    seo: {
      title: 'Commercial & Industrial Painting Works Singapore | BSM Engineering',
      description: 'Commercial painters in Singapore. Tenancy handover repainting, interior office coats, epoxy floor painting, and anti-mould paint applications.',
      canonical: 'https://www.bsmengg.com/painting-work',
      keywords: ['commercial painting Singapore', 'office repainting', 'epoxy floor coating'],
      ogTitle: 'Commercial & Industrial Painting Works Singapore | BSM Engineering',
      ogDescription: 'Commercial painters in Singapore. Office reinstatement painting and epoxy floor systems.',
      ogImage: '/assets/svc-painting.jpg',
    },
  },
  'bus-duct-work': {
    id: 'page-bus-duct',
    slug: 'bus-duct-work',
    title: 'Bus Duct Installation & Electrical Distribution Singapore',
    subtitle: 'Heavy Industrial Power Reticulation',
    excerpt: 'Comprehensive busway and bus duct power distribution systems installation, jointing, insulation testing, and maintenance for high-rise commercial towers and data centers.',
    featuredImage: '/assets/svc-busduct.jpg',
    seo: {
      title: 'Bus Duct Installation & Electrical Distribution Singapore | BSM Engineering',
      description: 'High-voltage and low-voltage bus duct installations, busway jointing, thermal imaging, and bus duct testing in Singapore industrial and commercial plants.',
      canonical: 'https://www.bsmengg.com/bus-duct-work',
      keywords: ['bus duct installation Singapore', 'busway power distribution', 'industrial electrical contractor'],
      ogTitle: 'Bus Duct Installation & Electrical Distribution Singapore | BSM Engineering',
      ogDescription: 'High-voltage and low-voltage bus duct installations in Singapore.',
      ogImage: '/assets/svc-busduct.jpg',
    },
  },
  'waterproofing-works': {
    id: 'page-waterproofing',
    slug: 'waterproofing-works',
    title: 'Commercial Waterproofing & Leakage Repair Singapore',
    subtitle: 'PU Injection, Membrane & Screed Waterproofing',
    excerpt: 'Concrete crack repair, PU pressure injection grouting, torch-on membrane, and rooftop waterproofing systems for residential, commercial, and industrial structures.',
    featuredImage: '/assets/svc-waterproof.jpg',
    seo: {
      title: 'Commercial Waterproofing & Leakage Repair Singapore | BSM Engineering',
      description: 'Specialist waterproofing contractors in Singapore. Polyurethane (PU) injection grouting, roof leakage repair, bathroom waterproofing, and basement sealing.',
      canonical: 'https://www.bsmengg.com/waterproofing-works',
      keywords: ['waterproofing contractor Singapore', 'PU injection grouting', 'roof leak repair Singapore'],
      ogTitle: 'Commercial Waterproofing & Leakage Repair Singapore | BSM Engineering',
      ogDescription: 'Specialist waterproofing contractors in Singapore. Polyurethane (PU) injection grouting and roof leakage repair.',
      ogImage: '/assets/svc-waterproof.jpg',
    },
  },
  'manpower-supply': {
    id: 'page-manpower',
    slug: 'manpower-supply',
    title: 'Technical Manpower Supply Singapore | Certified Trade Workforce',
    subtitle: 'BCA CoreTrade & MOM Compliant Tradesmen',
    excerpt: 'Deploy skilled electricians, certified welders, licensed plumbers, masons, painters, and general construction workers across Singapore projects with rapid turnaround.',
    featuredImage: '/assets/hero-1.jpg',
    seo: {
      title: 'Technical Manpower Supply Singapore | Certified Trade Workforce | BSM Engineering',
      description: 'BCA CoreTrade certified skilled construction and engineering manpower in Singapore. Full MOM compliance, daily and long-term placement across Marine, Civil, and Building sectors.',
      canonical: 'https://www.bsmengg.com/manpower-supply',
      keywords: ['manpower supply Singapore', 'construction workers supply', 'BCA CoreTrade workers'],
      ogTitle: 'Technical Manpower Supply Singapore | Certified Trade Workforce | BSM Engineering',
      ogDescription: 'BCA CoreTrade certified skilled construction and engineering manpower in Singapore.',
      ogImage: '/assets/hero-1.jpg',
    },
  },
  about: {
    id: 'page-about',
    slug: 'about',
    title: 'About BSM Engineering & Construction Pte Ltd',
    subtitle: 'Engineering Strength. Workforce Excellence.',
    excerpt: 'Established Singapore engineering and building contractor specializing in commercial reinstatement, licensed building trades, and technical manpower supply.',
    featuredImage: '/assets/hero-2.jpg',
    seo: {
      title: 'About BSM Engineering & Construction Pte Ltd | Singapore Contractor',
      description: 'Learn about BSM Engineering & Construction Pte Ltd. 25+ years experience, BCA registered, bizSAFE Level 3 accredited contractor serving commercial clients islandwide.',
      canonical: 'https://www.bsmengg.com/about',
      keywords: ['about BSM engineering', 'BCA registered contractor', 'Singapore construction company'],
      ogTitle: 'About BSM Engineering & Construction Pte Ltd | Singapore Contractor',
      ogDescription: '25+ years experience, BCA registered, bizSAFE Level 3 accredited contractor.',
      ogImage: '/assets/hero-2.jpg',
    },
  },
  'contact-us': {
    id: 'page-contact-us',
    slug: 'contact-us',
    title: 'Contact BSM Engineering & Construction',
    subtitle: 'Get in Touch for Fast Consultation & Site Inspection',
    excerpt: 'Reach out to our Singapore headquarters at Pioneer Point. Free site visits, itemized quotations, and dedicated support for all engineering requirements.',
    featuredImage: '/assets/hero-1.jpg',
    seo: {
      title: 'Contact Us | BSM Engineering & Construction Pte Ltd Singapore',
      description: 'Contact BSM Engineering for office reinstatement, electrical, plumbing, ceiling, and manpower supply inquiries in Singapore. Fast response within 2 hours.',
      canonical: 'https://www.bsmengg.com/contact-us',
      keywords: ['contact BSM engineering', 'construction inquiry Singapore'],
      ogTitle: 'Contact Us | BSM Engineering & Construction Pte Ltd Singapore',
      ogDescription: 'Contact BSM Engineering for fast response and free site visit.',
      ogImage: '/assets/hero-1.jpg',
    },
  },
  gallery: {
    id: 'page-gallery',
    slug: 'gallery',
    title: 'Project Gallery & Completed Works',
    subtitle: 'Visual Portfolio of Engineering & Reinstatement Excellence',
    excerpt: 'Explore our track record of commercial handovers, ceiling installations, electrical distributions, and site works across Singapore.',
    featuredImage: '/assets/hero-3.jpg',
    seo: {
      title: 'Project Gallery | BSM Engineering & Construction Singapore',
      description: 'Photo gallery of commercial reinstatement, electrical wiring, false ceilings, awnings, and construction projects completed by BSM Engineering.',
      canonical: 'https://www.bsmengg.com/gallery',
      ogTitle: 'Project Gallery | BSM Engineering & Construction Singapore',
      ogDescription: 'Photo gallery of completed commercial works in Singapore.',
      ogImage: '/assets/hero-3.jpg',
    },
  },
  testimonials: {
    id: 'page-testimonials',
    slug: 'testimonials',
    title: 'Client Testimonials & Reviews',
    subtitle: 'What Singapore Building Owners & Facility Managers Say',
    excerpt: 'Read genuine reviews and recommendations from commercial asset managers, logistics operators, and retail executives across Singapore.',
    featuredImage: '/assets/hero-2.jpg',
    seo: {
      title: 'Client Reviews & Testimonials | BSM Engineering Singapore',
      description: 'Read client reviews for BSM Engineering. Proven track record in office reinstatement, rapid mobilization, and successful tenancy inspections.',
      canonical: 'https://www.bsmengg.com/testimonials',
      ogTitle: 'Client Reviews & Testimonials | BSM Engineering Singapore',
      ogDescription: 'Client reviews for BSM Engineering commercial services.',
      ogImage: '/assets/hero-2.jpg',
    },
  },
  'get-a-quote': {
    id: 'page-quote',
    slug: 'get-a-quote',
    title: 'Request a Free Quote & Site Inspection',
    subtitle: 'Fast 24-Hour Itemized Quotation',
    excerpt: 'Submit your project specifications or floor plans. Our estimators provide transparent, competitive, itemized quotes with zero hidden fees.',
    featuredImage: '/assets/hero-1.jpg',
    seo: {
      title: 'Get a Free Quote | BSM Engineering & Construction Singapore',
      description: 'Request a free, itemized quote for commercial reinstatement, manpower supply, or construction services in Singapore. Transparent pricing, no obligation.',
      canonical: 'https://www.bsmengg.com/get-a-quote',
      keywords: ['get quote reinstatement', 'construction quote Singapore'],
      ogTitle: 'Get a Free Quote | BSM Engineering & Construction Singapore',
      ogDescription: 'Request a free, itemized quote for commercial works in Singapore.',
      ogImage: '/assets/hero-1.jpg',
    },
  },
};

/**
 * Get single page by slug (First checks Supabase if configured, otherwise returns from native store)
 */
export async function getPageBySlug(slug: string): Promise<PageContent | null> {
  const cleanSlug = slug.replace(/^\/+|\/+$/g, '') || 'home';

  // 1. Check Supabase (Future database integration)
  const supabasePage = await fetchSupabasePage(cleanSlug);
  if (supabasePage) {
    return supabasePage;
  }

  // 2. Return from high-performance native store
  return NATIVE_PAGES[cleanSlug] || null;
}

/**
 * Returns all available page slugs
 */
export async function getAllPageSlugs(): Promise<string[]> {
  return Object.keys(NATIVE_PAGES);
}

/**
 * Returns all pages
 */
export async function getAllPages(): Promise<PageContent[]> {
  return Object.values(NATIVE_PAGES);
}
