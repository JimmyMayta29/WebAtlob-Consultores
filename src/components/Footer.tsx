import { AtlobMarkSvg } from './AtlobLogo';
import { SocialBrandIcon } from './SocialIcons';
import { SOCIAL_LINKS, WHATSAPP_DISPLAY } from '../data/atlobData';
import { buildGeneralOrientationUrl } from '../utils/atlobLogic';
import { NAV_ROUTES, type AtlobRoute } from '../utils/routes';

interface FooterProps {
  onNavigate: (route: AtlobRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const whatsappUrl = buildGeneralOrientationUrl();

  return (
    <footer className="bg-[#08243E] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand with White Isotipo, Coverage & Official Social Links */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-3 text-white font-bold text-lg tracking-tight"
            >
              <AtlobMarkSvg className="w-8 h-8 shrink-0" variant="white" />
              <span>ATLOB Consultores</span>
            </a>

            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              Estudio contable, tributario, laboral y de gestión empresarial orientado a personas naturales con negocio, MYPE y empresas que exigen orden y trazabilidad.
            </p>

            <div className="pt-1 space-y-1 text-xs sm:text-sm text-slate-300">
              <p className="text-white font-medium">
                Huancayo <span className="text-[#E5A924] mx-1" aria-hidden="true">·</span> Atención presencial coordinada y remota a todo el Perú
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
                </a>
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
                    href={route.path}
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

          {/* Confidentiality & Scope Transparency Notice */}
          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-[#E5A924] uppercase">
              Confidencialidad y transparencia de alcances
            </h2>
            <p className="mt-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
              ATLOB Consultores opera bajo acuerdos de servicio escritos y confidencialidad profesional. Nunca solicitamos tu Clave SOL principal; trabajamos exclusivamente con usuarios secundarios autorizados.
            </p>
            <p className="mt-3 text-xs text-slate-400 leading-relaxed">
              Los diagnósticos constituyen revisiones técnicas preliminares acotadas y no reemplazan una auditoría integral ni incluyen representación o rectificaciones salvo contratación expresa.
            </p>
            <div className="mt-4">
              <a
                href="/politica-de-privacidad"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/politica-de-privacidad');
                }}
                className="text-xs sm:text-sm font-semibold text-[#E5A924] hover:text-[#F0BC44] underline underline-offset-4"
              >
                Política de Privacidad (Ley N.° 29733)
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} ATLOB Consultores. Todos los derechos reservados.</p>
          <p>Contabilidad · Tributación · Laboral · Gestión Empresarial · Perú</p>
        </div>
      </div>
    </footer>
  );
}
