import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SERVICES_CATALOG } from '../data/atlobData';
import { EDITORIAL_PHOTOS, EditorialImage } from './EditorialImage';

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

const SERVICE_MEDIA_MAP: Record<string, { src: string; alt: string }> = {
  'contabilidad-tributacion': {
    src: EDITORIAL_PHOTOS.accountingDesk,
    alt: 'Escritorio financiero moderno con expedientes contables y tablero analítico',
  },
  'planillas-laboral': {
    src: EDITORIAL_PHOTOS.boardroomAdvisory,
    alt: 'Directorio ejecutivo revisando documentación laboral y planillas',
  },
  'fiscalizaciones-descargos': {
    src: EDITORIAL_PHOTOS.financialArchitecture,
    alt: 'Arquitectura corporativa contemporánea representando respaldo institucional',
  },
  'regularizaciones-anteriores': {
    src: EDITORIAL_PHOTOS.auditAnalysis,
    alt: 'Análisis financiero y regularización técnica de periodos contables',
  },
  'auditoria-revision-interna': {
    src: EDITORIAL_PHOTOS.accountingDesk,
    alt: 'Revisión interna y control documental de circuitos financieros',
  },
  'finanzas-gerencia': {
    src: EDITORIAL_PHOTOS.executiveStrategy,
    alt: 'Oficina gerencial moderna orientada a estrategia financiera',
  },
};

export function ServicesSection({ onRequestQuoteForNeed }: ServicesSectionProps) {
  const [activeTab, setActiveTab] = useState<'recurrentes' | 'especializados'>('recurrentes');
  const visibleServices = SERVICES_CATALOG.filter((item) => item.category === activeTab);

  return (
    <section id="servicios" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Clean Borderless Segmented Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[2px] w-8 bg-[#E5A924]" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.14em] text-[#1E6B9E] uppercase">
                Portafolio de Servicios
              </p>
            </div>
            <h1 className="text-[clamp(1.9rem,3.3vw,2.85rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#08243E]">
              Soluciones estructuradas según la etapa{' '}
              <span className="font-editorial text-[#1E6B9E] text-[1.08em]">operativa</span> de tu
              empresa.
            </h1>
          </div>

          <div
            role="tablist"
            aria-label="Categorías de servicios ATLOB"
            className="grid grid-cols-2 sm:inline-flex items-center gap-1 p-1 rounded-full bg-[#F2F7FB] w-full sm:w-auto"
          >
            <button
              type="button"
              role="tab"
              id="tab-recurrentes"
              aria-selected={activeTab === 'recurrentes'}
              aria-controls="panel-servicios"
              onClick={() => setActiveTab('recurrentes')}
              className={`relative px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap text-center cursor-pointer ${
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
              className={`relative px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap text-center cursor-pointer ${
                activeTab === 'especializados'
                  ? 'bg-[#0B2B4C] text-white'
                  : 'text-[#334155] hover:text-[#08243E]'
              }`}
            >
              Servicios Especializados
            </button>
          </div>
        </motion.div>

        {/* Photographic Editorial Showcase Grid (Zero Heavy Borders) */}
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
                  ? 'grid grid-cols-1 lg:grid-cols-2 gap-8'
                  : 'grid grid-cols-1 md:grid-cols-2 gap-8'
              }
            >
              {visibleServices.map((service, index) => {
                const media = SERVICE_MEDIA_MAP[service.id] ?? {
                  src: EDITORIAL_PHOTOS.financialArchitecture,
                  alt: service.title,
                };
                const concisePoints = service.scopePoints.slice(0, 3);

                return (
                  <motion.article
                    key={service.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.38,
                      delay: index * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group relative flex flex-col justify-between rounded-2xl overflow-hidden bg-[#F2F7FB]/60 hover:bg-white transition-all duration-300 hover:shadow-[0_24px_60px_rgba(11,43,76,0.09)] hover:-translate-y-1"
                  >
                    <div>
                      {/* Corporate Editorial Photo Header */}
                      <div className="relative aspect-[16/9] w-full overflow-hidden">
                        <EditorialImage
                          src={media.src}
                          alt={media.alt}
                          className="w-full h-full"
                          imgClassName="group-hover:scale-105 transition-transform duration-700 ease-out"
                          overlayClassName="bg-[#0B2B4C]/15 group-hover:bg-[#0B2B4C]/8 transition-colors duration-500"
                        />
                        <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-[11px] font-mono text-white drop-shadow-sm">
                          <span className="tabular-nums font-semibold tracking-wider">
                            {service.number}.{' '}
                            {activeTab === 'recurrentes' ? 'RECURRENTE' : 'ESPECIALIZADO'}
                          </span>
                          <span className="opacity-90">{service.deliverableTag}</span>
                        </div>
                      </div>

                      {/* Concise Editorial Copy */}
                      <div className="p-7 sm:p-8">
                        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#08243E]">
                          {service.title}
                        </h2>

                        <p className="mt-1.5 text-xs sm:text-sm font-medium text-[#1E6B9E]">
                          {service.subtitle}
                        </p>

                        <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#334155]">
                          {service.description}
                        </p>

                        <ul className="mt-6 pt-5 border-t border-[#0B2B4C]/8 space-y-2.5 text-sm">
                          {concisePoints.map((point) => (
                            <li key={point} className="flex items-start gap-2.5">
                              <Check
                                className="w-4 h-4 mt-0.5 shrink-0 text-[#1E6B9E]"
                                aria-hidden="true"
                              />
                              <span className="text-[#334155] leading-snug">{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Clean Footer CTA + Animated Expanding Gold Bottom Bar */}
                    <div className="px-7 sm:px-8 pb-7 pt-2">
                      <button
                        type="button"
                        onClick={() =>
                          onRequestQuoteForNeed(SERVICE_TO_NEED_MAP[service.id] ?? 'contabilidad')
                        }
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B2B4C] group-hover:text-[#1E6B9E] transition-colors cursor-pointer"
                      >
                        <span>Pre-cotizar este servicio</span>
                        <ArrowRight
                          className="w-4 h-4 shrink-0 transition-transform duration-250 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <div
                      aria-hidden="true"
                      className="h-[3px] w-full bg-[#E5A924] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out"
                    />
                  </motion.article>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
