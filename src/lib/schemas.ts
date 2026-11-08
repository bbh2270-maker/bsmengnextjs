import { SITE_CONFIG, FAQ_ITEMS } from './constants';

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_CONFIG.url}/#organization`,
    name: SITE_CONFIG.name,
    alternateName: ['BSM Engineering', 'BSM Engineering & Construction', 'BSM Group'],
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/assets/bsm-logo.jpeg`,
    image: `${SITE_CONFIG.url}/assets/hero-1.jpg`,
    description: SITE_CONFIG.description,
    telephone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
    priceRange: '$$',
    currenciesAccepted: 'SGD',
    paymentAccepted: 'Cash, Cheque, Bank Transfer, PayNow',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '08:00',
        closes: '17:00',
      },
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: '5 Soon Lee St, #04-49 Pioneer Point',
      addressLocality: 'Singapore',
      postalCode: '627607',
      addressCountry: 'SG',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 1.3328,
      longitude: 103.6966,
    },
    areaServed: [
      {
        '@type': 'Country',
        name: 'Singapore',
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Engineering & Construction Services',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Reinstatement & Hacking Work' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Technical Manpower Supply' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Awning & Canopy Work' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Electrical Installation & Maintenance' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'False Ceiling Work' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Waterproofing Works' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Plumbing & Sanitary Work' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Drywall Partition Work' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Painting Work' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Bus Duct Installation' } },
      ],
    },
    sameAs: [
      'https://www.linkedin.com/company/bsm-engineering',
    ],
  };
}

export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE_CONFIG.url}${item.url}`,
    })),
  };
}

export function getServiceSchema({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}) {
  const fullImageUrl = image
    ? image.startsWith('http')
      ? image
      : `${SITE_CONFIG.url}${image}`
    : `${SITE_CONFIG.url}/assets/hero-1.jpg`;

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_CONFIG.url}${path}#service`,
    name: title,
    description,
    url: `${SITE_CONFIG.url}${path}`,
    image: fullImageUrl,
    provider: {
      '@type': 'LocalBusiness',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
      telephone: SITE_CONFIG.phone,
      address: {
        '@type': 'PostalAddress',
        streetAddress: '5 Soon Lee St, #04-49 Pioneer Point',
        addressLocality: 'Singapore',
        postalCode: '627607',
        addressCountry: 'SG',
      },
    },
    areaServed: {
      '@type': 'Country',
      name: 'Singapore',
    },
    serviceType: title,
    category: 'Construction & Engineering Services',
  };
}

export function getFAQSchema(faqs?: { question: string; answer: string }[]) {
  const items = faqs || FAQ_ITEMS;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
