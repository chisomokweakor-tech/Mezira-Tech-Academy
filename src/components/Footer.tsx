import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  ACADEMY_LOCATIONS,
  ACADEMY_PHONE_DISPLAY,
  COURSES,
  buildWhatsAppUrl,
} from '../data/academyData';
import { PageRoute } from '../types';

interface FooterProps {
  currentRoute?: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ currentRoute, onNavigate }: FooterProps) {
  const page = currentRoute?.page;
  const whatsappUrl = buildWhatsAppUrl(
    'Hello MEZIRA TECH ACADEMY, I would like to speak with a course advisor.'
  );

  const footerContent =
    page === 'about'
      ? {
          heading: 'Empowering the Next Generation of Tech Professionals',
          body: 'We equip aspiring tech professionals with practical skills, industry knowledge, and the confidence to succeed in the digital world.',
        }
      : page === 'services'
        ? {
            heading: 'Learn Today. Innovate Tomorrow.',
            body: "At Mezira Tech Academy, we turn curiosity into practical skills and knowledge. Learn from industry-relevant training, gain hands-on experience, and develop the confidence to create innovative solutions for tomorrow's digital world.",
          }
        : page === 'traineeship'
          ? {
              heading: 'Developing Skills for a Digital Future',
              body: "At Mezira Tech Academy, we equip learners with practical technology skills, industry knowledge, and hands-on experience to thrive in an evolving digital world. Build your skills today and prepare for tomorrow's opportunities.",
            }
          : page === 'contact'
            ? {
                heading: "Let's Connect and Move Forward",
                body: 'Your growth and success matter to us. Connect with Mezira Tech Academy for the information, guidance, and support you need to make informed decisions about your learning journey. We look forward to hearing from you.',
              }
            : {
                heading: 'Where Learning Meets Opportunity',
                body: "At Mezira Tech Academy, we combine practical learning with real-world opportunities to help you build valuable digital skills. We prepare you with the knowledge, experience, and confidence to thrive in today's technology-driven world.",
              };

  return (
    <footer className="bg-[#0B1D38] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Academy Information */}
          <div>
            <h3 className="font-display font-bold text-lg text-white mb-3">
              MEZIRA TECH ACADEMY
            </h3>
            <p className="text-sm font-semibold text-[#F4C430] mb-3 leading-relaxed">
              {footerContent.heading}
            </p>
            <p className="text-sm text-white/80 leading-relaxed mb-6">{footerContent.body}</p>
            <div className="flex items-center gap-3">
              <a
                href={`tel:${ACADEMY_PHONE_DISPLAY}`}
                aria-label={`Call MEZIRA TECH ACADEMY on ${ACADEMY_PHONE_DISPLAY}`}
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
              >
                <Phone className="w-5 h-5 text-[#FF8A24]" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with MEZIRA TECH ACADEMY on WhatsApp"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
              >
                <MessageCircle className="w-5 h-5 text-[#FF8A24]" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-display font-bold text-base text-white mb-4">QUICK LINKS</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'home' })}
                  className="text-white/80 hover:text-[#F4C430] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'about' })}
                  className="text-white/80 hover:text-[#F4C430] transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'services' })}
                  className="text-white/80 hover:text-[#F4C430] transition-colors cursor-pointer"
                >
                  Our Courses
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'traineeship' })}
                  className="text-white/80 hover:text-[#F4C430] transition-colors cursor-pointer"
                >
                  Training Program
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'contact' })}
                  className="text-white/80 hover:text-[#F4C430] transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Our Courses (All 13) */}
          <div>
            <h3 className="font-display font-bold text-base text-white mb-4">OUR COURSES</h3>
            <ul className="space-y-2 text-sm">
              {COURSES.map((course) => (
                <li key={course.slug}>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'course-detail', slug: course.slug })}
                    className="text-left text-white/80 hover:text-[#F4C430] transition-colors cursor-pointer"
                  >
                    {course.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div>
            <h3 className="font-display font-bold text-base text-white mb-4">CONTACT US</h3>
            <ul className="space-y-4 text-sm text-white/85">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#FF8A24] shrink-0 mt-1" />
                <div>
                  <span className="block text-xs text-white/60">Phone</span>
                  <a
                    href={`tel:${ACADEMY_PHONE_DISPLAY}`}
                    className="font-medium hover:text-[#F4C430] transition-colors tabular-nums"
                  >
                    {ACADEMY_PHONE_DISPLAY}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle className="w-4 h-4 text-[#FF8A24] shrink-0 mt-1" />
                <div>
                  <span className="block text-xs text-white/60">WhatsApp</span>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium hover:text-[#F4C430] transition-colors tabular-nums"
                  >
                    {ACADEMY_PHONE_DISPLAY}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#FF8A24] shrink-0 mt-1" />
                <div>
                  <span className="block text-xs text-white/60">Surulere Address</span>
                  <span>{ACADEMY_LOCATIONS.surulere.address}</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#FF8A24] shrink-0 mt-1" />
                <div>
                  <span className="block text-xs text-white/60">Ibeju Lekki Address</span>
                  <span>{ACADEMY_LOCATIONS.ibejuLekki.address}</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#FF8A24] shrink-0 mt-1" />
                <div>
                  <span className="block text-xs text-white/60">Working Hours</span>
                  <span className="block">Monday – Friday: 9:00 AM – 2:00 PM</span>
                  <span className="block">Saturday: 10:00 AM – 5:00 PM</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <p>© 2026 MEZIRA TECH ACADEMY. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'privacy-policy' })}
              className="hover:text-[#F4C430] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'terms-and-conditions' })}
              className="hover:text-[#F4C430] transition-colors cursor-pointer"
            >
              Terms and Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
