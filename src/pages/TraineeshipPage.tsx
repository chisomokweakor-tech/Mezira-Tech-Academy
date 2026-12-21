import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Code2,
  Compass,
  FileText,
  GraduationCap,
  Laptop,
  MapPin,
  MessageCircle,
  Mic,
  Network,
  Radar,
  Shield,
  ShieldCheck,
  Terminal,
  TrendingUp,
  Users,
  Video,
} from 'lucide-react';
import { ACADEMY_LOCATIONS, COURSES, buildWhatsAppUrl } from '../data/academyData';
import { SafeImage } from '../components/SafeImage';
import { PageRoute } from '../types';

interface TraineeshipPageProps {
  onNavigate: (route: PageRoute) => void;
}

const TRAINEESHIP_SYLLABUS = [
  {
    title: 'MODULE 1: INTRODUCTION TO CYBERSECURITY',
    items: [
      'Understanding cybersecurity.',
      'Types of cyber threats.',
      'Information security principles.',
      'Introduction to ethical hacking.',
    ],
  },
  {
    title: 'MODULE 2: COMPUTER NETWORKING FUNDAMENTALS',
    items: [
      'Network concepts.',
      'Network protocols.',
      'IP addressing.',
      'Network devices.',
      'Network security fundamentals.',
    ],
  },
  {
    title: 'MODULE 3: LINUX FUNDAMENTALS',
    items: [
      'Introduction to Linux.',
      'Linux commands.',
      'File management.',
      'User permissions.',
      'System administration basics.',
    ],
  },
  {
    title: 'MODULE 4: NETWORK SECURITY',
    items: [
      'Network monitoring.',
      'Network vulnerabilities.',
      'Firewall concepts.',
      'Security protocols.',
      'Network protection.',
    ],
  },
  {
    title: 'MODULE 5: ETHICAL HACKING FUNDAMENTALS',
    items: [
      'Ethical hacking principles.',
      'Authorised security assessments.',
      'Vulnerability identification.',
      'Security testing methodology.',
      'Responsible disclosure.',
    ],
  },
  {
    title: 'MODULE 6: SECURITY TOOLS AND PRACTICAL LABS',
    items: [
      'Introduction to Wireshark.',
      'Introduction to Nmap.',
      'Kali Linux fundamentals.',
      'Virtual laboratory environments.',
      'Practical security exercises.',
    ],
  },
  {
    title: 'MODULE 7: WEB APPLICATION SECURITY',
    items: [
      'Common web vulnerabilities.',
      'Web application security.',
      'Secure authentication.',
      'Basic security testing.',
    ],
  },
  {
    title: 'MODULE 8: SECURITY REPORTING AND CAREER PREPARATION',
    items: [
      'Security documentation.',
      'Vulnerability reporting.',
      'Practical project development.',
      'Portfolio preparation.',
      'Career preparation.',
    ],
  },
];

const SECURITY_TOOLS = [
  { name: 'Kali Linux', icon: Terminal },
  { name: 'Wireshark', icon: Network },
  { name: 'Nmap', icon: Radar },
  { name: 'VirtualBox', icon: Laptop },
  { name: 'Burp Suite Community Edition', icon: Shield },
  { name: 'Metasploit', icon: ShieldCheck },
];

const THINGS_TO_GET_HIRED = [
  {
    num: '1',
    title: 'INDUSTRY-RELEVANT CURRICULUM',
    desc: 'Learn through structured course content designed to develop skills relevant to your chosen technology field.',
    icon: BookOpen,
  },
  {
    num: '2',
    title: 'REAL PROJECT EXPERIENCE',
    desc: 'Build practical experience by working on projects that allow you to apply your knowledge and demonstrate your abilities.',
    icon: Code2,
  },
  {
    num: '3',
    title: 'EXPERT MENTORS',
    desc: 'Receive professional guidance and insights from mentors who can support your technical and career development.',
    icon: Users,
  },
  {
    num: '4',
    title: 'CAREER COACHING',
    desc: 'Get guidance on career planning, professional development and preparing for employment opportunities.',
    icon: Compass,
  },
  {
    num: '5',
    title: 'INDUSTRY CONNECTIONS',
    desc: 'Benefit from exposure to industry networks and introductions to opportunities through our partner connections.',
    icon: Briefcase,
  },
  {
    num: '6',
    title: 'INTERVIEW TRAINING',
    desc: 'Develop your confidence through interview preparation, mock interviews and professional communication practice.',
    icon: Mic,
  },
  {
    num: '7',
    title: 'SIX-MONTH JOB GUARANTEE',
    desc: "Our programme includes a six-month job guarantee arrangement, subject to the academy's official eligibility requirements and programme terms.",
    icon: ShieldCheck,
  },
  {
    num: '8',
    title: 'ONGOING GROWTH',
    desc: 'Continue developing your professional abilities through learning, mentorship and career development opportunities.',
    icon: TrendingUp,
  },
];

