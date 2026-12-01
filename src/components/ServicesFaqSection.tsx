import { useState } from 'react';
import { ArrowRight, MessageCircle, Plus } from 'lucide-react';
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
      className="py-20 sm:py-28 bg-[#F2F7FB]/55 border-t border-[#0B2B4C]/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Clean Editorial Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[2px] w-8 bg-[#E5A924]" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.16em] text-[#1E6B9E] uppercase">
                Preguntas Frecuentes
              </p>
            </div>

            <h2
              id="faq-heading"
              className="text-[clamp(1.75rem,2.7vw,2.45rem)] font-bold leading-[1.14] tracking-[-0.025em] text-[#08243E] text-balance"
            >
              Respuestas claras sobre alcances y{' '}
              <span className="font-editorial text-[#1E6B9E] text-[1.08em]">
                modalidad de trabajo.
              </span>
            </h2>

            <p className="mt-4 text-sm sm:text-base text-[#334155] leading-relaxed">
              Resolvemos las consultas clave antes de iniciar tu diagnóstico, gestión mensual o
              regularización tributaria.
            </p>

            <div className="mt-8 pt-6 border-t border-[#0B2B4C]/10 space-y-4">
              <p className="text-xs font-medium text-[#475569]">
                ¿Tienes un caso particular en tu empresa o régimen?
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#0B2B4C] text-white hover:bg-[#1E6B9E] transition-colors pl-5 pr-2 py-2 text-sm font-semibold whitespace-nowrap"
              >
                <span>Orientación por WhatsApp</span>
                <span
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E5A924] text-[#08243E]"
                  aria-hidden="true"
                >
                  <MessageCircle className="w-4 h-4" />
                </span>
              </a>
              <div>
                <button
                  type="button"
                  onClick={onRequestQuote}
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E6B9E] hover:text-[#08243E] transition-colors py-1 cursor-pointer"
                >
                  <span>Ir a contacto directo</span>
                  <ArrowRight
                    className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Right Open Borderless Editorial Accordion Column */}
          <div className="lg:col-span-8">
            {/* Fluid Borderless Category Pills with Animated layoutId Indicator */}
            <div
              role="tablist"
              aria-label="Filtrar preguntas frecuentes por tema"
              className="flex flex-wrap items-center gap-2 mb-8"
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
                    className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'text-white'
                        : 'text-[#334155] hover:text-[#08243E] hover:bg-white/80'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="faq-active-category-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-[#0B2B4C] shadow-[0_8px_22px_rgba(11,43,76,0.16)]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Open Hairline-Divided Editorial Accordion (Zero Card Box) */}
            <div
              data-testid="services-faq-list"
              className="border-t border-[#0B2B4C]/10"
            >
              {visibleFaqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                const triggerId = `faq-trigger-${faq.id}`;
                const panelId = `faq-panel-${faq.id}`;

                return (
                  <div
                    key={faq.id}
                    data-faq-open={isOpen ? 'true' : 'false'}
                    className="relative border-b border-[#0B2B4C]/10 transition-colors"
                  >
                    {/* Subtle gold vertical accent line ONLY on the active open question */}
                    <motion.span
                      aria-hidden="true"
                      initial={false}
                      animate={{
                        opacity: isOpen ? 1 : 0,
                        scaleY: isOpen ? 1 : 0.4,
                      }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      style={{ transformOrigin: 'top center' }}
                      className="pointer-events-none absolute left-0 top-5 bottom-5 w-[2px] rounded-full bg-[#E5A924]"
                    />

                    <h3>
                      <button
                        type="button"
                        id={triggerId}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqId((prev) => toggleAccordionId(prev, faq.id))}
                        className={`w-full text-left py-6 pr-2 flex items-start justify-between gap-5 transition-all duration-200 cursor-pointer focus-visible:outline-[#1E6B9E] ${
                          isOpen ? 'pl-5' : 'pl-0 hover:pl-2'
                        }`}
                      >
                        <div className="flex items-start gap-4 sm:gap-5 min-w-0">
                          <span
                            className={`font-mono text-xs sm:text-sm font-semibold tabular-nums pt-0.5 shrink-0 transition-colors ${
                              isOpen ? 'text-[#0B2B4C]' : 'text-[#1E6B9E]/75'
                            }`}
                          >
                            {faq.number}
                          </span>
                          <div className="min-w-0">
                            <span className="block text-[11px] font-medium tracking-wide text-[#475569] mb-1">
                              {faq.categoryLabel}
                            </span>
                            <span
                              className={`block text-base sm:text-[1.08rem] font-semibold leading-snug transition-colors ${
                                isOpen ? 'text-[#08243E]' : 'text-[#0B2B4C]/90'
                              }`}
                            >
                              {faq.question}
                            </span>
                          </div>
                        </div>

                        {/* Minimalist + rotating smoothly 45deg to × (zero square border box) */}
                        <motion.span
                          animate={{ rotate: isOpen ? 45 : 0 }}
                          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                          className={`mt-1 inline-flex items-center justify-center w-7 h-7 shrink-0 transition-colors ${
                            isOpen ? 'text-[#E5A924]' : 'text-[#1E6B9E]'
                          }`}
                          aria-hidden="true"
                        >
                          <Plus className="w-5 h-5" strokeWidth={1.9} />
                        </motion.span>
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
                          <div className="pb-6 pl-12 sm:pl-14 pr-4 sm:pr-8">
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
