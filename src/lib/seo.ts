import { Metadata } from 'next';
import { SEOData } from './types/content';
import { SITE_CONFIG } from './constants';
import { getR2AssetUrl } from './r2';

interface MapSEOPreset {
  fallbackTitle: string;
  fallbackDescription?: string;
  path: string;
  image?: string;
}

/**
 * Normalizes canonical URLs to ensure they point to the frontend domain
 */
export function cleanCanonicalUrl(url?: string | null, fallbackPath = ''): string {
  if (!url) {
    return `${SITE_CONFIG.url}${fallbackPath === '/' ? '' : fallbackPath}`;
  }

  try {
    const parsed = new URL(url);
    return `${SITE_CONFIG.url}${parsed.pathname.replace(/\/$/, '') || ''}`;
  } catch {
    return `${SITE_CONFIG.url}${fallbackPath === '/' ? '' : fallbackPath}`;
  }
}

/**
 * Native Next.js Metadata Generator for Fullstack App Router
 */
export function buildPageMetadata(
  seo?: SEOData | null,
  options?: MapSEOPreset
): Metadata {
  const fallbackTitle = options?.fallbackTitle || SITE_CONFIG.name;
  const fallbackDescription = options?.fallbackDescription || SITE_CONFIG.description;
  const path = options?.path || '/';

  // 1. Title formatting
  const rawTitle = seo?.title || fallbackTitle;
  const finalTitle = rawTitle.includes('BSM Engineering')
    ? rawTitle
    : `${rawTitle} | BSM Engineering`;

  // 2. Meta description
  const finalDescription = seo?.description || fallbackDescription;

  // 3. Canonical URL
  const canonical = cleanCanonicalUrl(seo?.canonical, path);

  // 4. Social Image (Supports Cloudflare R2 URLs)
  const ogImageUrl = seo?.ogImage || options?.image || '/assets/hero-1.jpg';
  const resolvedImage = getR2AssetUrl(ogImageUrl);
  const finalOgImage = resolvedImage.startsWith('http')
    ? resolvedImage
    : `${SITE_CONFIG.url}${resolvedImage.startsWith('/') ? '' : '/'}${resolvedImage}`;

  // 5. Robots
  const isNoIndex = Boolean(seo?.noIndex);
  const isNoFollow = Boolean(seo?.noFollow);

  return {
    title: finalTitle,
    description: finalDescription,
    alternates: {
      canonical,
    },
    openGraph: {
      title: seo?.ogTitle || finalTitle,
      description: seo?.ogDescription || finalDescription,
      url: canonical,
      siteName: 'BSM Engineering & Construction Pte Ltd',
      locale: 'en_SG',
      type: 'website',
      images: [
        {
          url: finalOgImage,
          width: 1200,
          height: 630,
          alt: finalTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo?.twitterTitle || seo?.ogTitle || finalTitle,
      description: seo?.twitterDescription || seo?.ogDescription || finalDescription,
      images: [finalOgImage],
    },
    robots: {
      index: !isNoIndex,
      follow: !isNoFollow,
      googleBot: {
        index: !isNoIndex,
        follow: !isNoFollow,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

/**
 * Backwards-compatible alias for existing imports
 */
export const mapRankMathToMetadata = (seo: any, options?: MapSEOPreset) => {
  return buildPageMetadata(
    {
      title: seo?.title,
      description: seo?.description,
      canonical: seo?.canonical,
      ogTitle: seo?.opengraphTitle,
      ogDescription: seo?.opengraphDescription,
      ogImage: seo?.opengraphImage?.sourceUrl || seo?.opengraphImage?.mediaItemUrl,
      twitterTitle: seo?.twitterTitle,
      twitterDescription: seo?.twitterDescription,
      twitterImage: seo?.twitterImage?.sourceUrl,
      noIndex: Boolean(seo?.metaRobotsNoindex),
      noFollow: Boolean(seo?.metaRobotsNofollow),
    },
    options
  );
};

export function getRankMathSchema(seo?: any): string | null {
  if (seo?.schema?.raw) {
    try {
      const parsed = JSON.parse(seo.schema.raw);
      return JSON.stringify(parsed);
    } catch {
      return seo.schema.raw;
    }
  }
  return null;
}
