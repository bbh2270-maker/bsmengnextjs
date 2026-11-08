import { Metadata } from 'next';
import { generatePageMetadata } from '@/lib/metadata';
import { getBreadcrumbSchema } from '@/lib/schemas';
import { PageBanner } from '@/components/site/PageBanner';
import CareerForm from '@/components/careers/CareerForm';
import { Briefcase, MapPin, Shield, TrendingUp, Globe, Award } from 'lucide-react';

export const metadata: Metadata = generatePageMetadata({
  title: 'Careers & Recruitment | Join Our Engineering Workforce Singapore',
  description: 'Join BSM Engineering’s certified workforce. We recruit skilled welders, electricians, plumbers, supervisors, and trade specialists for top Singapore construction and engineering projects.',
  path: '/careers',
  image: '/assets/hero-3.jpg',
  keywords: [
    'BSM Engineering careers',
    'construction jobs Singapore',
    'welder recruitment Singapore',
    'electrician jobs Singapore',
    'site supervisor jobs Singapore',
  ],
});

const benefits = [
  { icon: Globe, title: 'Prestigious Projects', desc: 'Work across major Singapore infrastructure, commercial developments and industrial facilities.' },
  { icon: TrendingUp, title: 'Skill Progression', desc: 'Continuous on-the-job training, upskilling, and multi-skill development.' },
  { icon: Shield, title: 'Safety Commitment', desc: 'Strict bizSAFE Level 3 safety protocols and high-grade protective gear provided.' },
  { icon: Briefcase, title: 'Competitive Package', desc: 'Rewarding remuneration with OT, safety incentives and timely salary disbursements.' },
  { icon: MapPin, title: 'Logistics & Well-being', desc: 'Structured transport, accommodation welfare and health coverage.' },
  { icon: Award, title: 'BCA & MOM Recognized', desc: 'Support for CoreTrade, multi-skilling and recognized trade qualifications.' },
];

export default function CareersPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Careers & Recruitment', url: '/careers' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PageBanner title="Careers & Recruitment" image="/assets/hero-3.jpg" />

      <section className="bg-background py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">Work With Us</p>
            <h1 className="mt-4 font-display text-3xl font-extrabold text-navy sm:text-5xl">
              Build your technical career with BSM
            </h1>
            <p className="mt-4 text-base text-muted-foreground">
              We are constantly seeking certified welders, electricians, plumbers, supervisors, and skilled tradesmen to strengthen our growing Singapore workforce.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((item) => (
              <div
                key={item.title}
                className="group rounded-md border border-border bg-background p-6 text-center transition hover:-translate-y-1 hover:border-brand hover:shadow-lg"
              >
                <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-brand/10 text-brand group-hover:bg-brand group-hover:text-on-dark transition-colors">
                  <item.icon className="h-6 w-6" />
                </div>
                <h2 className="font-display text-lg font-bold text-navy">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Application Form */}
          <div className="mx-auto mt-20 max-w-3xl rounded-md border-t-4 border-brand bg-offwhite p-8 sm:p-10 shadow-sm">
            <div className="text-center mb-8">
              <p className="eyebrow">Direct Application</p>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-navy sm:text-3xl">
                Submit Your Trade Profile
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Our HR & recruitment coordinators will review your credentials and contact you directly.
              </p>
            </div>
            <CareerForm />
          </div>
        </div>
      </section>
    </>
  );
}
