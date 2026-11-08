'use client';

import { useState, FormEvent } from 'react';
import { Send, CheckCircle, AlertCircle, Clock, Shield, Users } from 'lucide-react';
import { SERVICES, INDUSTRIES } from '@/lib/constants';
import SectionHeading from '@/components/ui/SectionHeading';

type FormState = 'idle' | 'submitting' | 'success' | 'error';

export default function RFQSection() {
  const [formState, setFormState] = useState<FormState>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState('submitting');
    setErrors({});

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    // Basic validation
    const newErrors: Record<string, string> = {};
    if (!data.name || String(data.name).length < 2) newErrors.name = 'Name is required';
    if (!data.email || !String(data.email).includes('@')) newErrors.email = 'Valid email is required';
    if (!data.phone) newErrors.phone = 'Phone number is required';
    if (!data.company) newErrors.company = 'Company name is required';
    if (!data.serviceRequired) newErrors.serviceRequired = 'Please select a service';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setFormState('idle');
      return;
    }

    try {
      const res = await fetch('/api/rfq', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setFormState('success');
        (e.target as HTMLFormElement).reset();
      } else {
        setFormState('error');
      }
    } catch {
      setFormState('error');
    }
  };

  if (formState === 'success') {
    return (
      <section className="section-padding bg-white" id="rfq">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center py-16">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-navy-900 mb-3">Quote Request Submitted!</h3>
            <p className="text-gray-600 mb-6">
              Thank you for your inquiry. Our team will review your requirements and respond within 24 hours.
            </p>
            <button
              onClick={() => setFormState('idle')}
              className="btn-primary"
            >
              Submit Another Request
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section-padding bg-white" id="rfq" aria-labelledby="rfq-heading">
      <div className="container-custom">
        <SectionHeading
          badge="Get Started"
          title="Request a Quotation"
          description="Tell us about your manpower requirements and we'll provide a tailored proposal within 24 hours."
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16 max-w-6xl mx-auto">
          {/* Form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="rfq-name" className="block text-sm font-medium text-gray-700 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="rfq-name"
                    name="name"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm"
                    placeholder="John Smith"
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="rfq-email" className="block text-sm font-medium text-gray-700 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="rfq-email"
                    name="email"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm"
                    placeholder="john@company.com"
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="rfq-phone" className="block text-sm font-medium text-gray-700 mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="rfq-phone"
                    name="phone"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm"
                    placeholder="+65 XXXX XXXX"
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>
                <div>
                  <label htmlFor="rfq-company" className="block text-sm font-medium text-gray-700 mb-1.5">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    id="rfq-company"
                    name="company"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm"
                    placeholder="Company Ltd."
                  />
                  {errors.company && <p className="text-red-500 text-xs mt-1">{errors.company}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="rfq-service" className="block text-sm font-medium text-gray-700 mb-1.5">
                    Service Required *
                  </label>
                  <select
                    id="rfq-service"
                    name="serviceRequired"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm bg-white"
                  >
                    <option value="">Select a service</option>
                    {SERVICES.map((s) => (
                      <option key={s.slug} value={s.title}>{s.shortTitle}</option>
                    ))}
                  </select>
                  {errors.serviceRequired && <p className="text-red-500 text-xs mt-1">{errors.serviceRequired}</p>}
                </div>
                <div>
                  <label htmlFor="rfq-industry" className="block text-sm font-medium text-gray-700 mb-1.5">
                    Industry
                  </label>
                  <select
                    id="rfq-industry"
                    name="industry"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm bg-white"
                  >
                    <option value="">Select industry</option>
                    {INDUSTRIES.map((i) => (
                      <option key={i.slug} value={i.title}>{i.title}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label htmlFor="rfq-workers" className="block text-sm font-medium text-gray-700 mb-1.5">
                    Workers Needed
                  </label>
                  <input
                    type="text"
                    id="rfq-workers"
                    name="workersNeeded"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm"
                    placeholder="e.g. 50"
                  />
                </div>
                <div>
                  <label htmlFor="rfq-duration" className="block text-sm font-medium text-gray-700 mb-1.5">
                    Project Duration
                  </label>
                  <input
                    type="text"
                    id="rfq-duration"
                    name="projectDuration"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm"
                    placeholder="e.g. 6 months"
                  />
                </div>
                <div>
                  <label htmlFor="rfq-location" className="block text-sm font-medium text-gray-700 mb-1.5">
                    Project Location
                  </label>
                  <input
                    type="text"
                    id="rfq-location"
                    name="projectLocation"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm"
                    placeholder="e.g. Singapore"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="rfq-details" className="block text-sm font-medium text-gray-700 mb-1.5">
                  Additional Details
                </label>
                <textarea
                  id="rfq-details"
                  name="details"
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm resize-none"
                  placeholder="Tell us more about your project requirements..."
                />
              </div>

              {formState === 'error' && (
                <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-3 rounded-lg">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  Something went wrong. Please try again or email us directly.
                </div>
              )}

              <button
                type="submit"
                disabled={formState === 'submitting'}
                className="btn-primary w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {formState === 'submitting' ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Submit Quote Request
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Info Side */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-navy-900 rounded-2xl p-6 md:p-8 text-white">
              <h3 className="text-lg font-bold mb-4">Why Choose BSM?</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-accent-light mt-0.5 shrink-0" />
                  <div>
                    <span className="font-semibold block text-sm">Rapid Mobilization</span>
                    <span className="text-gray-400 text-xs">Workers deployed within 7–14 days</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-accent-light mt-0.5 shrink-0" />
                  <div>
                    <span className="font-semibold block text-sm">ISO Certified</span>
                    <span className="text-gray-400 text-xs">ISO 9001, 45001, 14001 compliant</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Users className="w-5 h-5 text-accent-light mt-0.5 shrink-0" />
                  <div>
                    <span className="font-semibold block text-sm">5000+ Workers</span>
                    <span className="text-gray-400 text-xs">Pre-qualified and trade-tested</span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <h3 className="text-lg font-bold text-navy-900 mb-2">Prefer to Talk?</h3>
              <p className="text-sm text-gray-600 mb-4">Our team is available to discuss your requirements directly.</p>
              <a
                href="mailto:info@bsmengg.com"
                className="text-accent font-semibold text-sm hover:text-accent-hover transition-colors"
              >
                info@bsmengg.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
