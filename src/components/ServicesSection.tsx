import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SERVICES_CATALOG } from '../data/atlobData';

interface ServicesSectionProps {
  onRequestQuoteForNeed: (needId: string) => void;
}

const SERVICE_TO_NEED_MAP: Record<string, string> = {
  'contabilidad-tributacion': 'contabilidad',
  'planillas-laboral': 'planillas',
  'fiscalizaciones-descargos': 'regularizacion',
  'regularizaciones-anteriores': 'regularizacion',
  'auditoria-revision-interna': 'finanzas',
  'finanzas-gerencia': 'finanzas',
};

export function ServicesSection({ onRequestQuoteForNeed }: ServicesSectionProps) {
  const [activeTab, setActiveTab] = useState<'recurrentes' | 'especializados'>('recurrentes');
  const visibleServices = SERVICES_CATALOG.filter((item) => item.category === activeTab);

  return (
    <section id="servicios" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Segmented Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[2px] w-8 bg-[#E5A924]" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.14em] text-[#1E6B9E] uppercase">
                Portafolio de Servicios
              </p>
            </div>
            <h1 className="text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold leading-[1.14] tracking-[-0.02em] text-[#08243E]">
              Soluciones estructuradas según la etapa operativa de tu empresa.
            </h1>
          </div>

          <div
            role="tablist"
            aria-label="Categorías de servicios ATLOB"
            className="grid grid-cols-2 sm:inline-flex items-center gap-1 p-1 rounded-lg bg-[#F2F7FB] border border-[#0B2B4C]/12 w-full sm:w-auto"
          >
            <button
              type="button"
              role="tab"
              id="tab-recurrentes"
              aria-selected={activeTab === 'recurrentes'}
              aria-controls="panel-servicios"
              onClick={() => setActiveTab('recurrentes')}
              className={`relative px-3 sm:px-5 py-2.5 rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap text-center cursor-pointer ${
                activeTab === 'recurrentes'
                  ? 'bg-[#0B2B4C] text-white'
                  : 'text-[#334155] hover:text-[#08243E]'
              }`}
            >
              Servicios Recurrentes
            </button>
            <button
              type="button"
              role="tab"
              id="tab-especializados"
              aria-selected={activeTab === 'especializados'}
              aria-controls="panel-servicios"
              onClick={() => setActiveTab('especializados')}
              className={`relative px-3 sm:px-5 py-2.5 rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap text-center cursor-pointer ${
                activeTab === 'especializados'
                  ? 'bg-[#0B2B4C] text-white'
                  : 'text-[#334155] hover:text-[#08243E]'
              }`}
            >
              Servicios Especializados
            </button>
          </div>
        </div>

        {/* Bento Grid Panel — Light Executive Palette */}
        <div
          id="panel-servicios"
          role="tabpanel"
          aria-labelledby={activeTab === 'recurrentes' ? 'tab-recurrentes' : 'tab-especializados'}
          className="mt-12"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className={
                activeTab === 'recurrentes'
                  ? 'grid grid-cols-1 lg:grid-cols-12 gap-6'
                  : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6'
              }
            >
              {visibleServices.map((service) => {
                const spanClass =
                  activeTab === 'recurrentes'
                    ? service.id === 'contabilidad-tributacion'
                      ? 'lg:col-span-7'
                      : 'lg:col-span-5'
                    : service.featured
                      ? 'lg:col-span-7'
                      : 'lg:col-span-5';

                const isHighlighted =
                  activeTab === 'recurrentes' && service.id === 'contabilidad-tributacion';

                return (
                  <article
                    key={service.id}
                    className={`${spanClass} group flex flex-col justify-between rounded-xl p-7 sm:p-8 transition-all duration-200 hover:-translate-y-0.5 ${
                      isHighlighted
                        ? 'bg-white text-[#08243E] border-2 border-[#123A5E] shadow-[0_14px_32px_rgba(18,58,94,0.08)]'
                        : 'bg-[#F2F7FB] text-[#08243E] border border-[#0B2B4C]/10 hover:border-[#1E6B9E]/45'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#0B2B4C]/10">
                        <span className="font-mono text-xs font-semibold tabular-nums text-[#1E6B9E]">
                          {service.number}. {activeTab === 'recurrentes' ? 'Recurrente' : 'Especializado'}
                        </span>
                        <span className="text-xs text-[#475569]">{service.deliverableTag}</span>
                      </div>

                      <h2 className="mt-5 text-xl sm:text-2xl font-bold tracking-tight text-[#08243E]">
                        {service.title}
                      </h2>

                      <p className="mt-2 text-xs sm:text-sm font-medium text-[#1E6B9E]">
                        {service.subtitle}
                      </p>

                      <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#334155]">
                        {service.description}
                      </p>

                      <ul className="mt-6 space-y-2.5 text-sm">
                        {service.scopePoints.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <Check
                              className="w-4 h-4 mt-0.5 shrink-0 text-[#1E6B9E]"
                              aria-hidden="true"
                            />
                            <span className="text-[#334155]">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 pt-5 border-t border-[#0B2B4C]/10 flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() =>
                          onRequestQuoteForNeed(SERVICE_TO_NEED_MAP[service.id] ?? 'contabilidad')
                        }
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B2B4C] hover:text-[#1E6B9E] transition-colors cursor-pointer"
                      >
                        <span>Pre-cotizar este servicio</span>
                        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </button>
                      <span className="h-[2px] w-10 bg-[#E5A924]" aria-hidden="true" />
                    </div>
                  </article>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
