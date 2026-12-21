import { FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { COURSES, buildWhatsAppUrl } from '../data/academyData';
import { PageRoute } from '../types';

interface CourseApplicationPageProps {
  preselectedSlug?: string;
  onNavigate: (route: PageRoute) => void;
}

interface FormState {
  firstName: string;
  lastName: string;
  whatsappNumber: string;
  alternativeNumber: string;
  email: string;
  preferredCourse: string;
  suitableSchedule: string;
  preferredLocation: string;
  referralSource: string;
}

export function CourseApplicationPage({
  preselectedSlug,
  onNavigate,
}: CourseApplicationPageProps) {
  const matchedCourse = COURSES.find((c) => c.slug === preselectedSlug) || COURSES[0];

  const [form, setForm] = useState<FormState>({
    firstName: '',
    lastName: '',
    whatsappNumber: '',
    alternativeNumber: '',
    email: '',
    preferredCourse: matchedCourse.title,
    suitableSchedule: 'Weekdays',
    preferredLocation: 'Surulere',
    referralSource: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [preparedWhatsappUrl, setPreparedWhatsappUrl] = useState<string | null>(null);
  const [preparedMessage, setPreparedMessage] = useState<string>('');

  useEffect(() => {
    const updated = COURSES.find((c) => c.slug === preselectedSlug);
    if (updated) {
      setForm((prev) => ({ ...prev, preferredCourse: updated.title }));
    }
  }, [preselectedSlug]);

  const selectedCourseObj =
    COURSES.find((c) => c.title === form.preferredCourse) || COURSES[0];

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.firstName.trim()) nextErrors.firstName = 'First Name is required.';
    if (!form.lastName.trim()) nextErrors.lastName = 'Last Name is required.';
    if (!form.whatsappNumber.trim() || form.whatsappNumber.replace(/\D/g, '').length < 10) {
      nextErrors.whatsappNumber = 'Please enter a valid WhatsApp phone number.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.preferredCourse) nextErrors.preferredCourse = 'Please select a course.';
    if (!form.suitableSchedule) nextErrors.suitableSchedule = 'Please select a preferred schedule.';
    if (!form.preferredLocation) {
      nextErrors.preferredLocation = 'Please select a preferred learning location.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const message = [
      'COURSE APPLICATION — MEZIRA TECH ACADEMY',
      '----------------------------------------',
      `First Name: ${form.firstName.trim()}`,
      `Last Name: ${form.lastName.trim()}`,
      `WhatsApp Number: ${form.whatsappNumber.trim()}`,
      `Alternative Phone Number: ${form.alternativeNumber.trim() || 'Not provided'}`,
      `Email Address: ${form.email.trim()}`,
      `Preferred Course: ${form.preferredCourse} (${selectedCourseObj.duration}, ${selectedCourseObj.tuitionFee})`,
      `When Does It Suit You?: ${form.suitableSchedule}`,
      `Preferred Learning Location: ${form.preferredLocation}`,
      `How Did You Hear About Us?: ${form.referralSource.trim() || 'Not specified'}`,
    ].join('\n');

    const url = buildWhatsAppUrl(message);
    setPreparedMessage(message);
    setPreparedWhatsappUrl(url);

    // Open WhatsApp with the prepared message
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="bg-[#102D59] text-white py-12 lg:py-16 min-h-[80vh]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'services' })}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#78B9FF] hover:text-[#F4C430] transition-colors mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Courses</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Application Form */}
          <div className="lg:col-span-8 bg-white text-[#0B1D38] rounded-xl p-6 sm:p-8 shadow-xl">
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#102D59] mb-2">
              APPLY FOR A COURSE
            </h1>
            <p className="text-sm text-slate-600 mb-7">
              Complete the application form below. Once submitted, your application details will be
              prepared in WhatsApp for you to send directly to our course advisor.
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
                      One Final Step: Send Your Prepared WhatsApp Message
                    </h2>
                    <p className="text-sm text-white/90 mt-1 leading-relaxed">
                      Your application information has been prepared for WhatsApp, but it is{' '}
                      <strong>not yet delivered</strong> until you click <strong>Send</strong>{' '}
                      inside the WhatsApp chat window.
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
                    htmlFor="firstName"
                    className="block text-xs font-bold text-[#102D59] uppercase tracking-wider mb-1.5"
                  >
                    First Name *
                  </label>
                  <input
                    id="firstName"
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
                    htmlFor="lastName"
                    className="block text-xs font-bold text-[#102D59] uppercase tracking-wider mb-1.5"
                  >
                    Last Name *
                  </label>
                  <input
                    id="lastName"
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="whatsappNumber"
                    className="block text-xs font-bold text-[#102D59] uppercase tracking-wider mb-1.5"
                  >
                    WhatsApp Number *
                  </label>
                  <input
                    id="whatsappNumber"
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
                    htmlFor="alternativeNumber"
                    className="block text-xs font-bold text-[#102D59] uppercase tracking-wider mb-1.5"
                  >
                    Alternative Phone Number
                  </label>
                  <input
                    id="alternativeNumber"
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
                  htmlFor="email"
                  className="block text-xs font-bold text-[#102D59] uppercase tracking-wider mb-1.5"
                >
                  Email Address *
                </label>
                <input
                  id="email"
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

              <div>
                <label
                  htmlFor="preferredCourse"
                  className="block text-xs font-bold text-[#102D59] uppercase tracking-wider mb-1.5"
                >
                  Preferred Course *
                </label>
                <select
                  id="preferredCourse"
                  value={form.preferredCourse}
                  onChange={(e) => setForm({ ...form, preferredCourse: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0B1D38] bg-white focus:outline-none focus:ring-2 focus:ring-[#102D59]"
                >
                  {COURSES.map((c) => (
                    <option key={c.slug} value={c.title}>
                      {c.title} ({c.duration} — {c.tuitionFee})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="suitableSchedule"
                    className="block text-xs font-bold text-[#102D59] uppercase tracking-wider mb-1.5"
                  >
                    When Does It Suit You? *
                  </label>
                  <select
                    id="suitableSchedule"
                    value={form.suitableSchedule}
                    onChange={(e) => setForm({ ...form, suitableSchedule: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0B1D38] bg-white focus:outline-none focus:ring-2 focus:ring-[#102D59]"
                  >
                    <option value="Weekdays">Weekdays</option>
                    <option value="Saturdays">Saturdays</option>
                    <option value="Online">Online</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="preferredLocation"
                    className="block text-xs font-bold text-[#102D59] uppercase tracking-wider mb-1.5"
                  >
                    Preferred Learning Location *
                  </label>
                  <select
                    id="preferredLocation"
                    value={form.preferredLocation}
                    onChange={(e) => setForm({ ...form, preferredLocation: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0B1D38] bg-white focus:outline-none focus:ring-2 focus:ring-[#102D59]"
                  >
                    <option value="Surulere">Surulere</option>
                    <option value="Ibeju Lekki">Ibeju Lekki</option>
                    <option value="Online">Online</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="referralSource"
                  className="block text-xs font-bold text-[#102D59] uppercase tracking-wider mb-1.5"
                >
                  How Did You Hear About Us? (Optional)
                </label>
                <input
                  id="referralSource"
                  type="text"
                  value={form.referralSource}
                  onChange={(e) => setForm({ ...form, referralSource: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0B1D38] focus:outline-none focus:ring-2 focus:ring-[#102D59]"
                  placeholder="e.g. Social Media, Friend, Search"
                />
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

          {/* Selected Course Summary Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-xl bg-[#0B1D38] border border-white/15">
              <span className="text-xs font-semibold text-[#78B9FF] uppercase tracking-wider block mb-2">
                Selected Programme Summary
              </span>
              <h2 className="font-display font-bold text-xl text-[#F4C430] mb-4">
                {selectedCourseObj.title}
              </h2>

              <div className="space-y-3 text-sm text-white/90 pb-5 border-b border-white/10">
                <div className="flex items-center justify-between">
                  <span className="text-white/70">Duration</span>
                  <span className="font-bold text-white tabular-nums">
                    {selectedCourseObj.duration}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/70">Tuition Fee</span>
                  <span className="font-bold text-[#F4C430] tabular-nums">
                    {selectedCourseObj.tuitionFee}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/70">Learning Mode</span>
                  <span className="font-medium text-white">{selectedCourseObj.learningMode}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/70">Level</span>
                  <span className="font-medium text-[#78B9FF]">
                    {selectedCourseObj.learningLevel}
                  </span>
                </div>
              </div>

              <div className="pt-5 space-y-3 text-xs text-white/80">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#FF8A24] shrink-0 mt-0.5" />
                  <span>
                    Campus locations at No. 39 Surulere, Lagos &amp; No. 20A Ibeju Lekki, Lagos,
                    plus Live Online.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#FF8A24] shrink-0 mt-0.5" />
                  <span>Course Advisor Availability: Monday – Friday, 9:00 AM – 4:30 PM.</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
