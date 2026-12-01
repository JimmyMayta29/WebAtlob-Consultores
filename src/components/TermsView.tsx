import { ArrowLeft, FileText } from 'lucide-react';
import { LEGAL_ENTITY, TERMS_SECTIONS, WHATSAPP_DISPLAY } from '../data/atlobData';
import { buildGeneralOrientationUrl } from '../utils/atlobLogic';

interface TermsViewProps {
  onBackHome: () => void;
}

export function TermsView({ onBackHome }: TermsViewProps) {
  return (
    <section className="min-h-[calc(100svh-4rem)] bg-[#F2F7FB] py-14 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E6B9E] hover:text-[#08243E] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Volver a ATLOB Consultores</span>
        </button>

        <article className="mt-6 bg-white rounded-3xl shadow-[0_18px_50px_rgba(11,43,76,0.06)] p-7 sm:p-11">
          <div className="flex items-center gap-3 mb-4">
            <FileText className="w-5 h-5 text-[#1E6B9E]" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-[0.14em] text-[#1E6B9E] uppercase">
              Marco Contractual y Transparencia · Perú
            </p>
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#08243E]">
            Términos y Condiciones del Servicio
          </h1>

          <p className="mt-3 text-xs sm:text-sm text-[#475569]">
            {LEGAL_ENTITY.tradeName} · RUC {LEGAL_ENTITY.ruc} · {LEGAL_ENTITY.city} · Vigencia 2026
          </p>

          <div className="mt-8 space-y-7 border-t border-[#0B2B4C]/10 pt-8">
            {TERMS_SECTIONS.map((section) => (
              <section key={section.title}>
                <h2 className="text-lg font-bold text-[#08243E]">{section.title}</h2>
                <p className="mt-2 text-sm sm:text-base text-[#334155] leading-relaxed">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-10 rounded-2xl bg-[#FEF8E7] p-5 text-xs sm:text-sm text-[#08243E] leading-relaxed">
            <strong className="font-semibold">Consultas sobre alcances o propuestas:</strong>{' '}
            Escríbenos directamente a{' '}
            <span className="font-mono font-semibold">{LEGAL_ENTITY.email}</span> o por WhatsApp
            corporativo al{' '}
            <a
              href={buildGeneralOrientationUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono font-semibold text-[#1E6B9E] underline underline-offset-2"
            >
              {WHATSAPP_DISPLAY}
            </a>
            .
          </div>
        </article>
      </div>
    </section>
  );
}
