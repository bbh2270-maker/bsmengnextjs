import { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/constants';
import { getAllPageSlugs } from '@/lib/content';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_CONFIG.url;
  const lastModified = new Date();

  // Core priority routes
  const coreRoutes = [
    { path: '', priority: 1.0, freq: 'daily' },
    { path: '/reinstatement-hacking-work', priority: 0.95, freq: 'weekly' },
    { path: '/manpower-supply', priority: 0.95, freq: 'weekly' },
    { path: '/services', priority: 0.9, freq: 'weekly' },
    { path: '/get-a-quote', priority: 0.9, freq: 'monthly' },
    { path: '/contact-us', priority: 0.9, freq: 'monthly' },
    { path: '/about', priority: 0.85, freq: 'monthly' },
    { path: '/electrical-work', priority: 0.85, freq: 'weekly' },
    { path: '/awning-work', priority: 0.85, freq: 'weekly' },
    { path: '/waterproofing-works', priority: 0.85, freq: 'weekly' },
    { path: '/ceiling-work', priority: 0.85, freq: 'weekly' },
    { path: '/plumbing-work', priority: 0.85, freq: 'weekly' },
    { path: '/drywall-partition-work', priority: 0.85, freq: 'weekly' },
    { path: '/painting-work', priority: 0.85, freq: 'weekly' },
    { path: '/bus-duct-work', priority: 0.85, freq: 'weekly' },
    { path: '/projects', priority: 0.8, freq: 'weekly' },
    { path: '/gallery', priority: 0.8, freq: 'weekly' },
    { path: '/testimonials', priority: 0.8, freq: 'monthly' },
    { path: '/industries', priority: 0.75, freq: 'monthly' },
    { path: '/careers', priority: 0.7, freq: 'weekly' },
  ];

  const corePaths = new Set(coreRoutes.map((r) => r.path));

  // Dynamically pull all other slugs
  const allSlugs = await getAllPageSlugs();
  const dynamicRoutes = allSlugs
    .filter((slug) => slug !== 'home' && !corePaths.has(`/${slug}`))
    .map((slug) => ({
      path: `/${slug}`,
      priority: 0.75,
      freq: 'weekly',
    }));

  const allRoutes = [...coreRoutes, ...dynamicRoutes];

  return allRoutes.map((r) => ({
    url: `${baseUrl}${r.path}`,
    lastModified,
    changeFrequency: r.freq as any,
    priority: r.priority,
  }));
}
