import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  ACADEMY_LOCATIONS,
  ACADEMY_PHONE_DISPLAY,
  buildWhatsAppUrl,
} from '../data/academyData';
import { PageRoute } from '../types';

interface ContactPageProps {
  onNavigate: (route: PageRoute) => void;
}

interface ContactFormState {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  interest: string;
  message: string;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [form, setForm] = useState<ContactFormState>({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    interest: 'Course Enquiry',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [preparedWhatsappUrl, setPreparedWhatsappUrl] = useState<string | null>(null);
  const [preparedText, setPreparedText] = useState('');

  const directWhatsappUrl = buildWhatsAppUrl(
    'Hello MEZIRA TECH ACADEMY, I would like to make an enquiry.'
  );
  const advisorUrl = buildWhatsAppUrl(
    'Hello MEZIRA TECH ACADEMY, I would like to chat with a course advisor.'
  );

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof ContactFormState, string>> = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Full Name is required.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 10) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!form.subject.trim()) nextErrors.subject = 'Subject is required.';
    if (!form.message.trim()) nextErrors.message = 'Please enter your message.';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const text = [
      'CONTACT MESSAGE — MEZIRA TECH ACADEMY',
      '-------------------------------------',
      `Full Name: ${form.fullName.trim()}`,
      `Email Address: ${form.email.trim()}`,
      `Phone Number: ${form.phone.trim()}`,
      `Subject: ${form.subject.trim()}`,
      `Interested In: ${form.interest}`,
      `Message: ${form.message.trim()}`,
    ].join('\n');

