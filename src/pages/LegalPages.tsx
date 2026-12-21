import { ArrowLeft } from 'lucide-react';
import { ACADEMY_LOCATIONS, ACADEMY_PHONE_DISPLAY } from '../data/academyData';
import { PageRoute } from '../types';

interface LegalPageProps {
  type: 'privacy' | 'terms';
  onNavigate: (route: PageRoute) => void;
}

export function LegalPage({ type, onNavigate }: LegalPageProps) {
  const isPrivacy = type === 'privacy';

  return (
    <section className="bg-[#102D59] text-white py-14 lg:py-20 min-h-[75vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'home' })}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#78B9FF] hover:text-[#F4C430] transition-colors mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        <div className="bg-white text-[#0B1D38] rounded-xl p-7 sm:p-10 shadow-xl space-y-6">
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#102D59]">
            {isPrivacy ? 'PRIVACY POLICY' : 'TERMS AND CONDITIONS'}
          </h1>

          {isPrivacy ? (
            <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
              <p>
                MEZIRA TECH ACADEMY respects your privacy and handles all personal information shared
                with us during course enquiries, training program applications, and admissions strictly
                for educational and career-support communication.
              </p>
              <h2 className="font-display font-bold text-lg text-[#102D59] pt-2">
                1. Information You Provide
              </h2>
              <p>
                When you complete a Course Application, Training Program Application, or Contact form on
                this website, your details (such as your name, phone numbers, email address, location
                preference, and programme selection) are formatted into a WhatsApp message so that
                you can send your enquiry directly to our admissions team at {ACADEMY_PHONE_DISPLAY}.
              </p>
              <h2 className="font-display font-bold text-lg text-[#102D59] pt-2">
                2. How We Use Your Information
              </h2>
              <p>
                Our course advisors use your submitted information to respond to enquiries, confirm
                preferred campus or online learning arrangements, administer training program assessments,
                and provide student support.
              </p>
              <h2 className="font-display font-bold text-lg text-[#102D59] pt-2">
                3. Contacting Us About Privacy
              </h2>
              <p>
                For questions regarding this Privacy Policy, please contact us via phone or WhatsApp
                on {ACADEMY_PHONE_DISPLAY} or visit our campuses at{' '}
                {ACADEMY_LOCATIONS.surulere.address} and {ACADEMY_LOCATIONS.ibejuLekki.address}.
              </p>
            </div>
          ) : (
            <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
              <p>
                Welcome to MEZIRA TECH ACADEMY. By applying for or enrolling in any of our courses or
                training programs, you agree to the academy&apos;s official guidelines and
                programme terms.
              </p>
              <h2 className="font-display font-bold text-lg text-[#102D59] pt-2">
                1. Course Enrolment &amp; Tuition
              </h2>
              <p>
                Course durations, learning modes (Campus / Online), and tuition fees are published
                on our Services and Course Detail pages. Cohort start dates and learning schedules
                are confirmed directly with applicants by our course advisors.
              </p>
              <h2 className="font-display font-bold text-lg text-[#102D59] pt-2">
                2. Training Program &amp; Six-Month Job Guarantee
              </h2>
              <p>
                Admission into the MEZIRA TECH ACADEMY training program requires meeting the stated
                educational qualifications (SSCE, NECO, or GCE), basic computer skills, three-day
                weekly availability over six months, and passing the academy&apos;s aptitude test
                and interview at the Surulere campus. Employment outcomes and the six-month job
                guarantee are governed by the academy&apos;s official programme terms and
                eligibility requirements.
              </p>
              <h2 className="font-display font-bold text-lg text-[#102D59] pt-2">
                3. Certificates &amp; Career Support
              </h2>
              <p>
                Certificates, internship placements, and career support services are provided to
                students who meet programme completion and participation standards.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
