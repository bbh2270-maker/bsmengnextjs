import { Star, Quote, Building2, CheckCircle2 } from 'lucide-react';

const testimonials = [
  {
    name: 'Mr. Wong',
    role: 'Operations Director',
    company: 'Commercial Asset Management Pte Ltd',
    location: 'Raffles Place, Singapore',
    service: 'Office Reinstatement (12,000 sqft)',
    rating: 5,
    quote:
      'BSM Engineering handled our full office tenancy reinstatement with absolute precision. Their team hacked down partitions, restored original ceiling grids, and rectified electrical conduits within 2 weeks. The building management passed the handover inspection on the very first round!',
  },
  {
    name: 'Faizal',
    role: 'Project Manager',
    company: 'Apex Logistics & Warehousing',
    location: 'Jurong Industrial Estate, Singapore',
    service: 'Electrical, Bus Duct & Awning Works',
    rating: 5,
    quote:
      'We engaged BSM for heavy electrical upgrading and exterior canopy awning fabrication at our Tuas warehouse. Their in-house electricians are EMA licensed and extremely safety-conscious. They finished on schedule without disrupting our daily 24/7 loading operations.',
  },
  {
    name: 'Jacob Tan',
    role: 'Facilities Head',
    company: 'Horizon Retail & F&B Holdings',
    location: 'Orchard Road, Singapore',
    service: 'Retail Reinstatement & Plumbing',
    rating: 5,
    quote:
      'Reinstating an F&B kitchen in a high-traffic mall has strict night-work restrictions. BSM Engineering deployed a dedicated night crew, cleared all grease traps, restored floor screed, and managed debris disposal flawlessly. Will definitely hire them again.',
  },
];

export function TestimonialsSection() {
  return (
    <section className="bg-slate-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-orange-100 px-4 py-1 text-xs font-bold uppercase tracking-wider text-orange-700">
            Client Endorsements
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-5xl">
            Trusted by Singapore Businesses & Landlords
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Read what corporate tenants, property managers, and facility executives have to say about our reinstatement and engineering services.
          </p>
        </div>

        {/* 3 Review Cards Grid */}
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl"
            >
              <div>
                {/* Header: Rating & Quote Icon */}
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-amber-500">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="h-8 w-8 text-orange-200" />
                </div>

                {/* Service Tag */}
                <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  <span>{item.service}</span>
                </div>

                {/* Quote Text */}
                <p className="mt-4 text-sm leading-relaxed text-slate-700 italic">
                  "{item.quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className="mt-8 border-t border-slate-100 pt-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy font-display text-sm font-bold text-white">
                    {item.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-bold text-navy">
                      {item.name}
                    </h4>
                    <p className="text-xs text-slate-500">{item.role}</p>
                    <p className="text-xs font-medium text-orange-600">
                      {item.company}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Overall Rating Proof Banner */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-8 rounded-xl border border-slate-200 bg-white px-8 py-5 text-center shadow-sm">
          <div className="flex items-center gap-2">
            <div className="flex gap-1 text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="font-display text-lg font-extrabold text-navy">4.9 / 5.0</span>
          </div>
          <div className="hidden h-6 w-px bg-slate-200 sm:block" />
          <div className="text-sm font-semibold text-slate-700">
            Over <span className="text-navy font-bold">250+ Commercial Clients</span> Handed Over in Singapore
          </div>
          <div className="hidden h-6 w-px bg-slate-200 sm:block" />
          <div className="text-xs text-slate-500">
            100% Landlord Security Deposit Clearance
          </div>
        </div>
      </div>
    </section>
  );
}
