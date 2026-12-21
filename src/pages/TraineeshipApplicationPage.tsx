import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../data/academyData';
import { PageRoute } from '../types';

interface TraineeshipApplicationPageProps {
  onNavigate: (route: PageRoute) => void;
}

interface TraineeshipForm {
  firstName: string;
  lastName: string;
  email: string;
  whatsappNumber: string;
  alternativeNumber: string;
  streetAddress: string;
  city: string;
  country: string;
}

export function TraineeshipApplicationPage({ onNavigate }: TraineeshipApplicationPageProps) {
  const [form, setForm] = useState<TraineeshipForm>({
    firstName: '',
    lastName: '',
    email: '',
    whatsappNumber: '',
    alternativeNumber: '',
    streetAddress: '',
    city: '',
    country: 'Nigeria',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof TraineeshipForm, string>>>({});
  const [preparedWhatsappUrl, setPreparedWhatsappUrl] = useState<string | null>(null);
  const [preparedMessage, setPreparedMessage] = useState<string>('');

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof TraineeshipForm, string>> = {};
    if (!form.firstName.trim()) nextErrors.firstName = 'First Name is required.';
    if (!form.lastName.trim()) nextErrors.lastName = 'Last Name is required.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.whatsappNumber.trim() || form.whatsappNumber.replace(/\D/g, '').length < 10) {
      nextErrors.whatsappNumber = 'Please enter a valid WhatsApp phone number.';
    }
    if (!form.streetAddress.trim()) nextErrors.streetAddress = 'Street Address is required.';
    if (!form.city.trim()) nextErrors.city = 'City is required.';
    if (!form.country.trim()) nextErrors.country = 'Country is required.';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const message = [
      'TRAINING PROGRAM APPLICATION — MEZIRA TECH ACADEMY',
      '----------------------------------------------',
      `First Name: ${form.firstName.trim()}`,
      `Last Name: ${form.lastName.trim()}`,
      `Email Address: ${form.email.trim()}`,
      `WhatsApp Number: ${form.whatsappNumber.trim()}`,
      `Alternative Phone Number: ${form.alternativeNumber.trim() || 'Not provided'}`,
      `Street Address: ${form.streetAddress.trim()}`,
      `City: ${form.city.trim()}`,
      `Country: ${form.country.trim()}`,
    ].join('\n');

    const url = buildWhatsAppUrl(message);
    setPreparedMessage(message);
    setPreparedWhatsappUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="bg-[#102D59] text-white py-12 lg:py-16 min-h-[80vh]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'traineeship' })}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#78B9FF] hover:text-[#F4C430] transition-colors mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Training Program</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 bg-white text-[#0B1D38] rounded-xl p-6 sm:p-8 shadow-xl">
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#102D59] mb-2">
              APPLY FOR THE MEZIRA TECH ACADEMY TRAINING PROGRAM
            </h1>
            <p className="text-sm text-slate-600 mb-7">
              Take the first step towards developing your technology skills and building a career in
              the digital industry.
            </p>

            {preparedWhatsappUrl && (
              <div
                role="status"
                className="mb-8 p-6 rounded-xl bg-[#0B1D38] text-white border border-[#F4C430]"
              >
                <div className="flex items-start gap-3 mb-3">
                  <CheckCircle2 className="w-6 h-6 text-[#F4C430] shrink-0 mt-0.5" />
                  <div>
                    <h2 className="font-display font-bold text-lg text-[#F4C430]">
                      Send Your Prepared WhatsApp Application to Complete Submission
                    </h2>
                    <p className="text-sm text-white/90 mt-1 leading-relaxed">
                      Please click <strong>Send</strong> inside WhatsApp to deliver your application
                      to our admissions team. Once received, our course advisor will guide you on
                      scheduling your aptitude test and interview at the Surulere campus.
                    </p>
                  </div>
                </div>
                <pre className="text-xs bg-[#102D59] p-4 rounded-lg text-white/85 whitespace-pre-wrap font-mono mb-4 overflow-x-auto">
                  {preparedMessage}
                </pre>
                <a
                  href={preparedWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#F4C430] hover:bg-[#e5b520] text-[#0B1D38] font-display font-bold text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>OPEN WHATSAPP TO SEND APPLICATION</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="tFirstName"
                    className="block text-xs font-bold text-[#102D59] uppercase tracking-wider mb-1.5"
                  >
                    First Name *
                  </label>
                  <input
                    id="tFirstName"
                    type="text"
                    value={form.firstName}
                    onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0B1D38] focus:outline-none focus:ring-2 focus:ring-[#102D59]"
                    placeholder="Enter first name"
                  />
                  {errors.firstName && (
                    <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.firstName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="tLastName"
                    className="block text-xs font-bold text-[#102D59] uppercase tracking-wider mb-1.5"
                  >
                    Last Name *
                  </label>
                  <input
                    id="tLastName"
                    type="text"
                    value={form.lastName}
                    onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0B1D38] focus:outline-none focus:ring-2 focus:ring-[#102D59]"
                    placeholder="Enter last name"
                  />
                  {errors.lastName && (
                    <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.lastName}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="tEmail"
                  className="block text-xs font-bold text-[#102D59] uppercase tracking-wider mb-1.5"
                >
                  Email Address *
                </label>
                <input
                  id="tEmail"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0B1D38] focus:outline-none focus:ring-2 focus:ring-[#102D59]"
                  placeholder="you@example.com"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="tWhatsapp"
                    className="block text-xs font-bold text-[#102D59] uppercase tracking-wider mb-1.5"
                  >
                    WhatsApp Number *
                  </label>
                  <input
                    id="tWhatsapp"
                    type="tel"
                    value={form.whatsappNumber}
                    onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0B1D38] focus:outline-none focus:ring-2 focus:ring-[#102D59]"
                    placeholder="e.g. 08012345678"
                  />
                  {errors.whatsappNumber && (
                    <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.whatsappNumber}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="tAltPhone"
                    className="block text-xs font-bold text-[#102D59] uppercase tracking-wider mb-1.5"
                  >
                    Alternative Phone Number
                  </label>
                  <input
                    id="tAltPhone"
                    type="tel"
                    value={form.alternativeNumber}
                    onChange={(e) => setForm({ ...form, alternativeNumber: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0B1D38] focus:outline-none focus:ring-2 focus:ring-[#102D59]"
                    placeholder="Optional"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="tStreet"
                  className="block text-xs font-bold text-[#102D59] uppercase tracking-wider mb-1.5"
                >
                  Street Address *
                </label>
                <input
                  id="tStreet"
                  type="text"
                  value={form.streetAddress}
                  onChange={(e) => setForm({ ...form, streetAddress: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0B1D38] focus:outline-none focus:ring-2 focus:ring-[#102D59]"
                  placeholder="Enter street address"
                />
                {errors.streetAddress && (
                  <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.streetAddress}</span>
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="tCity"
                    className="block text-xs font-bold text-[#102D59] uppercase tracking-wider mb-1.5"
                  >
                    City *
                  </label>
                  <input
                    id="tCity"
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0B1D38] focus:outline-none focus:ring-2 focus:ring-[#102D59]"
                    placeholder="e.g. Lagos"
                  />
                  {errors.city && (
                    <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.city}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="tCountry"
                    className="block text-xs font-bold text-[#102D59] uppercase tracking-wider mb-1.5"
                  >
                    Country *
                  </label>
                  <input
                    id="tCountry"
                    type="text"
                    value={form.country}
                    onChange={(e) => setForm({ ...form, country: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0B1D38] focus:outline-none focus:ring-2 focus:ring-[#102D59]"
                    placeholder="Nigeria"
                  />
                  {errors.country && (
                    <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.country}</span>
                    </p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-lg bg-[#F4C430] hover:bg-[#e5b520] text-[#0B1D38] font-display font-bold text-sm sm:text-base transition-colors cursor-pointer"
              >
                <MessageCircle className="w-5 h-5" />
                <span>SUBMIT APPLICATION</span>
              </button>
            </form>
          </div>

          {/* Traineeship Eligibility Reminder */}
          <aside className="lg:col-span-4 p-6 rounded-xl bg-[#0B1D38] border border-white/15 space-y-4">
            <div className="inline-flex items-center gap-2 text-[#F4C430] font-display font-bold text-lg">
              <ShieldCheck className="w-5 h-5" />
              <h2>Admission Checklist</h2>
            </div>
            <ul className="space-y-3 text-sm text-white/85">
              <li>• Educational Qualification: SSCE, NECO, or GCE.</li>
              <li>• Basic computer skills and operations.</li>
              <li>• Availability: 3 days every week for 6 months.</li>
              <li>• Aptitude test and interview at the Surulere campus.</li>
            </ul>
            <p className="text-xs text-[#78B9FF] pt-3 border-t border-white/10">
              After submitting your application via WhatsApp, our admissions team will contact you
              with your assessment instructions.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
