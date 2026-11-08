'use client';

import { useState, FormEvent } from 'react';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';

type FormState = 'idle' | 'submitting' | 'success' | 'error';

const TRADES = [
  'Welder (SMAW/GTAW/FCAW/SAW)',
  'Pipe Fitter',
  'Structural Fitter',
  'Rigger',
  'Scaffolder',
  'Electrician',
  'Instrumentation Technician',
  'Millwright',
  'NDT Inspector',
  'QA/QC Inspector',
  'Mechanical Technician',
  'Crane Operator',
  'Other',
];

export default function CareerForm() {
  const [formState, setFormState] = useState<FormState>('idle');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState('submitting');

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const res = await fetch('/api/careers', {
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
      <div className="text-center py-12 bg-green-50 rounded-2xl border border-green-100">
        <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-navy-900 mb-2">Application Submitted!</h3>
        <p className="text-gray-600 mb-4">Our recruitment team will review your application and contact you shortly.</p>
        <button onClick={() => setFormState('idle')} className="btn-primary">Submit Another Application</button>
      </div>
    );
  }

  const inputClass = "w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm";

  return (
    <form onSubmit={handleSubmit} className="space-y-5 bg-gray-50 p-6 md:p-8 rounded-2xl border border-gray-100" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="career-name" className="block text-sm font-medium text-gray-700 mb-1.5">Full Name *</label>
          <input type="text" id="career-name" name="name" required className={inputClass} placeholder="Your full name" />
        </div>
        <div>
          <label htmlFor="career-email" className="block text-sm font-medium text-gray-700 mb-1.5">Email *</label>
          <input type="email" id="career-email" name="email" required className={inputClass} placeholder="your@email.com" />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="career-phone" className="block text-sm font-medium text-gray-700 mb-1.5">Phone *</label>
          <input type="tel" id="career-phone" name="phone" required className={inputClass} placeholder="+XX XXXX XXXX" />
        </div>
        <div>
          <label htmlFor="career-trade" className="block text-sm font-medium text-gray-700 mb-1.5">Trade / Skill *</label>
          <select id="career-trade" name="trade" required className={`${inputClass} bg-white`}>
            <option value="">Select your trade</option>
            {TRADES.map((trade) => (
              <option key={trade} value={trade}>{trade}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="career-exp" className="block text-sm font-medium text-gray-700 mb-1.5">Years of Experience *</label>
          <select id="career-exp" name="experience" required className={`${inputClass} bg-white`}>
            <option value="">Select experience</option>
            <option value="0-2">0 – 2 years</option>
            <option value="3-5">3 – 5 years</option>
            <option value="6-10">6 – 10 years</option>
            <option value="10+">10+ years</option>
          </select>
        </div>
        <div>
          <label htmlFor="career-location" className="block text-sm font-medium text-gray-700 mb-1.5">Current Location *</label>
          <input type="text" id="career-location" name="currentLocation" required className={inputClass} placeholder="City, Country" />
        </div>
      </div>
      <div>
        <label htmlFor="career-certs" className="block text-sm font-medium text-gray-700 mb-1.5">Certifications Held</label>
        <input type="text" id="career-certs" name="certifications" className={inputClass} placeholder="e.g. AWS CWI, CSWIP 3.1, BOSIET" />
      </div>
      <div>
        <label htmlFor="career-message" className="block text-sm font-medium text-gray-700 mb-1.5">Additional Information</label>
        <textarea id="career-message" name="message" rows={3} className={`${inputClass} resize-none`} placeholder="Anything else you'd like us to know..." />
      </div>

      {formState === 'error' && (
        <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-3 rounded-lg">
          <AlertCircle className="w-4 h-4 shrink-0" />
          Something went wrong. Please try again.
        </div>
      )}

      <button type="submit" disabled={formState === 'submitting'} className="btn-primary w-full sm:w-auto disabled:opacity-50">
        {formState === 'submitting' ? (
          <>
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
            Submitting...
          </>
        ) : (
          <>
            <Send className="w-4 h-4 mr-2" />
            Submit Application
          </>
        )}
      </button>
    </form>
  );
}
