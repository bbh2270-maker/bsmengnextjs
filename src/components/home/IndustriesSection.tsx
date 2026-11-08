import { Ship, Droplets, Building2, BatteryCharging, FlaskConical, Wind } from 'lucide-react';
import { INDUSTRIES } from '@/lib/constants';
import SectionHeading from '@/components/ui/SectionHeading';

const iconMap: Record<string, React.ReactNode> = {
  Ship: <Ship className="w-8 h-8" />,
  Droplets: <Droplets className="w-8 h-8" />,
  Building2: <Building2 className="w-8 h-8" />,
  BatteryCharging: <BatteryCharging className="w-8 h-8" />,
  FlaskConical: <FlaskConical className="w-8 h-8" />,
  Wind: <Wind className="w-8 h-8" />,
};

export default function IndustriesSection() {
  return (
    <section className="section-padding gradient-navy" id="industries" aria-labelledby="industries-heading">
      <div className="container-custom">
        <SectionHeading
          badge="Industries We Serve"
          title="Powering Critical Sectors Worldwide"
          description="Decades of experience delivering specialized engineering manpower across the world's most demanding industries."
          light
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES.map((industry) => (
            <div
              key={industry.slug}
              className="group relative rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 md:p-8 hover:bg-white/10 hover:border-accent/30 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-accent/20 text-accent-light flex items-center justify-center mb-5 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                {iconMap[industry.icon]}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{industry.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{industry.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
