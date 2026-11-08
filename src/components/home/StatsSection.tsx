import { STATS } from '@/lib/constants';
import AnimatedCounter from '@/components/ui/AnimatedCounter';

export default function StatsSection() {
  return (
    <section id="stats" className="gradient-navy py-16 md:py-20 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5" aria-hidden="true">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-safety rounded-full blur-3xl" />
      </div>
      <div className="container-custom relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {STATS.map((stat) => (
            <AnimatedCounter key={stat.label} value={stat.value} label={stat.label} />
          ))}
        </div>
      </div>
    </section>
  );
}
