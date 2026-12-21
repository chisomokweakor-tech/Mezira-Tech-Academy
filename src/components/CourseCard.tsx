import { ArrowRight, Clock, MapPin, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/academyData';
import { Course, PageRoute } from '../types';
import { SafeImage } from './SafeImage';

interface CourseCardProps {
  course: Course;
  variant: 'featured' | 'catalog';
  onNavigate: (route: PageRoute) => void;
}

export function CourseCard({ course, variant, onNavigate }: CourseCardProps) {
  const advisorUrl = buildWhatsAppUrl(
    `Hello MEZIRA TECH ACADEMY, I would like to speak with a course advisor about the ${course.title} programme (${course.duration}, ${course.tuitionFee}).`
  );

  const summaryText =
    variant === 'featured' && course.homeDescription
      ? course.homeDescription
      : course.description;

  return (
    <article className="flex flex-col h-full bg-white text-[#0B1D38] rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-200">
      {/* Consistent Top Image Container */}
      <div className="aspect-[3/2] w-full overflow-hidden bg-[#0B1D38] shrink-0">
        <SafeImage
          src={course.image}
          alt={`${course.title} training at MEZIRA TECH ACADEMY`}
          fallbackTitle={course.title}
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-1">
        {/* Course Title */}
        <h3 className="font-display font-bold text-xl text-[#102D59] leading-snug mb-2">
          {course.title}
        </h3>

        {/* Clean Unboxed Metadata Strip (Duration · Tuition · Mode) */}
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-slate-600 mb-3 pb-3 border-b border-slate-100 tabular-nums">
          <span className="inline-flex items-center gap-1 text-[#102D59]">
            <Clock className="w-3.5 h-3.5 text-[#FF8A24]" />
            <span>Duration: {course.duration}</span>
          </span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span className="text-[#102D59] font-bold">Tuition: {course.tuitionFee}</span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span>{course.learningMode}</span>
        </div>

        {/* Training Locations */}
        <div className="flex items-start gap-2 text-xs text-slate-600 mb-4">
          <MapPin className="w-3.5 h-3.5 text-[#102D59] shrink-0 mt-0.5" />
          <span>
            <strong className="text-[#0B1D38]">Training Location:</strong> Surulere, Ibeju Lekki
            &amp; Live Online
          </span>
        </div>

        {/* Description */}
        <p className="text-sm text-slate-700 leading-relaxed mb-5">{summaryText}</p>

        {/* Full Catalog Details for Services Page */}
        {variant === 'catalog' && (
          <div className="space-y-4 mb-6 text-xs text-slate-700">
            <div>
              <h4 className="font-display font-bold text-xs uppercase tracking-wider text-[#102D59] mb-2">
                What You Will Be Able To Do
              </h4>
              <ul className="space-y-1">
                {course.whatYouWillBeAbleToDo.slice(0, 4).map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[#FF8A24] font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-display font-bold text-xs uppercase tracking-wider text-[#102D59] mb-2">
                Possible Career Opportunities
              </h4>
              <ul className="space-y-1">
                {course.careerOpportunities.slice(0, 4).map((role) => (
                  <li key={role} className="flex items-start gap-2">
                    <span className="text-[#102D59] font-bold">•</span>
                    <span>{role}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-auto pt-4 border-t border-slate-100 flex flex-col gap-2.5">
          <div
            className={`grid grid-cols-1 gap-2.5 ${
              variant === 'featured' ? 'sm:grid-cols-2' : 'xl:grid-cols-2'
            }`}
          >
            <button
              type="button"
              onClick={() => onNavigate({ page: 'course-detail', slug: course.slug })}
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#102D59] hover:bg-[#0B1D38] text-white font-display font-semibold text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>VIEW COURSE</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate({ page: 'course-apply', slug: course.slug })}
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#F4C430] hover:bg-[#e5b520] text-[#0B1D38] font-display font-bold text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>APPLY FOR THIS COURSE</span>
            </button>
          </div>

          {variant === 'catalog' && (
            <a
              href={advisorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#102D59]/25 hover:border-[#102D59] hover:bg-slate-50 text-[#102D59] font-display font-semibold text-xs transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#FF8A24]" />
              <span>CHAT WITH AN ADVISOR</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