    const url = buildWhatsAppUrl(text);
    setPreparedText(text);
    setPreparedWhatsappUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div>
      {/* SECTION 1: CONTACT INTRODUCTION */}
      <section className="bg-[#102D59] text-white py-14 lg:py-18 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] text-[#F4C430] leading-tight mb-3">
              GET IN TOUCH WITH MEZIRA TECH ACADEMY
            </h1>
            <h2 className="font-display font-semibold text-lg sm:text-xl text-[#78B9FF] mb-5">
              We Are Ready to Help You Begin Your Technology Journey.
            </h2>
            <div className="space-y-3 text-base text-white/90 leading-relaxed">
              <p>
                Have questions about our courses, training program, admission requirements or
                learning options?
              </p>
              <p>
                Our team is available to provide information, answer your questions and guide you
                towards the right programme.
              </p>
              <p>
                Whether you are a beginner exploring technology for the first time or a professional
                looking to develop new skills, we would be happy to hear from you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: CONTACT INFORMATION & CAMPUS MAP PLACEHOLDERS */}
      <section className="bg-[#0B1D38] text-white py-14 lg:py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {/* Phone Card */}
            <div className="p-6 rounded-xl bg-[#102D59] border border-white/15 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#F4C430] text-[#0B1D38] mb-4">
                  <Phone className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-base text-[#F4C430] mb-1">
                  PHONE NUMBER
                </h3>
                <p className="font-display font-bold text-xl text-white tabular-nums mb-5">
                  {ACADEMY_PHONE_DISPLAY}
                </p>
              </div>
              <a
                href={`tel:${ACADEMY_PHONE_DISPLAY}`}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#F4C430] hover:bg-[#e5b520] text-[#0B1D38] font-display font-bold text-xs transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>CALL US</span>
              </a>
            </div>

            {/* WhatsApp Card */}
            <div className="p-6 rounded-xl bg-[#102D59] border border-white/15 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#F4C430] text-[#0B1D38] mb-4">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-base text-[#F4C430] mb-1">WHATSAPP</h3>
                <p className="font-display font-bold text-xl text-white tabular-nums mb-5">
                  {ACADEMY_PHONE_DISPLAY}
                </p>
              </div>
              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#F4C430] hover:bg-[#e5b520] text-[#0B1D38] font-display font-bold text-xs transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>CHAT ON WHATSAPP</span>
              </a>
            </div>

            {/* Surulere Campus + Map Placeholder */}
            <div className="p-6 rounded-xl bg-[#102D59] border border-white/15 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#78B9FF] text-[#0B1D38] mb-4">
                  <MapPin className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-base text-[#F4C430] mb-1">
                  SURULERE CAMPUS
                </h3>
                <p className="text-sm text-white/90 mb-4">{ACADEMY_LOCATIONS.surulere.address}</p>
              </div>
              <div className="rounded-lg bg-[#0B1D38] border border-white/15 p-3.5 text-xs text-white/80">
                <span className="font-semibold text-[#78B9FF] block mb-1">
                  Campus Map Placeholder
                </span>
                <span className="block mb-2">Surulere, Lagos, Nigeria</span>
                <a
                  href={buildWhatsAppUrl(
                    'Hello MEZIRA TECH ACADEMY, please share directions to the Surulere Campus (No. 39 Surulere, Lagos).'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F4C430] hover:underline font-semibold inline-flex items-center gap-1"
                >
                  <span>Request Directions on WhatsApp</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Ibeju Lekki Campus + Map Placeholder */}
            <div className="p-6 rounded-xl bg-[#102D59] border border-white/15 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#78B9FF] text-[#0B1D38] mb-4">
                  <MapPin className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-base text-[#F4C430] mb-1">
                  IBEJU LEKKI CAMPUS
                </h3>
                <p className="text-sm text-white/90 mb-4">
                  {ACADEMY_LOCATIONS.ibejuLekki.address}
                </p>
              </div>
              <div className="rounded-lg bg-[#0B1D38] border border-white/15 p-3.5 text-xs text-white/80">
                <span className="font-semibold text-[#78B9FF] block mb-1">
                  Campus Map Placeholder
                </span>
                <span className="block mb-2">Ibeju Lekki, Lagos, Nigeria</span>
                <a
                  href={buildWhatsAppUrl(
                    'Hello MEZIRA TECH ACADEMY, please share directions to the Ibeju Lekki Campus (No. 20A Ibeju Lekki, Lagos).'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F4C430] hover:underline font-semibold inline-flex items-center gap-1"
                >
                  <span>Request Directions on WhatsApp</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 & 4: CONTACT FORM + WORKING HOURS */}
      <section className="bg-white text-[#0B1D38] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Contact Form */}
            <div className="lg:col-span-7 p-6 sm:p-8 rounded-xl bg-slate-50 border border-slate-200">
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#102D59] mb-2">
                SEND US A MESSAGE
              </h2>
              <p className="text-sm text-slate-600 mb-6">
                Complete the form below and let us know how we can assist you.
              </p>

              {preparedWhatsappUrl && (
                <div
                  role="status"
                  className="mb-6 p-5 rounded-xl bg-[#0B1D38] text-white border border-[#F4C430]"
                >
                  <div className="flex items-start gap-3 mb-3">
                    <CheckCircle2 className="w-5 h-5 text-[#F4C430] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-display font-bold text-base text-[#F4C430]">
                        Click Send Inside WhatsApp to Deliver Your Message
                      </h3>
                      <p className="text-xs text-white/85 mt-1">
                        Your enquiry is ready in WhatsApp. Please send the prepared message in the
                        WhatsApp window to reach our team.
                      </p>
                    </div>
                  </div>
                  <pre className="text-xs bg-[#102D59] p-3 rounded-lg text-white/85 whitespace-pre-wrap font-mono mb-3">
                    {preparedText}
                  </pre>
                  <a
                    href={preparedWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#F4C430] text-[#0B1D38] font-display font-bold text-xs"
                  >
                    <span>OPEN WHATSAPP TO SEND MESSAGE</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="cFullName"
                    className="block text-xs font-bold text-[#102D59] uppercase tracking-wider mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="cFullName"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-[#0B1D38] focus:outline-none focus:ring-2 focus:ring-[#102D59]"
                    placeholder="Enter your full name"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="cEmail"
                      className="block text-xs font-bold text-[#102D59] uppercase tracking-wider mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="cEmail"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-[#0B1D38] focus:outline-none focus:ring-2 focus:ring-[#102D59]"
                      placeholder="you@example.com"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="cPhone"
                      className="block text-xs font-bold text-[#102D59] uppercase tracking-wider mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="cPhone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-[#0B1D38] focus:outline-none focus:ring-2 focus:ring-[#102D59]"
                      placeholder="e.g. 08012345678"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="cSubject"
                      className="block text-xs font-bold text-[#102D59] uppercase tracking-wider mb-1.5"
                    >
                      Subject *
                    </label>
                    <input
                      id="cSubject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-[#0B1D38] focus:outline-none focus:ring-2 focus:ring-[#102D59]"
                      placeholder="How can we help?"
                    />
                    {errors.subject && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.subject}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="cInterest"
                      className="block text-xs font-bold text-[#102D59] uppercase tracking-wider mb-1.5"
                    >
                      What Are You Interested In? *
                    </label>
                    <select
                      id="cInterest"
                      value={form.interest}
                      onChange={(e) => setForm({ ...form, interest: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-[#0B1D38] focus:outline-none focus:ring-2 focus:ring-[#102D59]"
                    >
                      <option value="Course Enquiry">Course Enquiry</option>
                      <option value="Training Program">Training Program</option>
                      <option value="Admission Information">Admission Information</option>
                      <option value="Internship Opportunities">Internship Opportunities</option>
                      <option value="General Enquiry">General Enquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cMessage"
                    className="block text-xs font-bold text-[#102D59] uppercase tracking-wider mb-1.5"
                  >
                    Your Message *
                  </label>
                  <textarea
                    id="cMessage"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-[#0B1D38] focus:outline-none focus:ring-2 focus:ring-[#102D59]"
                    placeholder="Write your question or enquiry..."
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-lg bg-[#F4C430] hover:bg-[#e5b520] text-[#0B1D38] font-display font-bold text-sm transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>SEND MESSAGE</span>
                </button>
              </form>
            </div>

            {/* Working Hours */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-7 rounded-xl bg-[#102D59] text-white">
                <div className="inline-flex items-center gap-2.5 text-[#F4C430] font-display font-bold text-xl mb-5">
                  <Clock className="w-6 h-6" />
                  <h2>OUR WORKING HOURS</h2>
                </div>

                <div className="space-y-3 text-sm pb-5 border-b border-white/15">
                  <div className="flex items-center justify-between">
                    <span className="text-white/75">Monday – Friday</span>
                    <span className="font-semibold text-white tabular-nums">9:00 AM – 2:00 PM</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/75">Saturday</span>
                    <span className="font-semibold text-white tabular-nums">
                      10:00 AM – 5:00 PM
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/75">Sunday</span>
                    <span className="font-semibold text-[#FF8A24]">Closed</span>
                  </div>
                </div>

                <p className="text-xs text-[#78B9FF] leading-relaxed pt-4">
                  Note: These are the general academy working hours. Course advisor availability is{' '}
                  <strong>Monday to Friday, 9:00 AM – 4:30 PM</strong>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: FINAL CONTACT CALL TO ACTION */}
      <section className="bg-[#102D59] text-white py-16 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#F4C430] mb-4">
            READY TO TAKE THE NEXT STEP?
          </h2>
          <p className="text-base text-white/85 leading-relaxed mb-8 max-w-2xl mx-auto">
            Your future in technology begins with a decision to learn and grow. Connect with MEZIRA
            TECH ACADEMY today and let us help you explore the opportunities waiting for you.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'services' })}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#F4C430] hover:bg-[#e5b520] text-[#0B1D38] font-display font-bold text-sm transition-colors cursor-pointer"
            >
              <span>EXPLORE OUR COURSES</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={advisorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg border-2 border-[#F4C430] text-[#F4C430] hover:bg-[#F4C430] hover:text-[#0B1D38] font-display font-bold text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>CHAT WITH AN ADVISOR</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
