import { ArrowRight, Compass, Globe, Laptop, MessageCircle, ShieldCheck, Target } from 'lucide-react';
import { ACADEMY_LOCATIONS, buildWhatsAppUrl } from '../data/academyData';
import { SafeImage } from '../components/SafeImage';
import { PageRoute } from '../types';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const advisorUrl = buildWhatsAppUrl(
    'Hello MEZIRA TECH ACADEMY, I would like to speak with an advisor about your programmes.'
  );

  return (
    <div>
      {/* SECTION 1: ABOUT MEZIRA TECH ACADEMY */}
      <section className="relative bg-[#102D59] text-white py-14 lg:py-20 border-b border-white/10 overflow-hidden">
        {/* Background Photo Layer */}
        <div className="absolute inset-0 z-0">
          <SafeImage
            src="/assets/aistudio/home_page_2_f710ec93.webp"
            alt="Instructor and students smiling together around a laptop at MEZIRA TECH ACADEMY"
            fallbackTitle="MEZIRA TECH ACADEMY Learning Environment"
            className="w-full h-full object-cover object-[center_25%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0B1D38]/95 via-[#102D59]/85 to-[#102D59]/60"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] text-[#F4C430] leading-tight mb-3">
              ABOUT MEZIRA TECH ACADEMY
            </h1>
            <h2 className="font-display font-semibold text-lg sm:text-xl text-[#78B9FF] mb-6 leading-snug">
              Bridging the Gap Between Learning and Opportunity.
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-white/95 leading-relaxed">
              <p>
                MEZIRA TECH ACADEMY is a technology training institution established on October 12,
                2023, with a commitment to equipping individuals with relevant digital skills and
                preparing them for opportunities in the technology industry.
              </p>
              <p>
                Since its establishment, the academy has experienced massive growth, creating
                opportunities for individuals to acquire practical knowledge, develop professional
                skills and explore careers in various technology fields.
              </p>
              <p>
                MEZIRA TECH ACADEMY provides accessible learning opportunities through campus-based
                and online training programmes.
              </p>
              <p>
                Our programmes cover different areas of technology, including Artificial
                Intelligence, Data Analysis, Software Development, Cybersecurity, Product Design,
                Digital Marketing and other emerging technology disciplines.
              </p>
              <p>
                Beyond classroom learning, we focus on practical experience, career preparation,
                mentorship and internship placement support.
              </p>
              <p>
                We believe that technology education should go beyond learning theory. Students
                should acquire practical skills, develop meaningful projects and receive the
                guidance needed to transition into the professional world.
              </p>
              <p>
                At MEZIRA TECH ACADEMY, our goal is to make technology education accessible,
                practical and career-focused.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ACADEMY INFORMATION CARDS */}
      <section className="bg-[#0B1D38] text-white py-14 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            <div className="p-6 rounded-xl bg-[#102D59]/60 border border-white/15">
              <span className="text-xs font-semibold text-[#78B9FF] block mb-2">Established</span>
              <span className="font-display font-bold text-xl text-[#F4C430] block">
                October 12, 2023
              </span>
            </div>

            <div className="p-6 rounded-xl bg-[#102D59]/60 border border-white/15">
              <span className="text-xs font-semibold text-[#78B9FF] block mb-2">Location</span>
              <div className="font-display font-semibold text-sm text-white leading-snug space-y-1">
                <span className="block">{ACADEMY_LOCATIONS.surulere.shortAddress}</span>
                <span className="block">{ACADEMY_LOCATIONS.ibejuLekki.shortAddress}</span>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-[#102D59]/60 border border-white/15">
              <span className="text-xs font-semibold text-[#78B9FF] block mb-2">
                Students Trained
              </span>
              <span className="font-display font-extrabold text-3xl text-[#F4C430] tabular-nums block">
                350+
              </span>
            </div>

            <div className="p-6 rounded-xl bg-[#102D59]/60 border border-white/15">
              <span className="text-xs font-semibold text-[#78B9FF] block mb-2">
                Graduates Placed on Internships
              </span>
              <span className="font-display font-extrabold text-3xl text-[#F4C430] tabular-nums block">
                250+
              </span>
            </div>

            <div className="p-6 rounded-xl bg-[#102D59]/60 border border-white/15">
              <span className="text-xs font-semibold text-[#78B9FF] block mb-2">
                Hiring Partners
              </span>
              <span className="font-display font-extrabold text-3xl text-[#F4C430] tabular-nums block">
                5
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* OUR MISSION & OUR VISION */}
      <section className="bg-white text-[#0B1D38] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="p-8 rounded-xl bg-[#102D59] text-white">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-[#F4C430] text-[#0B1D38] mb-5">
                <Target className="w-6 h-6" />
              </div>
              <h2 className="font-display font-bold text-2xl text-[#F4C430] mb-4">OUR MISSION</h2>
              <p className="text-base text-white/90 leading-relaxed">
                To provide practical, accessible and industry-relevant technology education that
                equips individuals with the skills, experience and confidence needed to pursue
                meaningful careers in the digital economy.
              </p>
            </div>

            <div className="p-8 rounded-xl bg-[#102D59] text-white">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-[#F4C430] text-[#0B1D38] mb-5">
                <Compass className="w-6 h-6" />
              </div>
              <h2 className="font-display font-bold text-2xl text-[#F4C430] mb-4">OUR VISION</h2>
              <p className="text-base text-white/90 leading-relaxed">
                To become a recognised technology training institution that develops skilled
                professionals, encourages innovation and creates pathways to employment
                opportunities within the technology industry.
              </p>
            </div>
          </div>

          {/* OUR APPROACH */}
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#102D59] mb-3">
              OUR APPROACH
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-xl bg-slate-50 border border-slate-200">
              <Laptop className="w-7 h-7 text-[#102D59] mb-4" />
              <h3 className="font-display font-bold text-lg text-[#102D59] mb-2">
                Practical Learning
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We emphasise hands-on training and practical exercises that help students understand
                how technology is applied in real-world situations.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-slate-50 border border-slate-200">
              <Globe className="w-7 h-7 text-[#102D59] mb-4" />
              <h3 className="font-display font-bold text-lg text-[#102D59] mb-2">
                Accessible Education
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We provide campus-based and online learning options to accommodate different
                learning preferences.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-slate-50 border border-slate-200">
              <Compass className="w-7 h-7 text-[#102D59] mb-4" />
              <h3 className="font-display font-bold text-lg text-[#102D59] mb-2">
                Career Development
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We support students with career preparation, mentorship, portfolio development and
                professional guidance.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-slate-50 border border-slate-200">
              <ShieldCheck className="w-7 h-7 text-[#102D59] mb-4" />
              <h3 className="font-display font-bold text-lg text-[#102D59] mb-2">
                Industry Preparation
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Our training approach focuses on developing relevant skills and preparing students for
                opportunities in the technology industry.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="bg-[#102D59] text-white py-16 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#F4C430] mb-4">
            YOUR TECHNOLOGY JOURNEY STARTS HERE.
          </h2>
          <p className="text-base text-white/85 leading-relaxed mb-8 max-w-2xl mx-auto">
            Whether you are beginning your career, changing professions or developing new digital
            skills, MEZIRA TECH ACADEMY provides a learning environment designed to help you move
            forward.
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
              <span>SPEAK WITH AN ADVISOR</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