const JOIN_STEPS = [
  {
    num: '1',
    title: 'APPLY',
    desc: 'Complete the application form with your personal information and programme details.',
  },
  {
    num: '2',
    title: 'GET ASSESSED',
    desc: "Participate in the academy's assessment process, including the required aptitude test and interview.",
  },
  {
    num: '3',
    title: 'GET ADMITTED',
    desc: 'Once you successfully complete the assessment process, receive guidance on your admission and programme arrangements.',
  },
  {
    num: '4',
    title: 'GET STARTED',
    desc: 'Begin your training, participate in practical lessons and develop the skills required for your chosen technology career.',
  },
  {
    num: '5',
    title: 'GET A JOB',
    desc: 'Progress through practical project development, internship experience and career preparation as you work towards employment opportunities.',
  },
  {
    num: '6',
    title: 'BUILD YOUR FUTURE',
    desc: 'Continue developing your professional skills and growing your career within the technology industry.',
  },
];

export function TraineeshipPage({ onNavigate }: TraineeshipPageProps) {
  const [openModule, setOpenModule] = useState<number | null>(0);
  const featuredCyber = COURSES.find((c) => c.slug === 'cybersecurity-and-ethical-hacking');

  const advisorUrl = buildWhatsAppUrl(
    'Hello MEZIRA TECH ACADEMY, I would like to speak with an advisor about the Training Program.'
  );
  const nextCohortWhatsappUrl = buildWhatsAppUrl(
    'Hello MEZIRA TECH ACADEMY, I want to apply for the next cohort of the Cybersecurity and Ethical Hacking Training Program (20 Weeks).'
  );
  const qualificationDoubtUrl = buildWhatsAppUrl(
    'Hello MEZIRA TECH ACADEMY, I have questions about the entry requirements for the Training Program.'
  );

  return (
    <div>
      {/* SECTION 1: ABOUT THE MEZIRA TECH ACADEMY TRAINEESHIP PROGRAMME */}
      <section className="relative bg-[#102D59] text-white py-16 lg:py-24 border-b border-white/10 overflow-hidden">
        {/* Crisp Full-Bleed Background Image Layer */}
        <div className="absolute inset-0 z-0">
          <SafeImage
            src="/assets/aistudio/tech_6_45137535.jpg"
            alt="Hands typing on a laptop during practical technology training at MEZIRA TECH ACADEMY"
            fallbackTitle="MEZIRA TECH ACADEMY Training Program"
            className="w-full h-full object-cover object-[center_45%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0B1D38]/88 via-[#102D59]/65 to-[#102D59]/25"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] text-[#F4C430] leading-tight mb-3">
              TURN YOUR INTEREST IN TECHNOLOGY INTO A CAREER.
            </h1>
            <p className="font-display font-semibold text-lg sm:text-xl text-[#78B9FF] mb-6">
              Learn. Build. Gain Experience. Get Career-Ready.
            </p>
            <div className="space-y-4 text-base text-white/95 leading-relaxed">
              <p>
                The MEZIRA TECH ACADEMY training program is designed to help individuals
                acquire practical technology skills, develop real-world experience and prepare for
                employment opportunities.
              </p>
              <p>
                We understand that starting a career in technology can feel challenging, especially
                when you do not have previous experience. Our programme provides structured training,
                practical projects, professional mentorship and career development support to help
                you take the next step.
              </p>
              <p>
                Through intensive learning, project development and internship opportunities, we aim
                to prepare our trainees for the demands of the technology industry.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* JOB GUARANTEE, LOCATIONS & ONLINE CLASSES */}
      <section className="bg-[#102D59] text-white py-14 lg:py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Job Guarantee Programme + Our Locations */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
            <div className="lg:col-span-6 p-7 rounded-xl bg-[#0B1D38] border border-[#F4C430]/40">
              <div className="inline-flex items-center gap-2 text-[#F4C430] font-display font-bold text-xl mb-3">
                <ShieldCheck className="w-6 h-6" />
                <h2>JOB GUARANTEE PROGRAMME</h2>
              </div>
              <div className="space-y-3 text-sm text-white/90 leading-relaxed">
                <p>
                  Our training program pathway includes structured career preparation and a six-month job
                  guarantee programme as specified by the academy.
                </p>
                <p>
                  The programme combines technical training, practical projects, professional
                  mentorship and employment preparation to help participants develop the skills and
                  experience required for career opportunities.
                </p>
                <p className="text-xs text-[#78B9FF]">
                  Employment outcomes and eligibility should be governed by the academy&apos;s
                  official programme terms and conditions.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 p-7 rounded-xl bg-[#0B1D38] border border-white/15">
              <h2 className="font-display font-bold text-xl text-[#F4C430] mb-4">
                OUR LOCATIONS
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-[#102D59]/70 border border-white/10">
                  <MapPin className="w-5 h-5 text-[#FF8A24] mb-2" />
                  <h3 className="font-display font-bold text-sm text-white mb-1">
                    SURULERE CAMPUS
                  </h3>
                  <p className="text-xs text-white/80 leading-relaxed">
                    {ACADEMY_LOCATIONS.surulere.address}
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-[#102D59]/70 border border-white/10">
                  <MapPin className="w-5 h-5 text-[#FF8A24] mb-2" />
                  <h3 className="font-display font-bold text-sm text-white mb-1">
                    IBEJU LEKKI CAMPUS
                  </h3>
                  <p className="text-xs text-white/80 leading-relaxed">
                    {ACADEMY_LOCATIONS.ibejuLekki.address}
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-[#102D59]/70 border border-white/10">
                  <Laptop className="w-5 h-5 text-[#78B9FF] mb-2" />
                  <h3 className="font-display font-bold text-sm text-white mb-1">
                    ONLINE LEARNING
                  </h3>
                  <p className="text-xs text-white/80 leading-relaxed">
                    Students can also participate through the academy&apos;s online learning
                    arrangement.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* How Online Classes Work */}
          <div className="p-7 sm:p-8 rounded-xl bg-[#0B1D38] border border-white/15">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6">
                <h2 className="font-display font-bold text-2xl text-[#F4C430] mb-3">
                  HOW ONLINE CLASSES WORK
                </h2>
                <p className="text-sm text-white/85 leading-relaxed mb-4">
                  Our online learning arrangement is designed to make technology education
                  accessible to students who prefer learning remotely.
                </p>
                <ul className="space-y-2 text-sm text-white/90">
                  {[
                    'Recorded class sessions for learning and revision.',
                    'Course notes and learning materials.',
                    'Practical exercises and assignments.',
                    'Recommended software and tools.',
                    'Access to relevant course resources.',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#F4C430] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Three Small Visual Cards */}
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-5 rounded-xl bg-[#102D59] border border-white/15 text-center">
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#F4C430] text-[#0B1D38] mb-3">
                    <Video className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-sm text-white mb-1">
                    Recorded Lessons
                  </h3>
                  <p className="text-xs text-white/75">Class replays for revision anytime</p>
                </div>

                <div className="p-5 rounded-xl bg-[#102D59] border border-white/15 text-center">
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#78B9FF] text-[#0B1D38] mb-3">
                    <FileText className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-sm text-white mb-1">Course Notes</h3>
                  <p className="text-xs text-white/75">Structured guides &amp; reading packs</p>
                </div>

                <div className="p-5 rounded-xl bg-[#102D59] border border-white/15 text-center">
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#FF8A24] text-[#0B1D38] mb-3">
                    <Code2 className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-sm text-white mb-1">
                    Practical Materials
                  </h3>
                  <p className="text-xs text-white/75">Hands-on labs &amp; assignments</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: FEATURED TRAINEESHIP COURSE — CYBERSECURITY AND ETHICAL HACKING */}
      <section className="bg-white text-[#0B1D38] py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="font-mono text-xs font-bold tracking-wider text-[#FF8A24] uppercase block mb-2">
              OUR FEATURED TRAINING PROGRAM COURSE
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#102D59]">
              CYBERSECURITY AND ETHICAL HACKING
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-12">
            <div className="lg:col-span-6">
              <div className="aspect-[16/10] w-full rounded-xl overflow-hidden border border-slate-200 bg-[#0B1D38] shadow-md">
                <SafeImage
                  src={featuredCyber?.image || '/assets/aistudio/tech_10_1b10ae86.jpg'}
                  alt="Cybersecurity analyst working with computer systems at MEZIRA TECH ACADEMY"
                  fallbackTitle="Cybersecurity and Ethical Hacking"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="space-y-4 text-base text-slate-700 leading-relaxed mb-6">
                <p>
                  Develop the knowledge and practical skills required to understand digital
                  security, identify vulnerabilities and protect computer systems and networks.
                </p>
                <p>
                  Our Cybersecurity and Ethical Hacking training program introduces students to
                  essential cybersecurity concepts, network protection, security assessment and
                  ethical security practices.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-[#102D59] text-white space-y-4 mb-6">
                <h3 className="font-display font-bold text-base text-[#F4C430]">
                  PROGRAMME DETAILS
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm pb-4 border-b border-white/10">
                  <div>
                    <span className="text-white/65 block text-xs">Duration</span>
                    <span className="font-bold text-base text-[#F4C430] tabular-nums">
                      20 Weeks
                    </span>
                  </div>
                  <div>
                    <span className="text-white/65 block text-xs">Tuition Fee</span>
                    <span className="font-bold text-base text-[#F4C430] tabular-nums">
                      ₦700,000
                    </span>
                  </div>
                </div>
                <div className="text-xs text-white/85 space-y-1">
                  <span className="font-semibold text-[#78B9FF] block mb-1">
                    Learning Locations:
                  </span>
                  <p>• No. 39 Surulere, Lagos, Nigeria.</p>
                  <p>• No. 20A Ibeju Lekki, Lagos, Nigeria.</p>
                  <p>• Online Learning.</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={advisorUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#102D59] hover:bg-[#0B1D38] text-white font-display font-bold text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#F4C430]" />
                  <span>CHAT WITH AN ADVISOR</span>
                </a>

                <a
                  href={nextCohortWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#F4C430] hover:bg-[#e5b520] text-[#0B1D38] font-display font-bold text-sm transition-colors"
                >
                  <span>APPLY FOR THE NEXT COHORT</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* 8-Module Course Syllabus */}
          <div className="mb-12">
            <h3 className="font-display font-bold text-2xl text-[#102D59] mb-5">COURSE SYLLABUS</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {TRAINEESHIP_SYLLABUS.map((mod, idx) => {
                const isOpen = openModule === idx;
                return (
                  <div
                    key={mod.title}
                    className="rounded-xl border border-slate-200 bg-slate-50 overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenModule(isOpen ? null : idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <span className="font-display font-bold text-sm text-[#102D59]">
                        {mod.title}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#102D59] shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 pt-2 border-t border-slate-200 bg-white">
                        <ul className="space-y-1.5 text-sm text-slate-700">
                          {mod.items.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="text-[#FF8A24] font-bold">•</span>
                              <span>{item}</span>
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

          {/* Recommended Tools (Horizontal Scrollable Container) */}
          <div>
            <h3 className="font-display font-bold text-xl text-[#102D59] mb-4">
              RECOMMENDED TOOLS
            </h3>
            <div className="flex items-center gap-4 overflow-x-auto pb-2">
              {SECURITY_TOOLS.map((tool) => {
                const IconComp = tool.icon;
                return (
                  <div
                    key={tool.name}
                    className="shrink-0 flex items-center gap-3 px-5 py-3.5 rounded-xl bg-[#102D59] text-white border border-[#102D59]"
                  >
                    <IconComp className="w-5 h-5 text-[#F4C430] shrink-0" />
                    <span className="font-display font-semibold text-sm whitespace-nowrap">
                      {tool.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: BEGINNER WELCOME SECTION */}
      <section className="bg-[#0B1D38] text-white py-16 lg:py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-12">
            {/* Top Container */}
            <div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F4C430] mb-3">
                YOUR FUTURE IN TECHNOLOGY STARTS HERE.
              </h2>
              <p className="font-display font-semibold text-lg text-[#78B9FF] mb-6">
                Are you ready to acquire a technology skill and build a career in the digital world?
              </p>
              <div className="space-y-4 text-sm sm:text-base text-white/90 leading-relaxed">
                <p className="font-semibold text-white">Welcome to MEZIRA TECH ACADEMY.</p>
                <p>
                  If you have been interested in technology but are unsure where to begin, our
                  training program provides a structured pathway to help you get started.
                </p>
                <p>
                  You do not need years of professional experience to begin developing your future
                  in technology. What matters is your willingness to learn, your commitment to
                  practising and your readiness to grow.
                </p>
                <p>
                  Our programme combines intensive technical training, practical projects, career
                  development and internship experience to help you build a strong foundation.
                </p>
                <p>
                  Over the course of your journey, you will develop relevant skills, work on real
                  projects, receive professional guidance and prepare for employment opportunities.
                </p>
                <p>
                  With our structured 12-month career development pathway, you can progress from
                  learning the fundamentals to building a professional portfolio and preparing to
                  enter the workforce.
                </p>
                <p>
                  Take the first step today. Your technology career can begin with the right
                  training, guidance and commitment.
                </p>
              </div>
            </div>

            {/* Bottom Container: What You Need to Enroll */}
            <div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F4C430] mb-2">
                WHAT YOU NEED TO ENROLL
              </h2>
              <p className="text-sm text-white/80 mb-6">
                To participate in our training program, applicants are expected to meet the
                following requirements.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div className="p-5 rounded-xl bg-[#102D59] border border-white/15">
                  <GraduationCap className="w-6 h-6 text-[#F4C430] mb-3" />
                  <h3 className="font-display font-bold text-sm text-white mb-2">
                    1. EDUCATIONAL QUALIFICATION
                  </h3>
                  <p className="text-xs text-white/80 mb-2">
                    Applicants should possess any of the following:
                  </p>
                  <ul className="text-xs text-[#78B9FF] space-y-1 font-medium">
                    <li>• SSCE.</li>
                    <li>• NECO.</li>
                    <li>• GCE.</li>
                  </ul>
                </div>

                <div className="p-5 rounded-xl bg-[#102D59] border border-white/15">
                  <Laptop className="w-6 h-6 text-[#F4C430] mb-3" />
                  <h3 className="font-display font-bold text-sm text-white mb-2">
                    2. BASIC COMPUTER SKILLS
                  </h3>
                  <p className="text-xs text-white/80 leading-relaxed">
                    Applicants should have basic computer knowledge and the ability to perform
                    simple computer operations.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-[#102D59] border border-white/15">
                  <Calendar className="w-6 h-6 text-[#F4C430] mb-3" />
                  <h3 className="font-display font-bold text-sm text-white mb-2">
                    3. AVAILABILITY
                  </h3>
                  <p className="text-xs text-white/80 leading-relaxed">
                    Applicants must be available three days every week for six months to participate
                    in the training programme.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-[#102D59] border border-white/15">
                  <ClipboardCheck className="w-6 h-6 text-[#F4C430] mb-3" />
                  <h3 className="font-display font-bold text-sm text-white mb-2">
                    4. WILLINGNESS TO LEARN
                  </h3>
                  <p className="text-xs text-white/80 leading-relaxed">
                    Openness to learning new concepts, tools, and technologies.
                  </p>
                </div>
              </div>

              <div className="flex justify-center">
                <a
                  href={qualificationDoubtUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-lg bg-[#F4C430] hover:bg-[#e5b520] text-[#0B1D38] font-display font-bold text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>DOUBTING YOUR QUALIFICATION? ASK AN ADVISOR.</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: HOW TO COMPLETE YOUR TECH JOURNEY IN 12 MONTHS */}
      <section className="bg-white text-[#0B1D38] py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#102D59] mb-4">
              HOW TO COMPLETE YOUR TECH JOURNEY IN 12 MONTHS
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Our structured development pathway is designed to take you from learning essential
              technology skills to gaining practical experience and preparing for employment
              opportunities.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            <div className="p-8 rounded-xl bg-[#102D59] text-white">
              <span className="font-mono text-xs font-semibold text-[#78B9FF] block mb-2">
                MONTH 1–6
              </span>
              <h3 className="font-display font-bold text-xl text-[#F4C430] mb-4">
                1. LEARN
              </h3>
              <p className="text-sm text-white/90 leading-relaxed mb-3">
                Spend the first six months developing your technical skills through intensive
                training in your chosen course.
              </p>
              <p className="text-sm text-white/85 leading-relaxed">
                Training takes place three days every week and includes practical lessons,
                assignments and career development activities.
              </p>
            </div>

            <div className="p-8 rounded-xl bg-[#102D59] text-white">
              <span className="font-mono text-xs font-semibold text-[#78B9FF] block mb-2">
                MONTH 7–9
              </span>
              <h3 className="font-display font-bold text-xl text-[#F4C430] mb-4">
                2. BUILD: PORTFOLIO &amp; PROJECTS
              </h3>
              <p className="text-sm text-white/90 leading-relaxed mb-3">
                Work with our team on real projects designed to solve practical problems.
              </p>
              <p className="text-sm text-white/85 leading-relaxed">
                Apply what you have learned, improve your technical abilities and develop a
                professional portfolio that demonstrates your experience and capabilities.
              </p>
            </div>

            <div className="p-8 rounded-xl bg-[#102D59] text-white">
              <span className="font-mono text-xs font-semibold text-[#78B9FF] block mb-2">
                MONTH 10–12
              </span>
              <h3 className="font-display font-bold text-xl text-[#F4C430] mb-4">
                3. GRADUATION AND GET HIRED: CAREER TRANSITION
              </h3>
              <p className="text-sm text-white/90 leading-relaxed mb-3">
                Prepare for employment through CV development, portfolio improvement and interview
                preparation.
              </p>
              <p className="text-sm text-white/85 leading-relaxed">
                We also provide introductions to our partner companies to help connect qualified
                graduates with potential employment opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: THINGS YOU NEED TO GET HIRED */}
      <section className="bg-[#102D59] text-white py-16 lg:py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#F4C430] mb-4">
              THINGS YOU NEED TO GET HIRED
            </h2>
            <p className="text-base text-white/85 leading-relaxed">
              Getting into the technology industry requires more than technical knowledge. Our
              training program focuses on developing the skills, experience and professional
              connections that can help prepare you for employment.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {THINGS_TO_GET_HIRED.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.num}
                  className="p-6 rounded-xl bg-[#0B1D38] border border-white/15 flex flex-col"
                >
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#F4C430] text-[#0B1D38] mb-4">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-base text-[#F4C430] mb-2">
                    {item.num}. {item.title}
                  </h3>
                  <p className="text-sm text-white/85 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: HOW TO JOIN THE TRAINEESHIP */}
      <section className="bg-[#0B1D38] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#F4C430] mb-3">
              HOW TO JOIN THE MEZIRA TECH ACADEMY TRAINING PROGRAM
            </h2>
            <p className="text-base text-white/85">
              Joining our training program is a straightforward process. Follow these steps to
              begin your journey.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {JOIN_STEPS.map((step) => (
              <div
                key={step.num}
                className="p-6 rounded-xl bg-[#102D59] border border-white/15"
              >
                <span className="font-mono text-xs font-bold text-[#78B9FF] block mb-2">
                  STEP {step.num}
                </span>
                <h3 className="font-display font-bold text-lg text-[#F4C430] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-white/85 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'traineeship-apply' })}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-[#F4C430] hover:bg-[#e5b520] text-[#0B1D38] font-display font-bold text-sm transition-colors cursor-pointer"
            >
              <span>APPLY FOR THE NEXT COHORT</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={advisorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border-2 border-[#F4C430] text-[#F4C430] hover:bg-[#F4C430] hover:text-[#0B1D38] font-display font-bold text-sm transition-colors"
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
