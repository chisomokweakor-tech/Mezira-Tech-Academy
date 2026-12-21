import { useState } from 'react';
import {
  ArrowLeft,
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  GraduationCap,
  MapPin,
  MessageCircle,
  Users,
  Wrench,
} from 'lucide-react';
import { COURSES, buildWhatsAppUrl } from '../data/academyData';
import { FAQAccordion } from '../components/FAQAccordion';
import { SafeImage } from '../components/SafeImage';
import { PageRoute } from '../types';

interface CourseDetailPageProps {
  slug: string;
  onNavigate: (route: PageRoute) => void;
}

export function CourseDetailPage({ slug, onNavigate }: CourseDetailPageProps) {
  const course = COURSES.find((c) => c.slug === slug) || COURSES[0];
  const [openModuleIdx, setOpenModuleIdx] = useState<number | null>(0);

  const advisorUrl = buildWhatsAppUrl(
    `Hello MEZIRA TECH ACADEMY, I would like to speak with a course advisor regarding the ${course.title} course (${course.duration}, ${course.tuitionFee}).`
  );

  const nextCohortUrl = buildWhatsAppUrl(
    `Hello MEZIRA TECH ACADEMY, please share the upcoming cohort dates and schedule for ${course.title} (${course.duration}).`
  );

  return (
    <div>
      {/* Hero / Course Overview */}
      <section className="bg-[#102D59] text-white py-12 lg:py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'services' })}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#78B9FF] hover:text-[#F4C430] transition-colors mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All 13 Courses</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {/* Left Info */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#78B9FF] mb-3">
                <span>MEZIRA TECH ACADEMY PROGRAMME</span>
                <span aria-hidden="true">·</span>
                <span>{course.learningLevel}</span>
              </div>

              <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.65rem] text-[#F4C430] leading-tight mb-4">
                {course.title}
              </h1>

              <p className="text-base text-white/90 leading-relaxed mb-7 max-w-2xl">
                {course.description}
              </p>

              {/* Key Specs Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-xl bg-[#0B1D38] border border-white/15 mb-7">
                <div>
                  <span className="text-xs text-white/65 block mb-1">Duration</span>
                  <span className="font-display font-bold text-base text-[#F4C430] tabular-nums">
                    {course.duration}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-white/65 block mb-1">Tuition Fee</span>
                  <span className="font-display font-bold text-base text-[#F4C430] tabular-nums">
                    {course.tuitionFee}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-white/65 block mb-1">Learning Mode</span>
                  <span className="font-display font-semibold text-sm text-white">
                    {course.learningMode}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-white/65 block mb-1">Learning Level</span>
                  <span className="font-display font-semibold text-sm text-[#78B9FF]">
                    {course.learningLevel}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'course-apply', slug: course.slug })}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#F4C430] hover:bg-[#e5b520] text-[#0B1D38] font-display font-bold text-sm transition-colors cursor-pointer"
                >
                  <span>APPLY FOR THIS COURSE</span>
                </button>

                <a
                  href={advisorUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border-2 border-[#F4C430] text-[#F4C430] hover:bg-[#F4C430] hover:text-[#0B1D38] font-display font-bold text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>CHAT WITH AN ADVISOR</span>
                </a>
              </div>
            </div>

            {/* Right Large Course Image */}
            <div className="lg:col-span-5 flex items-center">
              <div className="w-full aspect-[3/2] rounded-xl overflow-hidden border border-white/15 bg-[#0B1D38] shadow-xl">
                <SafeImage
                  src={course.image}
                  alt={`${course.title} at MEZIRA TECH ACADEMY`}
                  fallbackTitle={course.title}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What You Will Learn & Career Opportunities */}
      <section className="bg-white text-[#0B1D38] py-14 lg:py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* What Students Will Learn */}
            <div className="p-7 rounded-xl bg-slate-50 border border-slate-200">
              <div className="inline-flex items-center gap-2 text-[#102D59] font-display font-bold text-lg mb-4">
                <GraduationCap className="w-5 h-5 text-[#FF8A24]" />
                <h2>What You Will Learn</h2>
              </div>
              <ul className="space-y-3 text-sm text-slate-700">
                {course.whatYouWillBeAbleToDo.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#102D59] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Possible Career Opportunities */}
            <div className="p-7 rounded-xl bg-slate-50 border border-slate-200">
              <div className="inline-flex items-center gap-2 text-[#102D59] font-display font-bold text-lg mb-4">
                <Briefcase className="w-5 h-5 text-[#FF8A24]" />
                <h2>Possible Career Opportunities</h2>
              </div>
              <ul className="space-y-3 text-sm text-slate-700">
                {course.careerOpportunities.map((role) => (
                  <li key={role} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#102D59] shrink-0 mt-0.5" />
                    <span>{role}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Who Is This Course For? */}
            <div className="p-7 rounded-xl bg-slate-50 border border-slate-200">
              <div className="inline-flex items-center gap-2 text-[#102D59] font-display font-bold text-lg mb-4">
                <Users className="w-5 h-5 text-[#FF8A24]" />
                <h2>Who Is This Course For?</h2>
              </div>
              <ul className="space-y-3 text-sm text-slate-700">
                {course.targetAudience.map((aud) => (
                  <li key={aud} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#102D59] shrink-0 mt-0.5" />
                    <span>{aud}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Syllabus & Timetable / Next Cohort */}
      <section className="bg-[#0B1D38] text-white py-14 lg:py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Syllabus Accordion */}
            <div className="lg:col-span-7">
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#F4C430] mb-2">
                Detailed Syllabus
              </h2>
              <p className="text-xs text-white/70 mb-6">
                Suggested academy curriculum modules and practical project milestones.
              </p>

              <div className="space-y-3">
                {course.syllabus.map((mod, idx) => {
                  const isOpen = openModuleIdx === idx;
                  return (
                    <div
                      key={mod.title}
                      className="rounded-xl bg-[#102D59] border border-white/15 overflow-hidden"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenModuleIdx(isOpen ? null : idx)}
                        className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                      >
                        <span className="font-display font-bold text-sm sm:text-base text-white">
                          {mod.title}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-[#F4C430] shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-5 pt-2 border-t border-white/10">
                          <ul className="space-y-2 text-sm text-white/85">
                            {mod.topics.map((topic) => (
                              <li key={topic} className="flex items-start gap-2.5">
                                <span className="text-[#F4C430] font-bold">•</span>
                                <span>{topic}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Timetable, Locations & Next Cohort */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-7 rounded-xl bg-[#102D59] border border-white/15">
                <h3 className="font-display font-bold text-xl text-[#F4C430] mb-4">
                  Learning Dates, Timetable &amp; Locations
                </h3>

                <div className="space-y-4 text-sm text-white/90">
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#78B9FF] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-white block">Duration</span>
                      <span className="tabular-nums">{course.duration}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-[#78B9FF] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-white block">Timetable Information</span>
                      <span>{course.timetable}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#78B9FF] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-white block">Learning Locations</span>
                      <ul className="mt-1 space-y-1 text-white/85">
                        {course.locations.map((loc) => (
                          <li key={loc}>• {loc}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Next Cohort Enquiry */}
              <div className="p-7 rounded-xl bg-[#102D59] border border-[#F4C430]/40">
                <h3 className="font-display font-bold text-xl text-[#F4C430] mb-2">
                  Next Cohort Information
                </h3>
                <p className="text-sm text-white/85 leading-relaxed mb-5">
                  Cohort start dates are coordinated directly by our admissions team. Speak with a
                  course advisor to confirm the next available start date for{' '}
                  <strong>{course.title}</strong>.
                </p>

                <div className="flex flex-col gap-3">
                  <a
                    href={nextCohortUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#F4C430] hover:bg-[#e5b520] text-[#0B1D38] font-display font-bold text-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>ASK ABOUT THE NEXT COHORT</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'course-apply', slug: course.slug })}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-white/25 hover:border-[#F4C430] text-white hover:text-[#F4C430] font-display font-semibold text-sm transition-colors cursor-pointer"
                  >
                    <span>APPLY FOR THIS COURSE</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recommended Learning Tools (Scrollable on Mobile) */}
      <section className="bg-white text-[#0B1D38] py-12 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 mb-5">
            <Wrench className="w-5 h-5 text-[#102D59]" />
            <h2 className="font-display font-bold text-xl sm:text-2xl text-[#102D59]">
              Recommended Learning Tools
            </h2>
          </div>

          <div className="flex items-center gap-3 overflow-x-auto pb-2">
            {course.suggestedTools.map((tool) => (
              <div
                key={tool}
                className="shrink-0 px-5 py-3 rounded-lg bg-slate-50 border border-slate-200 font-display font-semibold text-sm text-[#102D59]"
              >
                {tool}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Course FAQs */}
      <section className="bg-[#102D59] text-white py-14 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#F4C430] text-center mb-8">
            Frequently Asked Questions — {course.title}
          </h2>
          <FAQAccordion items={course.faqs} theme="dark" />
        </div>
      </section>
    </div>
  );
}
