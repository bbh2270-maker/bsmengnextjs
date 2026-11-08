import { Metadata } from 'next';
import { SITE_CONFIG } from './constants';

type GenerateMetadataProps = {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
  keywords?: string[];
};

export function generatePageMetadata({
  title,
  description,
  path,
  image = '/assets/hero-1.jpg',
  noIndex = false,
  keywords,
}: GenerateMetadataProps): Metadata {
  const url = `${SITE_CONFIG.url}${path === '/' ? '' : path}`;
  const fullImageUrl = image.startsWith('http') ? image : `${SITE_CONFIG.url}${image}`;

  const defaultKeywords = [
    'reinstatement contractor Singapore',
    'office reinstatement Singapore',
    'commercial reinstatement works',
    'BSM Engineering',
    'manpower supply Singapore',
    'construction manpower Singapore',
    'electrical contractor Singapore',
    'false ceiling installation Singapore',
    'awning contractor Singapore',
    'waterproofing works Singapore',
    'drywall partition Singapore',
    'BCA registered contractor',
    'bizSAFE certified contractor Singapore',
  ];

  return {
    title: `${title} | BSM Engineering`,
    description,
    keywords: keywords || defaultKeywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${title} | BSM Engineering & Construction`,
      description,
      url,
      siteName: 'BSM Engineering & Construction Pte Ltd',
      images: [
        {
          url: fullImageUrl,
          width: 1200,
          height: 630,
          alt: `${title} - BSM Engineering Singapore`,
        },
      ],
      locale: 'en_SG',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | BSM Engineering`,
      description,
      images: [fullImageUrl],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        },
  };
}
