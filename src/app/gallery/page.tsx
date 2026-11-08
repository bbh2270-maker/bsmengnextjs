import { Metadata } from 'next';
import { generatePageMetadata } from '@/lib/metadata';
import { getBreadcrumbSchema } from '@/lib/schemas';
import { GalleryView } from '@/components/site/GalleryView';

export const metadata: Metadata = generatePageMetadata({
  title: 'Work Gallery & Project Portfolio Singapore',
  description: 'View original project photographs from BSM Engineering Singapore: commercial reinstatement, office hacking, awning canopy, electrical wiring, false ceiling, and renovation works.',
  path: '/gallery',
  image: '/__l5e/assets-v1/8a99f077-2800-4c04-aef6-d71090d84ae5/reinstatement-0.png',
  keywords: [
    'BSM Engineering gallery',
    'reinstatement projects Singapore',
    'commercial renovation photos',
    'electrical installation photos Singapore',
    'awning canopy projects Singapore',
  ],
});

export default function GalleryPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Work Gallery', url: '/gallery' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <GalleryView />
    </>
  );
}
