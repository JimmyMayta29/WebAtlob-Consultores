import { useState } from 'react';
import { ArrowRight, ChevronDown, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SERVICES_FAQS } from '../data/atlobData';
import { buildGeneralOrientationUrl } from '../utils/atlobLogic';
import {
  filterServiceFaqs,
  toggleAccordionId,
  type FaqFilterCategory,
} from '../utils/faqLogic';

interface ServicesFaqSectionProps {
  onRequestQuote: () => void;
}

const FAQ_FILTER_TABS: { id: FaqFilterCategory; label: string }[] = [
  { id: 'todas', label: 'Todas' },
  { id: 'gestion', label: 'Gestión mensual' },
  { id: 'seguridad', label: 'Seguridad y control' },
  { id: 'alcances', label: 'Alcances y plazos' },
];

export function ServicesFaqSection({ onRequestQuote }: ServicesFaqSectionProps) {
  const [activeCategory, setActiveCategory] = useState<FaqFilterCategory>('todas');
  const [openFaqId, setOpenFaqId] = useState<string | null>(SERVICES_FAQS[0]?.id ?? null);

  const visibleFaqs = filterServiceFaqs(SERVICES_FAQS, activeCategory);
  const whatsappUrl = buildGeneralOrientationUrl();

  const handleCategoryChange = (category: FaqFilterCategory) => {
    setActiveCategory(category);
    const nextList = filterServiceFaqs(SERVICES_FAQS, category);
    if (openFaqId && !nextList.some((item) => item.id === openFaqId)) {
      setOpenFaqId(nextList[0]?.id ?? null);
    }
  };

  return (
    <section
      id="preguntas-frecuentes"
      aria-labelledby="faq-heading"
      className="py-16 sm:py-24 bg-[#F2F7FB] border-t border-[#0B2B4C]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Executive Summary Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[2px] w-8 bg-[#E5A924]" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.14em] text-[#1E6B9E] uppercase">
                Preguntas Frecuentes
              </p>
            </div>

            <h2
              id="faq-heading"
              className="text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold leading-[1.16] tracking-[-0.02em] text-[#08243E] text-balance"
            >
              Respuestas claras sobre alcances, seguridad y modalidad de trabajo.
            </h2>

            <p className="mt-4 text-sm sm:text-base text-[#334155] leading-relaxed">
              Resolvemos las consultas más frecuentes antes de iniciar una gestión mensual, un
              diagnóstico previo o una regularización especializada.
            </p>

            <div className="mt-8 pt-6 border-t border-[#0B2B4C]/12 space-y-3">
              <p className="text-xs font-medium text-[#475569]">
                ¿Tienes un caso particular en tu empresa o régimen tributario?
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0B2B4C] text-white text-sm font-semibold hover:bg-[#123A5E] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#E5A924] shrink-0" aria-hidden="true" />
                <span>Orientación por WhatsApp</span>
              </a>
              <div>
                <button
                  type="button"
                  onClick={onRequestQuote}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E6B9E] hover:text-[#08243E] transition-colors py-1.5 cursor-pointer"
                >
                  <span>Ir al Pre-Cotizador en 3 pasos</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Accordion List Column */}
          <div className="lg:col-span-8">
            {/* Clean Segmented Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filtrar preguntas frecuentes por tema"
              className="flex flex-wrap sm:inline-flex items-center gap-1 p-1 rounded-lg bg-white border border-[#0B2B4C]/12 mb-6"
            >
              {FAQ_FILTER_TABS.map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(tab.id)}
                    className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-[#0B2B4C] text-white'
                        : 'text-[#334155] hover:text-[#08243E] hover:bg-[#F2F7FB]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Accordion Container */}
            <div
              data-testid="services-faq-list"
              className="rounded-xl bg-white border border-[#0B2B4C]/12 divide-y divide-[#0B2B4C]/10 overflow-hidden"
            >
              {visibleFaqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                const triggerId = `faq-trigger-${faq.id}`;
                const panelId = `faq-panel-${faq.id}`;

                return (
                  <div key={faq.id} data-faq-open={isOpen ? 'true' : 'false'}>
                    <h3>
                      <button
                        type="button"
                        id={triggerId}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqId((prev) => toggleAccordionId(prev, faq.id))}
                        className="w-full text-left px-5 sm:px-7 py-5 flex items-start justify-between gap-4 hover:bg-[#F2F7FB]/65 transition-colors cursor-pointer focus-visible:outline-[#1E6B9E] focus-visible:outline-offset-[-2px]"
                      >
                        <div className="flex items-start gap-3.5 sm:gap-4 min-w-0">
                          <span className="font-mono text-xs sm:text-sm font-semibold text-[#1E6B9E] tabular-nums pt-0.5 shrink-0">
                            {faq.number}.
                          </span>
                          <div className="min-w-0">
                            <span className="block text-[11px] font-medium text-[#475569] mb-1">
                              {faq.categoryLabel}
                            </span>
                            <span className="block text-base sm:text-[1.05rem] font-semibold text-[#08243E] leading-snug">
                              {faq.question}
                            </span>
                          </div>
                        </div>

                        <span
                          className={`mt-1 inline-flex items-center justify-center w-8 h-8 rounded-lg border shrink-0 transition-colors duration-200 ${
                            isOpen
                              ? 'bg-[#0B2B4C] border-[#0B2B4C] text-white'
                              : 'bg-[#F2F7FB] border-[#0B2B4C]/12 text-[#0B2B4C]'
                          }`}
                          aria-hidden="true"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-250 ease-out ${
                              isOpen ? 'rotate-180' : 'rotate-0'
                            }`}
                          />
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={triggerId}
                          key="content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            height: { duration: 0.28, ease: [0.16, 1, 0.3, 1] },
                            opacity: { duration: 0.2, ease: 'easeOut' },
                          }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 sm:px-7 pb-6 pt-0.5 pl-[3.1rem] sm:pl-[4.25rem]">
                            <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed">
                              {faq.answer}
                            </p>
                            {faq.highlightNote && (
                              <div className="mt-4 pt-3.5 border-t border-[#0B2B4C]/8 flex items-start gap-2.5">
                                <span
                                  className="mt-2 h-[2px] w-4 bg-[#E5A924] shrink-0"
                                  aria-hidden="true"
                                />
                                <p className="text-xs sm:text-sm font-medium text-[#0B2B4C] leading-relaxed">
                                  {faq.highlightNote}
                                </p>
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
