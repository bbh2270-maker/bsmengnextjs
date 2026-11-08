import { Metadata } from 'next';
import { getPageBySlug } from '@/lib/content';
import { buildPageMetadata } from '@/lib/seo';
import { Hero } from '@/components/site/Hero';
import {
  About,
  Services,
  Engineering,
  WhyBSM,
  Industries,
  Projects,
  Credentials,
  Testimonials,
  Contact,
} from '@/components/site/Sections';
import { getFAQSchema } from '@/lib/schemas';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageBySlug('home');

  return buildPageMetadata(page?.seo, {
    fallbackTitle: 'BSM Engineering | Reinstatement Contractor & Manpower Supply Singapore',
    fallbackDescription:
      'BSM Engineering & Construction is Singapore’s trusted BCA-registered contractor for office & commercial reinstatement, skilled technical manpower supply, electrical, ceiling, awning, and waterproofing services.',
    path: '/',
    image: '/assets/hero-1.jpg',
  });
}

export default async function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getFAQSchema()),
        }}
      />
      <Hero />
      <About />
      <Services />
      <Engineering />
      <WhyBSM />
      <Industries />
      <Projects />
      <Credentials />
      <Testimonials />
      <Contact />
    </>
  );
}
