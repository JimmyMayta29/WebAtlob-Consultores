import { lazy, Suspense, useEffect, useState } from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ValuePropSection } from './components/ValuePropSection';
import { DiagnosticsSection } from './components/DiagnosticsSection';
import { TechEcosystemSection } from './components/TechEcosystemSection';
import { MethodologySection } from './components/MethodologySection';
import { CookieBanner } from './components/CookieBanner';
import { EditorialImage } from './components/EditorialImage';
import { Footer } from './components/Footer';
import { AtlobColorIsotipo } from './components/AtlobLogo';

const ServicesSection = lazy(() =>
  import('./components/ServicesSection').then((m) => ({ default: m.ServicesSection }))
);
const ServicesFaqSection = lazy(() =>
  import('./components/ServicesFaqSection').then((m) => ({ default: m.ServicesFaqSection }))
);
const SoftwareHubSection = lazy(() =>
  import('./components/SoftwareHubSection').then((m) => ({ default: m.SoftwareHubSection }))
);
const QuickQuoteSection = lazy(() =>
  import('./components/QuickQuoteSection').then((m) => ({ default: m.QuickQuoteSection }))
);
const RevistaSection = lazy(() =>
  import('./components/RevistaSection').then((m) => ({ default: m.RevistaSection }))
);
const RevistaArticleView = lazy(() =>
  import('./components/RevistaArticleView').then((m) => ({ default: m.RevistaArticleView }))
);
const ComplaintsBookView = lazy(() =>
  import('./components/ComplaintsBookView').then((m) => ({ default: m.ComplaintsBookView }))
);
const TermsView = lazy(() =>
  import('./components/TermsView').then((m) => ({ default: m.TermsView }))
);
const PrivacyPolicyView = lazy(() =>
  import('./components/PrivacyPolicyView').then((m) => ({ default: m.PrivacyPolicyView }))
);
const NotFoundView = lazy(() =>
  import('./components/NotFoundView').then((m) => ({ default: m.NotFoundView }))
);
import { WHATSAPP_DISPLAY, type SoftwareStationId } from './data/atlobData';
import { REVISTA_ARTICLES } from './data/revistaData';
import { buildGeneralOrientationUrl } from './utils/atlobLogic';
import { findArticleBySlug } from './utils/revistaLogic';
import {
  buildRevistaArticlePath,
  buildRouteHref,
  extractRevistaSlug,
  getRouteMeta,
  isLegacyPanelPath,
  normalizeRoutePath,
  type AtlobRoute,
} from './utils/routes';

interface AppProps {
  initialPath?: string;
}

