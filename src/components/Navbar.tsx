import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, MessageCircle, X } from 'lucide-react';
import { COURSES, buildWhatsAppUrl } from '../data/academyData';
import { PageRoute } from '../types';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [coursesDropdownOpen, setCoursesDropdownOpen] = useState(false);
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setCoursesDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavClick = (route: PageRoute) => {
    setMobileOpen(false);
    setCoursesDropdownOpen(false);
    onNavigate(route);
  };

  const isActive = (pageName: PageRoute['page']) => currentRoute.page === pageName;
  const isServicesActive =
    currentRoute.page === 'services' ||
    currentRoute.page === 'course-detail' ||
    currentRoute.page === 'course-apply';

  const whatsappUrl = buildWhatsAppUrl(
    'Hello MEZIRA TECH ACADEMY, I would like to learn more about your technology programmes.'
  );

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Stacked Brand Wordmark (Bold MEZIRA over TECH ACADEMY) */}
        <button
          type="button"
          onClick={() => handleNavClick({ page: 'home' })}
          className="group flex flex-col items-start text-left leading-none shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#102D59]"
        >
          <span className="font-brand font-extrabold text-xl sm:text-[1.4rem] tracking-[0.06em] text-[#0B1D38]">
            MEZIRA
          </span>
          <span className="font-brand font-semibold text-[10px] tracking-[0.26em] text-[#0B1D38] mt-0.5 uppercase whitespace-nowrap">
            TECH ACADEMY
          </span>
        </button>

        {/* Zone 2: Primary Navigation Links (Home, About, Services, Training Program, Contact) */}
        <nav
          className="hidden md:flex items-center gap-4 lg:gap-7 text-[13.5px] lg:text-sm font-medium"
          aria-label="Main navigation"
        >
          <button
            type="button"
            onClick={() => handleNavClick({ page: 'home' })}
            className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 text-[#0B1D38] ${
              isActive('home')
                ? 'font-semibold border-[#F4C430]'
                : 'border-transparent hover:border-[#F4C430]'
            }`}
          >
            Home
          </button>

          <button
            type="button"
            onClick={() => handleNavClick({ page: 'about' })}
            className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 text-[#0B1D38] ${
              isActive('about')
                ? 'font-semibold border-[#F4C430]'
                : 'border-transparent hover:border-[#F4C430]'
            }`}
          >
            About
          </button>

          {/* Services with 13-Course Accessible Submenu */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setCoursesDropdownOpen(true)}
            onMouseLeave={() => setCoursesDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => handleNavClick({ page: 'services' })}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 text-[#0B1D38] ${
                isServicesActive
                  ? 'font-semibold border-[#F4C430]'
                  : 'border-transparent hover:border-[#F4C430]'
              }`}
            >
              Services
            </button>

            {coursesDropdownOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[640px]">
                <div className="bg-white border border-slate-200 rounded-xl shadow-2xl p-5">
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                    <div>
                      <p className="font-display font-bold text-sm text-[#0B1D38]">
                        All 13 Technology Courses
                      </p>
                      <p className="text-xs text-slate-600">
                        Select any programme to view syllabus, tools, duration and tuition
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleNavClick({ page: 'services' })}
                      className="text-xs font-semibold text-[#102D59] hover:text-[#0B1D38] underline-offset-2 hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      View Services Page →
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                    {COURSES.map((course) => (
                      <button
                        key={course.slug}
                        type="button"
                        onClick={() =>
                          handleNavClick({ page: 'course-detail', slug: course.slug })
                        }
                        className="text-left px-3 py-2 rounded-lg text-xs text-[#102D59] hover:bg-slate-100 hover:text-[#0B1D38] transition-colors flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <span className="truncate font-medium">{course.title}</span>
                        <span className="text-[11px] font-semibold text-slate-500 shrink-0 tabular-nums">
                          {course.duration}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleNavClick({ page: 'traineeship' })}
            className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 text-[#0B1D38] ${
              currentRoute.page === 'traineeship' || currentRoute.page === 'traineeship-apply'
                ? 'font-semibold border-[#F4C430]'
                : 'border-transparent hover:border-[#F4C430]'
            }`}
          >
            Training Program
          </button>

          <button
            type="button"
            onClick={() => handleNavClick({ page: 'contact' })}
            className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 text-[#0B1D38] ${
              isActive('contact')
                ? 'font-semibold border-[#F4C430]'
                : 'border-transparent hover:border-[#F4C430]'
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#F4C430] hover:bg-[#e5b520] text-[#0B1D38] font-display font-bold text-[11px] tracking-wide transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" />
            <span>CHAT WITH US</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0B1D38] hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 max-h-[82vh] overflow-y-auto shadow-lg">
          <div className="px-4 py-4 space-y-2">
            <button
              type="button"
              onClick={() => handleNavClick({ page: 'home' })}
              className={`w-full text-left px-3 py-3 rounded-lg font-medium text-sm ${
                isActive('home')
                  ? 'bg-[#102D59]/10 text-[#0B1D38] font-semibold'
                  : 'text-[#102D59] hover:bg-slate-100'
              }`}
            >
              Home
            </button>

            <button
              type="button"
              onClick={() => handleNavClick({ page: 'about' })}
              className={`w-full text-left px-3 py-3 rounded-lg font-medium text-sm ${
                isActive('about')
                  ? 'bg-[#102D59]/10 text-[#0B1D38] font-semibold'
                  : 'text-[#102D59] hover:bg-slate-100'
              }`}
            >
              About
            </button>

            <div>
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => handleNavClick({ page: 'services' })}
                  className={`flex-1 text-left px-3 py-3 rounded-lg font-medium text-sm ${
                    isServicesActive
                      ? 'bg-[#102D59]/10 text-[#0B1D38] font-semibold'
                      : 'text-[#102D59] hover:bg-slate-100'
                  }`}
                >
                  Services &amp; All 13 Courses
                </button>
                <button
                  type="button"
                  aria-label="Expand courses submenu"
                  onClick={() => setMobileCoursesOpen((prev) => !prev)}
                  className="p-3 text-[#102D59] hover:text-[#0B1D38]"
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileCoursesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>
              {mobileCoursesOpen && (
                <div className="pl-4 pr-2 py-2 space-y-1 border-l border-slate-200 ml-3">
                  {COURSES.map((course) => (
                    <button
                      key={course.slug}
                      type="button"
                      onClick={() =>
                        handleNavClick({ page: 'course-detail', slug: course.slug })
                      }
                      className="w-full text-left px-3 py-2 rounded-md text-xs text-[#102D59] hover:text-[#0B1D38] hover:bg-slate-100 flex items-center justify-between gap-2"
                    >
                      <span>{course.title}</span>
                      <span className="text-slate-500 font-semibold shrink-0">{course.duration}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleNavClick({ page: 'traineeship' })}
              className={`w-full text-left px-3 py-3 rounded-lg font-medium text-sm ${
                currentRoute.page === 'traineeship' || currentRoute.page === 'traineeship-apply'
                  ? 'bg-[#102D59]/10 text-[#0B1D38] font-semibold'
                  : 'text-[#102D59] hover:bg-slate-100'
              }`}
            >
              Training Program
            </button>

            <button
              type="button"
              onClick={() => handleNavClick({ page: 'contact' })}
              className={`w-full text-left px-3 py-3 rounded-lg font-medium text-sm ${
                isActive('contact')
                  ? 'bg-[#102D59]/10 text-[#0B1D38] font-semibold'
                  : 'text-[#102D59] hover:bg-slate-100'
              }`}
            >
              Contact
            </button>

            <div className="pt-3 border-t border-slate-200">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#F4C430] text-[#0B1D38] font-display font-bold text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>CHAT WITH US ON WHATSAPP</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
