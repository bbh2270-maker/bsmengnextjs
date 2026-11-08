import { permanentRedirect } from 'next/navigation';

const slugRedirects: Record<string, string> = {
  'manpower-supply': '/manpower-supply',
  'technical-manpower-supply': '/manpower-supply',
  'reinstatement-hacking-work': '/reinstatement-hacking-work',
  'plant-maintenance': '/reinstatement-hacking-work',
  'awning-work': '/awning-work',
  'mechanical-engineering': '/awning-work',
  'electrical-work': '/electrical-work',
  'ei-services': '/electrical-work',
  'waterproofing-works': '/waterproofing-works',
  'ceiling-work': '/ceiling-work',
  'plumbing-work': '/plumbing-work',
  'drywall-partition-work': '/drywall-partition-work',
  'painting-work': '/painting-work',
  'bus-duct-work': '/bus-duct-work',
  'qa-qc-inspection': '/services',
  'fabrication-services': '/services',
};

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const target = slugRedirects[slug] || '/services';
  permanentRedirect(target);
}
