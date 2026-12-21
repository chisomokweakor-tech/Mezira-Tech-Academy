import {
  ArrowRight,
  Clock,
  MessageCircle,
} from 'lucide-react';
import {
  ACADEMY_STATS,
  COURSES,
  FEATURED_COURSE_SLUGS,
  GRADUATE_EMPLOYERS,
  HOME_FAQS,
  buildWhatsAppUrl,
} from '../data/academyData';
import { CourseCard } from '../components/CourseCard';
import { FAQAccordion } from '../components/FAQAccordion';
import { SafeImage } from '../components/SafeImage';
import { PageRoute } from '../types';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredCourses = FEATURED_COURSE_SLUGS.map((slug) =>
    COURSES.find((c) => c.slug === slug)
  ).filter((c): c is NonNullable<typeof c> => Boolean(c));

  const chatWithAdvisorUrl = buildWhatsAppUrl(
    'Hello MEZIRA TECH ACADEMY, I would like to chat with an advisor about enrolling in a course.'
  );
  const faqWhatsappUrl = buildWhatsAppUrl(
    'Hello MEZIRA TECH ACADEMY, I have a question about your technology programmes.'
  );

  return (
    <div>
      {/* SECTION 1: HERO SECTION */}
      <section className="bg-[#102D59] text-white py-14 lg:py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-display font-bold text-xs tracking-[0.14em] uppercase text-[#F4C430] mb-4">
            TECH TRAINING IN LAGOS AND LIVE ONLINE
          </p>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Column: Headline through Highlight Boxes */}
            <div className="md:col-span-7 flex flex-col justify-between">
              <div>
                <h1 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-[2.45rem] leading-[1.15] tracking-tight mb-3.5">
                  <span className="text-white block">
                    Discover the Right Technology Course for Your Career Goals.
                  </span>
                </h1>

                <p className="font-display font-semibold text-sm sm:text-base text-[#F4C430] leading-snug mb-6">
                  Gain practical knowledge, develop in-demand digital skills and take your first
                  step towards a rewarding career in technology.
                </p>
              </div>

              {/* 4 Separate Deep Navy Blue Boxes for Highlight Items */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[13px] font-medium text-white/95">
                <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-[#0B1D38] border border-white/15 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-[#78B9FF] shrink-0" aria-hidden="true" />
                  <span>No previous experience needed</span>
                </div>
                <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-[#0B1D38] border border-white/15 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-[#78B9FF] shrink-0" aria-hidden="true" />
                  <span>Surulere, Ibeju Lekki or Live Online</span>
                </div>
                <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-[#0B1D38] border border-white/15 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-[#78B9FF] shrink-0" aria-hidden="true" />
                  <span>Weekdays and Saturdays</span>
                </div>
                <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-[#0B1D38] border border-white/15 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-[#78B9FF] shrink-0" aria-hidden="true" />
                  <span>Internship &amp; placement support</span>
                </div>
              </div>
            </div>

            {/* Right Column: Clear 4:3 Classroom Photo in Tilted Golden Frame Aligned to Copy Height */}
            <div className="md:col-span-5 flex items-stretch">
              <div className="relative w-full aspect-[4/3] md:aspect-auto md:h-full">
                {/* Offset Tilted Golden Yellow Frame Behind Image */}
                <div
                  aria-hidden="true"
                  className="absolute -top-3 -right-3.5 bottom-3 left-3.5 rotate-[3deg] rounded-[22px] bg-[#F4B41A]"
                />
                {/* Crisp Foreground Photo Card Starting at Headline & Stopping Beside Internship Box */}
                <div className="relative z-10 w-full h-full md:absolute md:inset-0 rounded-[18px] overflow-hidden bg-[#0B1D38] shadow-2xl">
                  <SafeImage
                    src="/assets/aistudio/trial_1_ffe518c8.jpg"
                    alt="Students learning coding on laptops in a MEZIRA TECH ACADEMY classroom"
                    fallbackTitle="MEZIRA TECH ACADEMY Classroom"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons & Advisor Availability Below */}
          <div className="mt-6 pt-5 border-t border-white/15 flex flex-col gap-5 max-w-3xl">
            <div className="flex flex-row flex-wrap items-center gap-3.5">
              <a
                href={chatWithAdvisorUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#F4C430] hover:bg-[#e5b520] text-[#0B1D38] font-display font-bold text-sm transition-colors whitespace-nowrap shrink-0 shadow-lg"
              >
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#25D366] text-white shrink-0">
                  <MessageCircle className="w-3.5 h-3.5" />
                </span>
                <span>CHAT WITH AN ADVISOR</span>
              </a>

              <button
                type="button"
                onClick={() => onNavigate({ page: 'services' })}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-white/30 bg-[#0B1D38]/50 hover:bg-[#0B1D38] text-white font-display font-bold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>VIEW COURSES</span>
              </button>
            </div>

            <div>
              <h2 className="font-display font-bold text-sm text-[#F4C430] mb-1">
                Need help choosing the right course?
              </h2>
              <p className="text-xs sm:text-sm text-white/85 leading-relaxed mb-1.5">
                Our course advisors are available to guide you through our programmes and help you
                identify the best learning path.
              </p>
              <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#78B9FF]">
                <Clock className="w-4 h-4 shrink-0" />
                <span>Monday – Friday: 9:00 AM – 4:30 PM.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: ABOUT US (WHITE BACKGROUND WITH DEEP NAVY BLUE TEXT) */}
      <section className="bg-white text-[#0B1D38] py-14 lg:py-16 border-b border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-[#0B1D38] mb-5">
            ABOUT US
          </h2>
          <p className="text-base sm:text-lg text-[#0B1D38] leading-relaxed mb-7">
            At Mezira Tech Academy, we empower individuals with the technology skills needed to
            thrive in today&apos;s digital world. We offer practical, career-focused training that
            helps beginners and aspiring professionals build confidence and expertise. Through
            hands-on learning, portfolio development and professional guidance, we turn knowledge
            into practical experience. Our mission is to prepare skilled, confident and career-ready
            professionals for the future of technology.
          </p>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'about' })}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#F4C430] hover:bg-[#e5b520] text-[#0B1D38] font-display font-bold text-sm transition-colors shadow-sm cursor-pointer"
          >
            <span>KNOW MORE ABOUT US</span>
            <ArrowRight className="w-4 h-4 text-[#0B1D38]" />
          </button>
        </div>
      </section>

      {/* SECTION 3: OUR GRADUATES WORK AT & MAKING IMPACT (WHITE BACKGROUND) */}
      <section className="bg-white text-[#102D59] py-14 lg:py-16 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Half: Clean Centered Monochrome Partner Strip */}
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-display font-bold text-xs sm:text-sm tracking-[0.2em] uppercase text-slate-500 mb-2">
              OUR GRADUATES WORK AT
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              Our graduates are developing their careers and gaining opportunities across different
              organisations in the technology industry.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 lg:gap-8 items-center justify-items-center pb-12 mb-12 border-b border-slate-100">
            {GRADUATE_EMPLOYERS.map((org) => (
              <div
                key={org.name}
                className="flex flex-col items-center justify-center text-center px-3 py-2 text-slate-500 hover:text-[#102D59] transition-colors"
              >
                {org.name === 'Cisco' ? (
                  <div className="flex flex-col items-center gap-1.5">
                    {/* Authentic Cisco bridge bars emblem */}
                    <svg
                      width="52"
                      height="22"
                      viewBox="0 0 56 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <rect x="2" y="10" width="3" height="10" rx="1.5" fill="currentColor" />
                      <rect x="9" y="6" width="3" height="14" rx="1.5" fill="currentColor" />
                      <rect x="16" y="2" width="3" height="20" rx="1.5" fill="currentColor" />
                      <rect x="23" y="6" width="3" height="14" rx="1.5" fill="currentColor" />
                      <rect x="30" y="10" width="3" height="10" rx="1.5" fill="currentColor" />
                      <rect x="37" y="6" width="3" height="14" rx="1.5" fill="currentColor" />
                      <rect x="44" y="2" width="3" height="20" rx="1.5" fill="currentColor" />
                      <rect x="51" y="10" width="3" height="10" rx="1.5" fill="currentColor" />
                    </svg>
                    <span className="font-display font-extrabold text-base tracking-[0.2em] uppercase">
                      CISCO
                    </span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center">
                    <span className="font-display font-bold text-lg sm:text-xl tracking-tight">
                      {org.name}
                    </span>
                    <span className="text-[11px] font-medium text-slate-400 mt-0.5">
                      {org.type}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Bottom Half: MAKING IMPACT Stat Row Matching Reference Screenshot */}
          <div>
            <p className="font-display font-bold text-xs tracking-[0.14em] uppercase text-[#102D59] mb-2">
              MAKING IMPACT
            </p>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Primary Hero Stat: 350+ Students Trained */}
              <div className="md:col-span-5">
                <div className="font-display font-extrabold text-5xl sm:text-6xl leading-none tracking-tight tabular-nums">
                  <span className="text-[#F4B41A]">
                    {ACADEMY_STATS[0].value.replace('+', '')}
                  </span>
                  <span className="text-[#102D59]">+</span>
                </div>
                <p className="font-display font-extrabold text-2xl sm:text-3xl text-[#102D59] tracking-tight uppercase mt-1 leading-tight">
                  {ACADEMY_STATS[0].label}
                </p>
              </div>

              {/* Secondary Impact Metrics with Gold Accent Bar */}
              <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
                {ACADEMY_STATS.slice(1).map((stat) => (
                  <div key={stat.label} className="flex items-start gap-3.5">
                    <span
                      aria-hidden="true"
                      className="w-5 h-1 rounded-full bg-[#F4B41A] mt-3.5 shrink-0"
                    />
                    <div>
                      <span className="font-display font-extrabold text-2xl sm:text-3xl text-[#102D59] tracking-tight tabular-nums block leading-tight">
                        {stat.value}
                      </span>
                      <span className="text-sm sm:text-base text-slate-600 leading-snug block mt-0.5">
                        {stat.label}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: FEATURED COURSES */}
      <section className="bg-[#ECEFF3] text-[#0B1D38] py-16 lg:py-20 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#102D59] mb-4">
              EXPLORE OUR POPULAR COURSES
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Start your technology journey with practical training designed to equip you with
              relevant skills, hands-on experience and the confidence to pursue opportunities in
              today&apos;s digital economy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {featuredCourses.map((course) => (
              <CourseCard
                key={course.slug}
                course={course}
                variant="featured"
                onNavigate={onNavigate}
              />
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'services' })}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-lg bg-[#F4C430] hover:bg-[#e5b520] text-[#0B1D38] font-display font-bold text-sm sm:text-base shadow-md transition-colors cursor-pointer"
            >
              <span>EXPLORE OUR COURSES</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 4: WHAT HAPPENS AFTER YOU APPLY? */}
      <section className="bg-[#102D59] text-white py-16 lg:py-20 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#F4C430] mb-4">
              WHAT HAPPENS AFTER YOU APPLY?
            </h2>
            <p className="text-base text-white/85 leading-relaxed">
              Starting your technology journey with us is simple. Our team will guide you through
              every step, from your first enquiry to the beginning of your training.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            <div className="p-7 rounded-xl bg-[#0B1D38] border border-white/15">
              <span className="font-mono text-xs font-semibold text-[#78B9FF] tracking-wider block mb-3">
                STEP 1
              </span>
              <h3 className="font-display font-bold text-xl text-[#F4C430] mb-3">
                WE CONTACT YOU
              </h3>
              <p className="text-sm text-white/85 leading-relaxed">
                Once you submit your application, our course advisor will contact you to discuss your
                interests, answer your questions and help you understand the programme you have
                selected.
              </p>
            </div>

            <div className="p-7 rounded-xl bg-[#0B1D38] border border-white/15">
              <span className="font-mono text-xs font-semibold text-[#78B9FF] tracking-wider block mb-3">
                STEP 2
              </span>
              <h3 className="font-display font-bold text-xl text-[#F4C430] mb-3">
                CONFIRM YOUR LOCATION
              </h3>
              <p className="text-sm text-white/85 leading-relaxed">
                We will confirm your preferred learning location and discuss the available training
                arrangements, whether you choose our Surulere campus, Ibeju Lekki location or online
                learning.
              </p>
            </div>

            <div className="p-7 rounded-xl bg-[#0B1D38] border border-white/15">
              <span className="font-mono text-xs font-semibold text-[#78B9FF] tracking-wider block mb-3">
                STEP 3
              </span>
              <h3 className="font-display font-bold text-xl text-[#F4C430] mb-3">
                GET READY TO START
              </h3>
              <p className="text-sm text-white/85 leading-relaxed">
                After confirming your programme and learning arrangements, we will guide you through
                the next steps and provide the information you need to prepare for your training.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: FREQUENTLY ASKED QUESTIONS */}
      <section className="bg-[#0B1D38] text-white py-16 lg:py-20 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#F4C430] mb-3">
              FREQUENTLY ASKED QUESTIONS
            </h2>
          </div>

          <FAQAccordion items={HOME_FAQS} theme="dark" />

          <div className="mt-10 text-center">
            <a
              href={faqWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-lg bg-[#F4C430] hover:bg-[#e5b520] text-[#0B1D38] font-display font-bold text-sm transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              <span>ASK US ON WHATSAPP</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
