import { useEffect, useRef, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AtlobHorizontalLogo,
  AtlobMarkSvg,
  AtlobVerticalLogo,
} from './AtlobLogo';
import { buildGeneralOrientationUrl } from '../utils/atlobLogic';
import { NAV_ROUTES, type AtlobRoute } from '../utils/routes';

interface NavbarProps {
  currentRoute: AtlobRoute;
  onNavigate: (route: AtlobRoute) => void;
}

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 40);

      if (mobileOpen) {
        setHidden(false);
        lastScrollY.current = currentY;
        return;
      }

      const delta = currentY - lastScrollY.current;
      if (currentY > 220 && delta > 8) {
        setHidden(true);
      } else if (delta < -6 || currentY <= 120) {
        setHidden(false);
      }
      lastScrollY.current = currentY;
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileOpen]);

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
        data-hidden={hidden ? 'true' : 'false'}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ease-out ${
          hidden ? '-translate-y-full' : 'translate-y-0'
        } ${
          scrolled
            ? 'bg-[#123A5E]/96 backdrop-blur-md border-b border-white/15 shadow-[0_10px_28px_rgba(8,36,62,0.22)]'
            : 'bg-white/96 backdrop-blur-md border-b border-[#0B2B4C]/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Logo (Horizontal Logo on light normal state; White Isotipo on scrolled #123A5E state) */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleRouteClick('/');
            }}
            aria-label="ATLOB Consultores — Ir al inicio"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-[#1E6B9E]"
          >
            {scrolled ? (
              <span className="inline-flex items-center gap-2.5 text-white font-bold text-base sm:text-lg tracking-tight">
                <AtlobMarkSvg className="w-7 h-7 shrink-0" variant="white" />
                <span>ATLOB Consultores</span>
              </span>
            ) : (
              <AtlobHorizontalLogo className="h-10 w-[164px]" />
            )}
          </a>

          {/* Zone 2: 6 Route Navigation Links */}
          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-6 text-sm font-medium"
          >
            {NAV_ROUTES.map((route) => {
              const isActive = currentRoute === route.path;
              return (
                <a
                  key={route.path}
                  href={route.path}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleRouteClick(route.path);
                  }}
                  className={`relative py-1.5 transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-[#E5A924] after:origin-left after:transition-transform after:duration-200 ${
                    scrolled
                      ? isActive
                        ? 'text-white font-semibold after:scale-x-100'
                        : 'text-slate-200 hover:text-white after:scale-x-0 hover:after:scale-x-100'
                      : isActive
                        ? 'text-[#0B2B4C] font-semibold after:scale-x-100'
                        : 'text-[#334155] hover:text-[#0B2B4C] after:scale-x-0 hover:after:scale-x-100'
                  }`}
                >
                  {route.navLabel}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                scrolled
                  ? 'bg-[#E5A924] text-[#08243E] hover:bg-[#F0BC44]'
                  : 'bg-[#0B2B4C] text-white hover:bg-[#123A5E]'
              }`}
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Orientación WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
              className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg transition-colors cursor-pointer ${
                scrolled
                  ? 'text-white hover:bg-white/10'
                  : 'text-[#0B2B4C] hover:bg-[#F2F7FB]'
              }`}
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Animated Mobile Navigation Drawer with Official Vertical Logo */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              id="mobile-nav-drawer"
              aria-label="Navegación móvil"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden bg-white border-t border-[#0B2B4C]/10 border-b-2 border-b-[#E5A924] px-5 pt-5 pb-6 shadow-[0_24px_48px_rgba(8,36,62,0.22)]"
            >
              <div className="flex justify-center pb-4 mb-4 border-b border-[#0B2B4C]/10">
                <AtlobVerticalLogo className="h-20 w-auto" />
              </div>

              <div className="flex flex-col space-y-1">
                {NAV_ROUTES.map((route) => {
                  const isActive = currentRoute === route.path;
                  return (
                    <a
                      key={route.path}
                      href={route.path}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        handleRouteClick(route.path);
                      }}
                      className={`py-3 px-3.5 rounded-lg text-base font-medium transition-colors flex items-center justify-between ${
                        isActive
                          ? 'bg-[#F2F7FB] text-[#0B2B4C] font-semibold'
                          : 'text-[#334155] hover:bg-[#F2F7FB] hover:text-[#0B2B4C]'
                      }`}
                    >
                      <span>{route.navLabel}</span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-[#1E6B9E]" aria-hidden="true" />
                      )}
                    </a>
                  );
                })}
              </div>

              <div className="mt-4 pt-4 border-t border-[#0B2B4C]/10">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold bg-[#0B2B4C] text-white hover:bg-[#123A5E] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#E5A924]" aria-hidden="true" />
                  <span>Orientación Inicial Gratuita</span>
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Always-visible discreet floating WhatsApp CTA (independent of navbar auto-hide state) */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir por WhatsApp a ATLOB Consultores"
        data-testid="floating-whatsapp-cta"
        className="group fixed bottom-5 right-5 z-40 inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#08243E] text-[#E5A924] border border-[#E5A924]/80 shadow-[0_10px_26px_rgba(8,36,62,0.34)] hover:bg-[#E5A924] hover:text-[#08243E] transition-all duration-200 focus-visible:outline-[#E5A924]"
      >
        <MessageCircle className="w-5 h-5" aria-hidden="true" />
        <span className="pointer-events-none hidden sm:block absolute right-14 px-3 py-1.5 rounded-md bg-[#08243E] text-white border border-white/15 text-xs font-semibold whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-lg">
          WhatsApp Directo · +51 940 781 298
        </span>
      </a>
    </>
  );
}
