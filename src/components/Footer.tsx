import { BookOpenCheck } from 'lucide-react';
import { AtlobMarkSvg } from './AtlobLogo';
import { SocialBrandIcon } from './SocialIcons';
import { LEGAL_ENTITY, SOCIAL_LINKS, WHATSAPP_DISPLAY } from '../data/atlobData';
import { buildGeneralOrientationUrl } from '../utils/atlobLogic';
import { buildRouteHref, NAV_ROUTES, type AtlobRoute } from '../utils/routes';

interface FooterProps {
  onNavigate: (route: AtlobRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const whatsappUrl = buildGeneralOrientationUrl();

  return (
    <footer className="bg-[#08243E] text-white border-t border-white/10 print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand with White Isotipo, Legal Entity Identification, Coverage & Official Social Links */}
          <div className="md:col-span-5 space-y-4">
            <a
              href={buildRouteHref('/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-3 text-white font-bold text-lg tracking-tight"
            >
              <AtlobMarkSvg className="w-8 h-8 shrink-0" variant="white" />
              <span>{LEGAL_ENTITY.tradeName}</span>
            </a>

            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              Estudio contable, tributario, laboral y de gestión empresarial orientado a personas
              naturales con negocio, MYPE y empresas que exigen orden y trazabilidad.
            </p>

            {/* Legal Entity Provider Identification (INDECOPI Ley N.° 29571) */}
            <div className="pt-1 space-y-1 text-xs sm:text-sm text-slate-300">
              <p className="font-mono text-xs text-slate-200 tabular-nums">
                Razón Social: <span className="font-sans font-medium">{LEGAL_ENTITY.legalName}</span>{' '}
                · RUC: <span className="text-[#E5A924] font-semibold">{LEGAL_ENTITY.ruc}</span>
              </p>
              <p className="text-white font-medium">
                Huancayo – Perú{' '}
                <span className="text-[#E5A924] mx-1" aria-hidden="true">
                  ·
                </span>{' '}
                Atención presencial coordinada y remota a todo el Perú
              </p>
              <p className="font-mono text-xs text-slate-300 tabular-nums">
                WhatsApp:{' '}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#E5A924] hover:underline"
                >
                  {WHATSAPP_DISPLAY}
                </a>{' '}
                · Correo: {LEGAL_ENTITY.email}
              </p>
              <p className="text-xs text-slate-400">
                Horario: Lunes a Viernes 9:00 – 18:00 h · Sábados 9:00 – 13:00 h
              </p>
            </div>

            <div
              data-testid="footer-social-links"
              className="pt-2 flex items-center gap-2.5"
              aria-label="Redes sociales oficiales de ATLOB Consultores"
            >
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.name} oficial de ATLOB Consultores`}
                  title={`${social.name} · ${social.handle}`}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10 text-slate-200 hover:bg-[#E5A924] hover:text-[#08243E] transition-colors"
                >
                  <SocialBrandIcon network={social.id} className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Independent Route Quick Links */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-[#E5A924] uppercase">
              Navegación
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {NAV_ROUTES.map((route) => (
                <li key={route.path}>
                  <a
                    href={buildRouteHref(route.path)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(route.path);
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {route.navLabel}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Confidentiality, Legal Links & Official Virtual Complaints Book Notice */}
          <div className="md:col-span-4 space-y-4">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-[#E5A924] uppercase">
              Cumplimiento Legal y Transparencia
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              ATLOB Consultores opera bajo acuerdos de servicio escritos y confidencialidad
              profesional. Nunca solicitamos tu Clave SOL principal; trabajamos exclusivamente con
              usuarios secundarios autorizados.
            </p>

            {/* Official Notice: Virtual Complaints Book (INDECOPI Ley N.° 29571) */}
            <div className="pt-1">
              <a
                href={buildRouteHref('/libro-de-reclamaciones')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/libro-de-reclamaciones');
                }}
                data-testid="footer-complaints-book-link"
                className="group inline-flex items-center gap-3 rounded-2xl bg-white/10 hover:bg-white/16 px-4 py-3 transition-colors"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#E5A924] text-[#08243E] shrink-0">
                  <BookOpenCheck className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-xs sm:text-sm font-bold text-white group-hover:text-[#E5A924] transition-colors">
                    Libro de Reclamaciones Virtual
                  </span>
                  <span className="block font-mono text-[11px] text-slate-300">
                    Ley N.° 29571 · INDECOPI Perú
                  </span>
                </div>
              </a>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm">
              <a
                href={buildRouteHref('/terminos-y-condiciones')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/terminos-y-condiciones');
                }}
                className="font-semibold text-slate-200 hover:text-[#E5A924] underline underline-offset-4 transition-colors"
              >
                Términos y Condiciones
              </a>
              <a
                href={buildRouteHref('/politica-de-privacidad')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/politica-de-privacidad');
                }}
                className="font-semibold text-[#E5A924] hover:text-[#F0BC44] underline underline-offset-4 transition-colors"
              >
                Política de Privacidad (D.S. 016-2024-JUS)
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {LEGAL_ENTITY.tradeName} · RUC {LEGAL_ENTITY.ruc}. Todos
            los derechos reservados.
          </p>
          <p>Contabilidad · Tributación · Laboral · Gestión Empresarial · Perú</p>
        </div>
      </div>
    </footer>
  );
}
