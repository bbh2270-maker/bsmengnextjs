import Link from 'next/link';
import { ArrowRight, Users, Wrench, Cog, Zap, ClipboardCheck, Factory } from 'lucide-react';
import { SERVICES } from '@/lib/constants';
import SectionHeading from '@/components/ui/SectionHeading';

const iconMap: Record<string, React.ReactNode> = {
  Users: <Users className="w-7 h-7" />,
  Wrench: <Wrench className="w-7 h-7" />,
  Cog: <Cog className="w-7 h-7" />,
  Zap: <Zap className="w-7 h-7" />,
  ClipboardCheck: <ClipboardCheck className="w-7 h-7" />,
  Factory: <Factory className="w-7 h-7" />,
};

export default function ServicesSection() {
  return (
    <section className="section-padding bg-gray-50" id="services" aria-labelledby="services-heading">
      <div className="container-custom">
        <SectionHeading
          badge="What We Do"
          title="Comprehensive Engineering Services"
          description="From skilled manpower deployment to turnkey engineering solutions, we deliver excellence across every discipline."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {SERVICES.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="card group p-6 md:p-8 hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-5 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                {iconMap[service.icon]}
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-3 group-hover:text-accent transition-colors">
                {service.shortTitle}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                {service.description}
              </p>
              <div className="flex items-center text-accent font-semibold text-sm group-hover:gap-3 gap-1.5 transition-all">
                Learn More
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
