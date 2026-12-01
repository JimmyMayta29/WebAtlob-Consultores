import { ArrowUpRight, BookOpen, Briefcase, Home } from 'lucide-react';
import { AtlobColorIsotipo } from './AtlobLogo';
import { buildRouteHref, type AtlobRoute } from '../utils/routes';

interface NotFoundViewProps {
  onNavigate: (route: AtlobRoute) => void;
}

export function NotFoundView({ onNavigate }: NotFoundViewProps) {
  return (
    <section
      data-testid="not-found-view"
      className="min-h-[calc(100svh-5rem)] bg-[#F2F7FB] py-16 sm:py-24 flex items-center"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-white rounded-3xl p-8 sm:p-14 shadow-[0_20px_55px_rgba(11,43,76,0.06)] space-y-6">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-[#F2F7FB] mx-auto">
            <AtlobColorIsotipo className="w-14 h-14" />
          </div>

          <div className="space-y-2">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#1E6B9E]">
              ERROR 404 · RUTA NO ENCONTRADA
            </p>
            <h1 className="text-2xl sm:text-4xl font-bold text-[#08243E] tracking-tight">
              La página que buscas no está disponible
            </h1>
            <p className="text-sm sm:text-base text-[#334155] max-w-xl mx-auto leading-relaxed">
              Es posible que el enlace haya cambiado o que la dirección escrita no exista. Explora
              nuestras secciones principales a continuación:
            </p>
          </div>

          <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
            <a
              href={buildRouteHref('/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#0B2B4C] text-white hover:bg-[#1E6B9E] px-6 py-3 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <Home className="w-4 h-4 text-[#E5A924]" aria-hidden="true" />
              <span>Ir a Inicio</span>
            </a>

            <a
              href={buildRouteHref('/servicios')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/servicios');
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#F2F7FB] text-[#08243E] hover:bg-[#E2EDF7] px-6 py-3 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <Briefcase className="w-4 h-4 text-[#1E6B9E]" aria-hidden="true" />
              <span>Servicios</span>
            </a>

            <a
              href={buildRouteHref('/revista')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/revista');
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#F2F7FB] text-[#08243E] hover:bg-[#E2EDF7] px-6 py-3 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <BookOpen className="w-4 h-4 text-[#1E6B9E]" aria-hidden="true" />
              <span>Revista ATLOB</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#E5A924]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
