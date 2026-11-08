import { Metadata } from 'next';
import { generatePageMetadata } from '@/lib/metadata';
import { getBreadcrumbSchema } from '@/lib/schemas';
import { QuoteView } from '@/components/site/QuoteView';

export const metadata: Metadata = generatePageMetadata({
  title: 'Request a Free Quotation | Reinstatement & Manpower Singapore',
  description: 'Request a free, competitive quote from BSM Engineering for reinstatement, hacking, electrical, ceiling, waterproofing, awning, or manpower supply in Singapore. Fast turnaround.',
  path: '/get-a-quote',
  image: '/assets/hero-2.jpg',
  keywords: [
    'reinstatement quote Singapore',
    'manpower supply quotation',
    'construction quote Singapore',
    'office reinstatement cost',
    'commercial reinstatement price Singapore',
  ],
});

export default function GetAQuotePage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Get a Quote', url: '/get-a-quote' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <QuoteView />
    </>
  );
}
