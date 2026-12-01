import { useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  getStoredCookieConsent,
  initAnalyticsIfConsented,
  saveCookieConsent,
  type CookieConsentLevel,
} from '../utils/analytics';
import { buildRouteHref, type AtlobRoute } from '../utils/routes';

interface CookieBannerProps {
  onNavigate: (route: AtlobRoute) => void;
}

export function CookieBanner({ onNavigate }: CookieBannerProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const existing = getStoredCookieConsent();
    if (existing) {
      initAnalyticsIfConsented(existing.level);
      setVisible(false);
    } else {
      setVisible(true);
    }
  }, []);

  const handleSelect = (level: CookieConsentLevel) => {
    saveCookieConsent(level);
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          role="region"
          aria-label="Preferencias de cookies y privacidad"
          data-testid="cookie-consent-banner"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 14 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-3.5 left-3.5 right-20 sm:bottom-5 sm:left-5 sm:right-auto sm:max-w-sm z-40 rounded-2xl bg-[#08243E]/96 backdrop-blur-md text-white p-3.5 sm:p-4 shadow-[0_18px_45px_rgba(8,36,62,0.3)] print:hidden"
        >
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#E5A924] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-2 text-[11px] sm:text-xs leading-snug text-slate-200">
              <p className="font-semibold text-white">
                Cookies y Privacidad (D.S. N.° 016-2024-JUS)
              </p>
              <p>
                Usamos cookies esenciales y analítica opcional bajo tu consentimiento. Ver{' '}
                <a
                  href={buildRouteHref('/politica-de-privacidad')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/politica-de-privacidad');
                  }}
                  className="text-[#E5A924] font-semibold underline underline-offset-2 hover:text-[#F0BC44]"
                >
                  Política de Privacidad
                </a>
                .
              </p>
              <div className="pt-0.5 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleSelect('all')}
                  data-testid="cookie-accept-all"
                  className="rounded-full bg-[#E5A924] text-[#08243E] hover:bg-[#F0BC44] px-3.5 py-1.5 text-[11px] sm:text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  Aceptar todas
                </button>
                <button
                  type="button"
                  onClick={() => handleSelect('essential')}
                  data-testid="cookie-essential-only"
                  className="rounded-full bg-white/12 text-white hover:bg-white/20 px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  Solo esenciales
                </button>
              </div>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
