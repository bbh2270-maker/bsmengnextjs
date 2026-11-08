import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { getPageBySlug, getAllPageSlugs } from '@/lib/content';
import { buildPageMetadata } from '@/lib/seo';
import { getBreadcrumbSchema } from '@/lib/schemas';
import { PageBanner } from '@/components/site/PageBanner';
import { ServiceContact } from '@/components/site/ServiceContact';
import { Button } from '@/components/ui/button';

export async function generateStaticParams() {
  const slugs = await getAllPageSlugs();
  // Filter out slugs that have dedicated directories in src/app
  const reservedSlugs = new Set([
    'about',
    'contact-us',
    'contact',
    'services',
    'gallery',
    'testimonials',
    'get-a-quote',
    'industries',
    'careers',
    'projects',
    'reinstatement-hacking-work',
    'awning-work',
    'electrical-work',
    'waterproofing-works',
    'ceiling-work',
    'plumbing-work',
    'drywall-partition-work',
    'painting-work',
    'bus-duct-work',
    'manpower-supply',
  ]);

  return slugs
    .filter((slug) => !reservedSlugs.has(slug) && slug !== 'home')
    .map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPageBySlug(slug);

  if (!page) {
    return {};
  }

  return buildPageMetadata(page.seo, {
    fallbackTitle: page.title,
    fallbackDescription: `${page.title} - Professional Engineering & Construction Services in Singapore by BSM Engineering.`,
    path: `/${slug}`,
    image: page.featuredImage || '/assets/hero-1.jpg',
  });
}

export default async function DynamicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = await getPageBySlug(slug);

  if (!page) {
    notFound();
  }

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: page.title, url: `/${slug}` },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getBreadcrumbSchema(breadcrumbs)),
        }}
      />

      <PageBanner
        title={page.title}
        image={page.featuredImage}
        service={true}
      />

      <div className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Main Content Area */}
            <article className="lg:col-span-8">
              {page.content ? (
                <div
                  className="prose prose-lg max-w-none text-muted-foreground prose-headings:font-display prose-headings:text-navy prose-h2:text-3xl prose-h3:text-2xl prose-strong:text-navy prose-a:text-brand"
                  dangerouslySetInnerHTML={{ __html: page.content }}
                />
              ) : (
                <div className="space-y-8 text-muted-foreground">
                  <p className="text-lg leading-relaxed text-foreground">
                    {page.excerpt || 'BSM Engineering delivers expert commercial and industrial engineering solutions across Singapore.'}
                  </p>

                  <div className="rounded-xl border border-border bg-offwhite p-8">
                    <h2 className="font-display text-2xl font-bold text-navy">
                      Our Service Guarantee
                    </h2>
                    <ul className="mt-6 space-y-4">
                      {[
                        'BCA Registered and bizSAFE Level 3 Certified Operations',
                        'Strict adherence to Singapore Building & Construction Regulations',
                        'Dedicated Project Managers and Certified Safety Supervisors',
                        '100% In-house Skilled Tradesmen with verified CoreTrade certifications',
                        'On-time delivery guarantee with zero landlord handover disputes',
                      ].map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-brand" />
                          <span className="font-medium text-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-4 pt-4">
                    <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-brand">
                      <Link href="/get-a-quote">
                        Request a Quote <ArrowUpRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                    <Button asChild variant="outline" size="lg" className="border-navy text-navy hover:bg-navy hover:text-white">
                      <Link href="/contact-us">Speak with an Engineer</Link>
                    </Button>
                  </div>
                </div>
              )}
            </article>

            {/* Sticky Sidebar */}
            <aside className="space-y-8 lg:col-span-4">
              <ServiceContact service={page.title} />

              <div className="rounded-xl border border-border bg-navy p-8 text-on-dark">
                <h3 className="font-display text-xl font-bold uppercase tracking-wider text-brand-light">
                  Direct Inquiries
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-on-dark-muted">
                  Need immediate site inspection or an emergency reinstatement evaluation in Singapore?
                </p>
                <div className="mt-6">
                  <a
                    href="tel:+6569800553"
                    className="inline-flex w-full items-center justify-center rounded-lg bg-brand py-3 text-sm font-bold text-on-dark transition hover:bg-brand-accent"
                  >
                    Call (+65) 6980 0553
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