export default function App({ initialPath = '/' }: AppProps) {
  const [currentRoute, setCurrentRoute] = useState<AtlobRoute>(() => {
    if (typeof window !== 'undefined') {
      return normalizeRoutePath(window.location.pathname, import.meta.env?.BASE_URL);
    }
    return normalizeRoutePath(initialPath);
  });

  const [softwareInitialStation, setSoftwareInitialStation] = useState<
    SoftwareStationId | undefined
  >(() => {
    if (typeof window !== 'undefined') {
      return isLegacyPanelPath(window.location.pathname, import.meta.env?.BASE_URL)
        ? 'panel-bi'
        : undefined;
    }
    return isLegacyPanelPath(initialPath) ? 'panel-bi' : undefined;
  });

  const [preselectedNeedId, setPreselectedNeedId] = useState<string | undefined>(undefined);
  const [routeTransitioning, setRouteTransitioning] = useState(false);

  // Redirect legacy /panel visits cleanly to /software with Panel Ejecutivo BI selected
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (isLegacyPanelPath(window.location.pathname, import.meta.env?.BASE_URL)) {
      setSoftwareInitialStation('panel-bi');
      const targetHref = buildRouteHref('/software', import.meta.env?.BASE_URL);
      window.history.replaceState({}, '', targetHref);
    }
  }, []);

  // Sync browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      if (isLegacyPanelPath(window.location.pathname, import.meta.env?.BASE_URL)) {
        setSoftwareInitialStation('panel-bi');
        setCurrentRoute('/software');
        const targetHref = buildRouteHref('/software', import.meta.env?.BASE_URL);
        window.history.replaceState({}, '', targetHref);
        return;
      }
      setSoftwareInitialStation(undefined);
      setCurrentRoute(normalizeRoutePath(window.location.pathname, import.meta.env?.BASE_URL));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Keep document title and meta description in sync with active route (including /revista/:slug)
  useEffect(() => {
    const meta = getRouteMeta(currentRoute);
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [currentRoute]);

  const navigateTo = (targetRoute: AtlobRoute) => {
    if (targetRoute !== '/software') {
      setSoftwareInitialStation(undefined);
    }
    if (targetRoute === currentRoute) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setRouteTransitioning(true);
    setCurrentRoute(targetRoute);
    if (typeof window !== 'undefined') {
      const targetHref = buildRouteHref(targetRoute, import.meta.env?.BASE_URL);
      if (window.location.pathname !== targetHref) {
        window.history.pushState({}, '', targetHref);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    window.setTimeout(() => setRouteTransitioning(false), 150);
  };

  const handleRequestQuoteForNeed = (needId: string) => {
    setPreselectedNeedId(needId);
    navigateTo('/cotizacion');
  };

  const whatsappUrl = buildGeneralOrientationUrl();

  const renderRouteContent = () => {
    if (currentRoute.startsWith('/revista/')) {
      const slug = extractRevistaSlug(currentRoute);
      const article = slug ? findArticleBySlug(slug) : undefined;
      if (article) {
        return <RevistaArticleView article={article} onNavigate={navigateTo} />;
      }
      return <NotFoundView onNavigate={navigateTo} />;
    }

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
      case '/revista':
        return <RevistaSection onNavigate={navigateTo} />;
      case '/software':
        return (
          <SoftwareHubSection
            initialStationId={softwareInitialStation}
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
      case '/libro-de-reclamaciones':
        return <ComplaintsBookView onNavigate={navigateTo} />;
      case '/terminos-y-condiciones':
        return <TermsView onBackHome={() => navigateTo('/')} />;
      case '/politica-de-privacidad':
        return <PrivacyPolicyView onBackHome={() => navigateTo('/')} />;
      case '/404':
        return <NotFoundView onNavigate={navigateTo} />;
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

            {/* Compact Home Showcase: "Publicaciones recientes · Revista ATLOB" */}
            <section
              aria-labelledby="home-revista-heading"
              data-testid="home-recent-revista-section"
              className="py-16 sm:py-22 bg-[#F2F7FB]/70 border-t border-[#0B2B4C]/8"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
                  <div className="max-w-2xl">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="h-[2px] w-8 bg-[#E5A924]" aria-hidden="true" />
                      <p className="text-xs font-semibold tracking-[0.14em] text-[#1E6B9E] uppercase">
                        Publicaciones recientes · Revista ATLOB
                      </p>
                    </div>
                    <h2
                      id="home-revista-heading"
                      className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#08243E]"
                    >
                      Casos prácticos y criterio{' '}
                      <span className="font-editorial text-[#1E6B9E] text-[1.08em]">
                        normativo.
                      </span>
                    </h2>
                  </div>

                  <a
                    href={buildRouteHref('/revista')}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('/revista');
                    }}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#0B2B4C] hover:text-[#1E6B9E] transition-colors whitespace-nowrap"
                  >
                    <span>Explorar toda la revista</span>
                    <ArrowUpRight className="w-4 h-4 text-[#E5A924]" aria-hidden="true" />
                  </a>
                </div>

                <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-7">
                  {REVISTA_ARTICLES.slice(0, 3).map((article) => {
                    const articleRoute = buildRevistaArticlePath(article.slug);
                    return (
                      <article
                        key={article.slug}
                        className="group bg-white rounded-2xl overflow-hidden shadow-[0_10px_28px_rgba(11,43,76,0.05)] hover:shadow-[0_22px_50px_rgba(11,43,76,0.09)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                      >
                        <div>
                          <a
                            href={buildRouteHref(articleRoute)}
                            onClick={(e) => {
                              e.preventDefault();
                              navigateTo(articleRoute);
                            }}
                            className="block aspect-[16/10] overflow-hidden"
                          >
                            <EditorialImage
                              src={article.coverImage}
                              alt={article.title}
                              className="w-full h-full"
                              imgClassName="transition-transform duration-500 ease-out group-hover:scale-105"
                              overlayClassName="bg-gradient-to-t from-[#08243E]/40 via-transparent to-transparent"
                            />
                          </a>

                          <div className="p-6">
                            <div className="flex items-center gap-2 text-xs text-[#475569]">
                              <span className="font-semibold text-[#1E6B9E]">
                                {article.category}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono tabular-nums">{article.publishedAt}</span>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono tabular-nums">
                                {article.readMinutes} min
                              </span>
                            </div>

                            <h3 className="mt-2.5 text-base sm:text-lg font-bold text-[#08243E] leading-snug group-hover:text-[#1E6B9E] transition-colors">
                              <a
                                href={buildRouteHref(articleRoute)}
                                onClick={(e) => {
                                  e.preventDefault();
                                  navigateTo(articleRoute);
                                }}
                              >
                                {article.title}
                              </a>
                            </h3>

                            <p className="mt-2 font-mono text-[11px] text-[#475569]">
                              {article.legalBasis}
                            </p>
                          </div>
                        </div>

                        <div className="px-6 pb-5 pt-3 border-t border-[#0B2B4C]/8 flex items-center justify-between text-xs font-bold text-[#0B2B4C]">
                          <span>Caso práctico + PCGE</span>
                          <a
                            href={buildRouteHref(articleRoute)}
                            onClick={(e) => {
                              e.preventDefault();
                              navigateTo(articleRoute);
                            }}
                            className="inline-flex items-center gap-1 group-hover:text-[#1E6B9E]"
                          >
                            <span>Leer</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#E5A924]" aria-hidden="true" />
                          </a>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </section>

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
              className="fixed top-20 right-5 z-40 pointer-events-none flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 border border-[#0B2B4C]/12 shadow-sm print:hidden"
            >
              <AtlobColorIsotipo className="w-4 h-4" decorative />
              <span className="text-[11px] font-mono text-[#0B2B4C]">Cargando</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Independent Route Views with Instant Initial Paint & Fast Cross-Fade (150ms) */}
        <main className="flex-1 pt-[72px] print:pt-0">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentRoute}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <Suspense
                fallback={
                  <div
                    className="min-h-[60vh] flex items-center justify-center bg-white"
                    aria-busy="true"
                  >
                    <AtlobColorIsotipo className="w-7 h-7 animate-pulse" decorative />
                  </div>
                }
              >
                {renderRouteContent()}
              </Suspense>
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={navigateTo} />
        <CookieBanner onNavigate={navigateTo} />
      </div>
    </MotionConfig>
  );
}
