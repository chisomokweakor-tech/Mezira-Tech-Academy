import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from './data/academyData';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { CourseApplicationPage } from './pages/CourseApplicationPage';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPages';
import { ServicesPage } from './pages/ServicesPage';
import { TraineeshipApplicationPage } from './pages/TraineeshipApplicationPage';
import { TraineeshipPage } from './pages/TraineeshipPage';
import { PageRoute } from './types';

function routeToHash(route: PageRoute): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'about':
      return '#/about';
    case 'services':
      return '#/services';
    case 'course-detail':
      return `#/course/${route.slug}`;
    case 'course-apply':
      return route.slug ? `#/apply/${route.slug}` : '#/apply';
    case 'traineeship':
      return '#/training-program';
    case 'traineeship-apply':
      return '#/training-program/apply';
    case 'contact':
      return '#/contact';
    case 'privacy-policy':
      return '#/privacy-policy';
    case 'terms-and-conditions':
      return '#/terms-and-conditions';
  }
}

function hashToRoute(hash: string): PageRoute {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) return { page: 'home' };
  if (cleaned === 'about') return { page: 'about' };
  if (cleaned === 'services') return { page: 'services' };
  if (cleaned === 'training-program' || cleaned === 'traineeship') return { page: 'traineeship' };
  if (cleaned === 'training-program/apply' || cleaned === 'traineeship/apply') {
    return { page: 'traineeship-apply' };
  }
  if (cleaned === 'contact') return { page: 'contact' };
  if (cleaned === 'privacy-policy') return { page: 'privacy-policy' };
  if (cleaned === 'terms-and-conditions') return { page: 'terms-and-conditions' };
  if (cleaned === 'apply') return { page: 'course-apply' };
  if (cleaned.startsWith('apply/')) {
    return { page: 'course-apply', slug: cleaned.slice('apply/'.length) };
  }
  if (cleaned.startsWith('course/')) {
    return { page: 'course-detail', slug: cleaned.slice('course/'.length) };
  }
  return { page: 'home' };
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => hashToRoute(window.location.hash));

  useEffect(() => {
    const onHashChange = () => {
      setRoute(hashToRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (nextRoute: PageRoute) => {
    const targetHash = routeToHash(nextRoute);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#102D59] text-white">
      <Navbar currentRoute={route} onNavigate={navigate} />

      <main className="flex-1">
        {route.page === 'home' && <HomePage onNavigate={navigate} />}
        {route.page === 'about' && <AboutPage onNavigate={navigate} />}
        {route.page === 'services' && <ServicesPage onNavigate={navigate} />}
        {route.page === 'course-detail' && (
          <CourseDetailPage slug={route.slug} onNavigate={navigate} />
        )}
        {route.page === 'course-apply' && (
          <CourseApplicationPage preselectedSlug={route.slug} onNavigate={navigate} />
        )}
        {route.page === 'traineeship' && <TraineeshipPage onNavigate={navigate} />}
        {route.page === 'traineeship-apply' && (
          <TraineeshipApplicationPage onNavigate={navigate} />
        )}
        {route.page === 'contact' && <ContactPage onNavigate={navigate} />}
        {route.page === 'privacy-policy' && (
          <LegalPage type="privacy" onNavigate={navigate} />
        )}
        {route.page === 'terms-and-conditions' && (
          <LegalPage type="terms" onNavigate={navigate} />
        )}
      </main>

      <Footer currentRoute={route} onNavigate={navigate} />

      {/* Persistent Floating WhatsApp Advisor Widget on Every Page */}
      <a
        href={buildWhatsAppUrl(
          'Hello MEZIRA TECH ACADEMY, I have a question and would like to chat with an advisor.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Questions? Chat with an advisor on WhatsApp"
        className="fixed bottom-4 right-4 z-40 flex items-center gap-3 px-4 py-2.5 sm:px-5 sm:py-3 rounded-full bg-white text-[#0B1D38] shadow-2xl border border-slate-200 hover:scale-[1.03] transition-transform"
      >
        <span className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#25D366] text-white shrink-0">
          <MessageCircle className="w-5 h-5" />
        </span>
        <div className="text-left leading-tight">
          <span className="font-display font-bold text-xs sm:text-sm text-[#0B1D38] block whitespace-nowrap">
            Questions? Chat with an advisor
          </span>
          <span className="hidden sm:block text-[11px] text-slate-600 whitespace-nowrap">
            Chat with us on WhatsApp
          </span>
        </div>
      </a>
    </div>
  );
}
