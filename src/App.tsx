import { useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ValuePropSection } from './components/ValuePropSection';
import { DiagnosticsSection } from './components/DiagnosticsSection';
import { ServicesSection } from './components/ServicesSection';
import { ServicesFaqSection } from './components/ServicesFaqSection';
import { ExecutiveDashboardSection } from './components/ExecutiveDashboardSection';
import { MethodologySection } from './components/MethodologySection';
import { QuickQuoteSection } from './components/QuickQuoteSection';
import { PrivacyPolicyView } from './components/PrivacyPolicyView';
import { Footer } from './components/Footer';
import { AtlobColorIsotipo } from './components/AtlobLogo';
import { getRouteMeta, normalizeRoutePath, type AtlobRoute } from './utils/routes';

interface AppProps {
  initialPath?: string;
}

export default function App({ initialPath = '/' }: AppProps) {
  const [currentRoute, setCurrentRoute] = useState<AtlobRoute>(() => {
    if (typeof window !== 'undefined') {
      return normalizeRoutePath(window.location.pathname);
    }
    return normalizeRoutePath(initialPath);
  });

  const [preselectedNeedId, setPreselectedNeedId] = useState<string | undefined>(undefined);
  const [routeTransitioning, setRouteTransitioning] = useState(false);

  // Sync browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      setCurrentRoute(normalizeRoutePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Keep document title and meta description in sync with active route
  useEffect(() => {
    const meta = getRouteMeta(currentRoute);
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [currentRoute]);

  const navigateTo = (targetRoute: AtlobRoute) => {
    if (targetRoute === currentRoute) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setRouteTransitioning(true);
    setCurrentRoute(targetRoute);
    if (typeof window !== 'undefined') {
      if (window.location.pathname !== targetRoute) {
        window.history.pushState({}, '', targetRoute);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    window.setTimeout(() => setRouteTransitioning(false), 300);
  };

  const handleRequestQuoteForNeed = (needId: string) => {
    setPreselectedNeedId(needId);
    navigateTo('/cotizacion');
  };

  const renderRouteContent = () => {
    switch (currentRoute) {
      case '/diagnosticos':
        return <DiagnosticsSection />;
      case '/servicios':
        return (
          <>
            <ServicesSection onRequestQuoteForNeed={handleRequestQuoteForNeed} />
            <ServicesFaqSection onRequestQuote={() => handleRequestQuoteForNeed('contabilidad')} />
          </>
        );
      case '/panel':
        return (
          <ExecutiveDashboardSection
            onRequestProjectQuote={() => handleRequestQuoteForNeed('panel')}
          />
        );
      case '/metodologia':
        return <MethodologySection />;
      case '/cotizacion':
        return (
          <QuickQuoteSection
            preselectedNeedId={preselectedNeedId}
            onOpenPrivacyPolicy={() => navigateTo('/politica-de-privacidad')}
          />
        );
      case '/politica-de-privacidad':
        return <PrivacyPolicyView onBackHome={() => navigateTo('/')} />;
      case '/':
      default:
        return (
          <>
            <HeroSection onGoToDiagnostics={() => navigateTo('/diagnosticos')} />
            <ValuePropSection onNavigate={navigateTo} />
          </>
        );
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#0B2B4C] overflow-x-clip">
        <Navbar currentRoute={currentRoute} onNavigate={navigateTo} />

        {/* Subtle non-blocking isotipo route loader indicator */}
        <AnimatePresence>
          {routeTransitioning && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              aria-hidden="true"
              className="fixed top-20 right-5 z-40 pointer-events-none flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 border border-[#0B2B4C]/12 shadow-sm"
            >
              <AtlobColorIsotipo className="w-4 h-4" decorative />
              <span className="text-[11px] font-mono text-[#0B2B4C]">Cargando</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Independent Route Views with AnimatePresence Cross-Fade + Vertical Displacement (280ms) */}
        <main className="flex-1 pt-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentRoute}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              {renderRouteContent()}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={navigateTo} />
      </div>
    </MotionConfig>
  );
}
