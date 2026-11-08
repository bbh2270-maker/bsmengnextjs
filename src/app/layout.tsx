import type { Metadata } from 'next';
import { Inter, Manrope } from 'next/font/google';
import './globals.css';
import { SITE_CONFIG } from '@/lib/constants';
import { getOrganizationSchema } from '@/lib/schemas';
import { Header } from '@/components/site/Header';
import { Footer } from '@/components/site/Sections';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "BSM Engineering | Reinstatement Contractor & Manpower Supply Singapore",
    template: `%s | BSM Engineering`,
  },
  description: "BCA-registered Singapore contractor for office & commercial reinstatement, skilled technical manpower supply, electrical, ceiling, partition, awning and waterproofing works.",
  keywords: [
    'reinstatement contractor Singapore',
    'office reinstatement Singapore',
    'commercial reinstatement works',
    'manpower supply Singapore',
    'construction workforce',
    'electrical contractor Singapore',
    'false ceiling installation',
    'BSM Engineering',
  ],
  alternates: {
    canonical: SITE_CONFIG.url,
  },
  openGraph: {
    type: 'website',
    locale: 'en_SG',
    url: SITE_CONFIG.url,
    siteName: 'BSM Engineering & Construction Pte Ltd',
    title: 'BSM Engineering | Reinstatement & Manpower Solutions Singapore',
    description: 'Engineering excellence, tenancy reinstatement, and certified workforce for Singapore construction projects.',
    images: [
      {
        url: `${SITE_CONFIG.url}/assets/hero-1.jpg`,
        width: 1200,
        height: 630,
        alt: 'BSM Engineering & Construction Singapore',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BSM Engineering | Reinstatement & Manpower Solutions Singapore',
    description: 'Engineering excellence, tenancy reinstatement, and certified workforce for Singapore construction projects.',
    images: [`${SITE_CONFIG.url}/assets/hero-1.jpg`],
  },
  robots: {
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <head>
        <meta name="geo.region" content="SG" />
        <meta name="geo.placename" content="Singapore" />
        <meta name="geo.position" content="1.3328;103.6966" />
        <meta name="ICBM" content="1.3328, 103.6966" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getOrganizationSchema()),
          }}
        />
      </head>
      <body className="font-sans antialiased bg-background text-foreground">
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
