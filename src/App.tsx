import { useEffect, useState } from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ValuePropSection } from './components/ValuePropSection';
import { DiagnosticsSection } from './components/DiagnosticsSection';
import { TechEcosystemSection } from './components/TechEcosystemSection';
import { ServicesSection } from './components/ServicesSection';
import { ServicesFaqSection } from './components/ServicesFaqSection';
import { ExecutiveDashboardSection } from './components/ExecutiveDashboardSection';
import { MethodologySection } from './components/MethodologySection';
import { QuickQuoteSection } from './components/QuickQuoteSection';
import { PrivacyPolicyView } from './components/PrivacyPolicyView';
import { Footer } from './components/Footer';
import { AtlobColorIsotipo } from './components/AtlobLogo';
import { WHATSAPP_DISPLAY } from './data/atlobData';
import { buildGeneralOrientationUrl } from './utils/atlobLogic';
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
    window.setTimeout(() => setRouteTransitioning(false), 280);
  };

  const handleRequestQuoteForNeed = (needId: string) => {
    setPreselectedNeedId(needId);
    navigateTo('/cotizacion');
  };

  const whatsappUrl = buildGeneralOrientationUrl();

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
            <HeroSection
              onGoToDiagnostics={() => navigateTo('/diagnosticos')}
              onNavigate={navigateTo}
              onRequestQuoteForNeed={handleRequestQuoteForNeed}
            />
            <ValuePropSection
              onNavigate={navigateTo}
              onRequestQuoteForNeed={handleRequestQuoteForNeed}
            />
            <DiagnosticsSection asSection />
            <TechEcosystemSection
              onNavigate={navigateTo}
              onRequestQuoteForNeed={handleRequestQuoteForNeed}
            />
            <MethodologySection asSection />

            {/* Compact Conversion Closing Band right before Footer */}
            <section
              aria-labelledby="cierre-conversion-heading"
              className="py-14 sm:py-16 bg-white border-t border-[#0B2B4C]/10"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="rounded-3xl bg-[#0B2B4C] text-white px-7 py-10 sm:px-12 sm:py-12 relative overflow-hidden">
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(ellipse 65% 80% at 90% 15%, rgba(30, 107, 158, 0.42) 0%, rgba(11, 43, 76, 0) 70%)',
                    }}
                    aria-hidden="true"
                  />
                  <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
                    <div className="max-w-2xl">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="h-[2px] w-7 bg-[#E5A924]" aria-hidden="true" />
                        <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#E5A924] uppercase">
                          Siguiente paso sin compromiso
                        </p>
                      </div>
                      <h2
                        id="cierre-conversion-heading"
                        className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-snug"
                      >
                        Ordena tu operación contable con respaldo{' '}
                        <span className="font-editorial text-[#E5A924] text-[1.08em]">
                          verificable.
                        </span>
                      </h2>
                      <p className="mt-2.5 text-sm sm:text-base text-slate-200 leading-relaxed">
                        Conversa directo con un especialista en un solo paso o coordina una
                        orientación inicial gratuita por WhatsApp ({WHATSAPP_DISPLAY}).
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => navigateTo('/cotizacion')}
                        className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#E5A924] text-[#08243E] hover:bg-[#F0BC44] transition-colors px-6 py-3.5 text-sm font-bold whitespace-nowrap cursor-pointer"
                      >
                        <span>Ir a Contacto Directo</span>
                        <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </button>

                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 text-white hover:bg-white/18 transition-colors px-6 py-3.5 text-sm font-semibold whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4 text-[#E5A924] shrink-0" aria-hidden="true" />
                        <span>WhatsApp · 940 781 298</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>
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
        <main className="flex-1 pt-[72px]">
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
