import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { AtlobHorizontalLogo, AtlobVerticalLogo } from './AtlobLogo';
import { OfficialWhatsAppIcon } from './SocialIcons';
import { buildGeneralOrientationUrl } from '../utils/atlobLogic';
import { buildRouteHref, NAV_ROUTES, type AtlobRoute } from '../utils/routes';

interface NavbarProps {
  currentRoute: AtlobRoute;
  onNavigate: (route: AtlobRoute) => void;
}

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleRouteClick = (route: AtlobRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  const whatsappUrl = buildGeneralOrientationUrl();

  return (
    <>
      <header
        data-scrolled={scrolled ? 'true' : 'false'}
        className={`fixed top-0 inset-x-0 z-50 bg-white/97 backdrop-blur-md border-b border-[#0B2B4C]/8 transition-shadow duration-300 ease-out print:hidden ${
          scrolled ? 'shadow-[0_12px_34px_rgba(11,43,76,0.08)]' : 'shadow-none'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-6">
          {/* Zone 1: Clean Horizontal Institutional Brand Logo (uncropped, balanced proportions) */}
          <a
            href={buildRouteHref('/')}
            onClick={(e) => {
              e.preventDefault();
              handleRouteClick('/');
            }}
            aria-label="ATLOB Consultores — Ir al inicio"
            className="flex items-center py-1 whitespace-nowrap shrink-0 focus-visible:outline-[#1E6B9E]"
          >
            <AtlobHorizontalLogo className="h-14 sm:h-[64px] w-auto max-w-[230px]" />
          </a>

          {/* Zone 2: Center Capsule Navigation Pill Container (Desktop) */}
          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-1 rounded-full bg-[#F2F7FB]/90 p-1"
          >
            {NAV_ROUTES.map((route) => {
              const isActive =
                currentRoute === route.path ||
                (route.path === '/revista' && currentRoute.startsWith('/revista/'));
              return (
                <a
                  key={route.path}
                  href={buildRouteHref(route.path)}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleRouteClick(route.path);
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#0B2B4C] text-white font-semibold'
                      : 'text-[#334155] hover:text-[#0B2B4C] hover:bg-white/75'
                  }`}
                >
                  {route.navLabel}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary Pill CTA ("Solicitar Diagnóstico") + Mobile Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handleRouteClick('/diagnosticos')}
              className="hidden sm:inline-flex items-center gap-2.5 rounded-full bg-[#0B2B4C] text-white hover:bg-[#1E6B9E] transition-colors duration-200 pl-4 pr-1.5 py-1.5 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Solicitar Diagnóstico</span>
              <span
                className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#E5A924] text-[#08243E]"
                aria-hidden="true"
              >
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-[#0B2B4C] hover:bg-[#F2F7FB] transition-colors cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Clean Accessible Mobile Navigation Drawer with Vertical Logo */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              id="mobile-nav-drawer"
              aria-label="Navegación móvil"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden bg-white border-t border-[#0B2B4C]/10 border-b-2 border-b-[#E5A924] px-5 pt-5 pb-6 shadow-[0_24px_48px_rgba(8,36,62,0.18)]"
            >
              <div className="flex justify-center pb-4 mb-4 border-b border-[#0B2B4C]/10">
                <AtlobVerticalLogo className="h-20 w-auto" />
              </div>

              <div className="flex flex-col space-y-1">
                {NAV_ROUTES.map((route) => {
                  const isActive =
                    currentRoute === route.path ||
                    (route.path === '/revista' && currentRoute.startsWith('/revista/'));
                  return (
                    <a
                      key={route.path}
                      href={buildRouteHref(route.path)}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        handleRouteClick(route.path);
                      }}
                      className={`py-3 px-4 rounded-full text-base font-medium transition-colors flex items-center justify-between ${
                        isActive
                          ? 'bg-[#0B2B4C] text-white font-semibold'
                          : 'text-[#334155] hover:bg-[#F2F7FB] hover:text-[#0B2B4C]'
                      }`}
                    >
                      <span>{route.navLabel}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#E5A924]" aria-hidden="true" />
                      )}
                    </a>
                  );
                })}
              </div>

              <div className="mt-5 pt-4 border-t border-[#0B2B4C]/10 space-y-2.5">
                <button
                  type="button"
                  onClick={() => handleRouteClick('/diagnosticos')}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold bg-[#0B2B4C] text-white hover:bg-[#1E6B9E] transition-colors cursor-pointer"
                >
                  <span>Solicitar Diagnóstico</span>
                  <ArrowUpRight className="w-4 h-4 text-[#E5A924]" aria-hidden="true" />
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold border border-[#0B2B4C]/20 text-[#0B2B4C] hover:bg-[#F2F7FB] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#1E6B9E]" aria-hidden="true" />
                  <span>Orientación Inicial Gratuita</span>
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Always-visible official WhatsApp green (#25D366) floating CTA */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escríbenos por WhatsApp"
        data-testid="floating-whatsapp-cta"
        className="group fixed bottom-5 right-5 z-40 inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white ring-4 ring-[#25D366]/20 shadow-[0_12px_30px_rgba(37,211,102,0.42)] hover:scale-105 transition-all duration-200 focus-visible:outline-[#25D366]"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/35 animate-ping [animation-duration:3.2s]"
        />
        <OfficialWhatsAppIcon className="relative z-10 w-7 h-7 text-white" />
        <span className="pointer-events-none hidden sm:block absolute right-16 px-3.5 py-1.5 rounded-full bg-[#08243E] text-white text-xs font-semibold whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-lg">
          Escríbenos por WhatsApp
        </span>
      </a>
    </>
  );
}
