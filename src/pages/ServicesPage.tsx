import {
  Award,
  Briefcase,
  Building2,
  ClipboardCheck,
  Compass,
  FileText,
  FolderKanban,
  GraduationCap,
  MessageCircle,
  Mic,
  ShieldCheck,
  UserCheck,
  Users,
} from 'lucide-react';
import {
  COURSES,
  EVERYONE_BENEFITS,
  HOW_IT_WORKS_STEPS,
  SERVICE_FAQS,
  STUDENT_SERVICES,
  buildWhatsAppUrl,
} from '../data/academyData';
import { CourseCard } from '../components/CourseCard';
import { FAQAccordion } from '../components/FAQAccordion';
import { PageRoute, StudentServiceItem } from '../types';

interface ServicesPageProps {
  onNavigate: (route: PageRoute) => void;
}

function renderServiceIcon(iconKey: StudentServiceItem['iconKey']) {
  const iconClass = 'w-6 h-6 text-[#0B1D38]';
  switch (iconKey) {
    case 'portfolio':
      return <FileText className={iconClass} />;
    case 'aptitude':
      return <ClipboardCheck className={iconClass} />;
    case 'internship':
      return <Briefcase className={iconClass} />;
    case 'partner-jobs':
      return <Building2 className={iconClass} />;
    case 'guaranteed-internship':
      return <GraduationCap className={iconClass} />;
    case 'mentorship':
      return <Users className={iconClass} />;
    case 'interview':
      return <Mic className={iconClass} />;
    case 'job-guarantee':
      return <ShieldCheck className={iconClass} />;
  }
}

