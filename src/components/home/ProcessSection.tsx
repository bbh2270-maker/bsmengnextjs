import { FileSearch, UserCheck, Plane, ArrowRight } from 'lucide-react';
import { PROCESS_STEPS } from '@/lib/constants';
import SectionHeading from '@/components/ui/SectionHeading';

const iconMap: Record<string, React.ReactNode> = {
  FileSearch: <FileSearch className="w-8 h-8" />,
  UserCheck: <UserCheck className="w-8 h-8" />,
  Plane: <Plane className="w-8 h-8" />,
};

export default function ProcessSection() {
  return (
    <section className="section-padding bg-white" id="process" aria-labelledby="process-heading">
      <div className="container-custom">
        <SectionHeading
          badge="How We Work"
          title="Our Streamlined Process"
          description="From requirement to deployment, our proven 3-step process ensures you get the right talent, on time, every time."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 relative">
          {/* Connecting line - desktop only */}
          <div className="hidden md:block absolute top-16 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-accent/20 via-accent to-accent/20" aria-hidden="true" />

          {PROCESS_STEPS.map((step, index) => (
            <div key={step.step} className="relative text-center group">
              {/* Step number & icon */}
              <div className="relative inline-flex items-center justify-center mb-6">
                <div className="w-20 h-20 rounded-2xl bg-accent/10 text-accent flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-all duration-300 relative z-10">
                  {iconMap[step.icon]}
                </div>
                <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-navy-900 text-white text-sm font-bold flex items-center justify-center z-20">
                  {step.step}
                </span>
              </div>

              <h3 className="text-xl font-bold text-navy-900 mb-3">{step.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed max-w-sm mx-auto">{step.description}</p>

              {index < PROCESS_STEPS.length - 1 && (
                <div className="md:hidden flex justify-center my-6">
                  <ArrowRight className="w-6 h-6 text-accent rotate-90" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