function renderEveryoneIcon(iconName: string) {
  const cls = 'w-6 h-6 text-[#102D59]';
  switch (iconName) {
    case 'award':
      return <Award className={cls} />;
    case 'folder':
      return <FolderKanban className={cls} />;
    case 'compass':
      return <Compass className={cls} />;
    case 'userCheck':
      return <UserCheck className={cls} />;
    case 'mic':
      return <Mic className={cls} />;
    case 'users':
      return <Users className={cls} />;
    default:
      return <Briefcase className={cls} />;
  }
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const advisorUrl = buildWhatsAppUrl(
    'Hello MEZIRA TECH ACADEMY, I would like to speak with a course advisor about your courses and upcoming cohorts.'
  );

  return (
    <div>
      {/* SECTION 1: ALL 13 TECHNOLOGY TRAINING PROGRAMMES IN 3-COLUMN GRID */}
      <section className="bg-[#102D59] text-white py-14 lg:py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] text-[#F4C430] leading-tight mb-4">
              EXPLORE OUR TECHNOLOGY TRAINING PROGRAMMES
            </h1>
            <p className="text-base text-white/85 leading-relaxed">
              Discover practical technology courses designed to equip you with relevant skills,
              hands-on experience and the knowledge needed to explore opportunities in today&apos;s
              digital world.
            </p>
          </div>

          {/* 3-Column Grid of All 13 Courses */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
            {COURSES.map((course) => (
              <CourseCard
                key={course.slug}
                course={course}
                variant="catalog"
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: WHAT HAPPENS AFTER YOU APPLY? */}
      <section className="bg-white text-[#0B1D38] py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#102D59] mb-4">
              WHAT HAPPENS AFTER YOU APPLY?
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Your journey with MEZIRA TECH ACADEMY begins with a simple application process
              designed to make your transition into technology education smooth and straightforward.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            <div className="p-7 rounded-xl bg-slate-50 border border-slate-200">
              <span className="font-mono text-xs font-semibold text-[#FF8A24] block mb-2">
                01
              </span>
              <h3 className="font-display font-bold text-lg text-[#102D59] mb-3">
                1. WE CONTACT YOU USING OUR COURSE ADVISOR
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                After receiving your application, our course advisor will reach out to understand
                your interests, discuss your selected programme and provide guidance on the next
                steps.
              </p>
            </div>

            <div className="p-7 rounded-xl bg-slate-50 border border-slate-200">
              <span className="font-mono text-xs font-semibold text-[#FF8A24] block mb-2">
                02
              </span>
              <h3 className="font-display font-bold text-lg text-[#102D59] mb-3">
                2. CONFIRM YOUR LOCATION
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We work with you to confirm your preferred learning location, whether at our
                Surulere campus, Ibeju Lekki location or through online learning.
              </p>
            </div>

            <div className="p-7 rounded-xl bg-slate-50 border border-slate-200">
              <span className="font-mono text-xs font-semibold text-[#FF8A24] block mb-2">
                03
              </span>
              <h3 className="font-display font-bold text-lg text-[#102D59] mb-3">
                3. GET YOU READY TO START
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Once your programme and learning arrangements are confirmed, we guide you through
                the necessary preparations so you can begin your training confidently.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 & 4: ADDITIONAL STUDENT SERVICES ("WE ALSO PROVIDE YOU WITH" & "CAREER SUPPORT") */}
      <section className="bg-[#0B1D38] text-white py-16 lg:py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="font-mono text-xs font-semibold tracking-wider text-[#78B9FF] uppercase mb-2">
              WE ALSO PROVIDE YOU WITH &amp; CAREER SUPPORT
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#F4C430] mb-4">
              MORE THAN JUST TECHNOLOGY TRAINING
            </h2>
            <p className="text-base text-white/85 leading-relaxed mb-3">
              At MEZIRA TECH ACADEMY, we understand that acquiring technical knowledge is only one
              part of building a successful career. That is why we provide additional career
              development services to help prepare our students for professional opportunities.
            </p>
            <p className="text-sm font-medium text-[#78B9FF]">
              The Steps That Help Launch Your Technology Career — from mentorship and CV/LinkedIn
              makeover to internship placement and partner company introductions.
            </p>
          </div>

          {/* 4-column Desktop, 2-column Tablet, 1-column Mobile */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {STUDENT_SERVICES.map((service) => (
              <div
                key={service.id}
                className="flex flex-col h-full p-6 rounded-xl bg-[#102D59] border border-white/15 hover:border-[#F4C430]/60 transition-colors"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-[#F4C430] mb-5 shrink-0">
                  {renderServiceIcon(service.iconKey)}
                </div>
                <span className="text-[11px] font-semibold tracking-wider text-[#78B9FF] mb-2">
                  {service.category}
                </span>
                <h3 className="font-display font-bold text-lg text-white mb-3 leading-snug">
                  {service.title}
                </h3>
                <p className="text-sm text-white/85 leading-relaxed flex-1">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: EVERYONE — WHAT EVERY STUDENT GETS */}
      <section className="bg-white text-[#0B1D38] py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="font-mono text-xs font-semibold tracking-wider text-[#FF8A24] block mb-2">
              EVERYONE
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#102D59]">
              WHAT EVERY STUDENT GETS
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {EVERYONE_BENEFITS.map((benefit) => (
              <div
                key={benefit.title}
                className="p-6 rounded-xl bg-slate-50 border border-slate-200 flex flex-col"
              >
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#F4C430] mb-4 shrink-0">
                  {renderEveryoneIcon(benefit.icon)}
                </div>
                <h3 className="font-display font-bold text-base text-[#102D59] mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: HOW IT WORKS — HORIZONTAL TIMELINE ON DESKTOP, VERTICAL ON MOBILE */}
      <section className="bg-[#102D59] text-white py-16 lg:py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="font-mono text-xs font-semibold tracking-wider text-[#78B9FF] block mb-2">
              HOW IT WORKS
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#F4C430]">
              HOW YOU GO FROM COURSE TO CAREER
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative flex flex-col p-6 rounded-xl bg-[#0B1D38] border border-white/15"
              >
                <div className="mb-4">
                  <span className="font-mono text-xs font-bold text-[#78B9FF]">{item.step}</span>
                </div>
                <h3 className="font-display font-bold text-lg text-[#F4C430] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-white/85 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: SERVICE PAGE FREQUENTLY ASKED QUESTIONS */}
      <section className="bg-[#0B1D38] text-white py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F4C430] mb-3">
              FREQUENTLY ASKED QUESTIONS
            </h2>
          </div>

          <FAQAccordion items={SERVICE_FAQS} theme="dark" />

          <div className="mt-10 text-center">
            <a
              href={advisorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-lg bg-[#F4C430] hover:bg-[#e5b520] text-[#0B1D38] font-display font-bold text-sm transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              <span>CHAT WITH A COURSE ADVISOR ON WHATSAPP</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
