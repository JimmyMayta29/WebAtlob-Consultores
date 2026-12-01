import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { WORKFLOW_STAGES } from '../data/atlobData';
import { EDITORIAL_PHOTOS, EditorialImage } from './EditorialImage';
import { cycleShowcaseIndex, formatShowcaseCounter } from '../utils/showcaseLogic';

interface MethodologySectionProps {
  asSection?: boolean;
}

const STAGE_VISUALS: { src: string; alt: string; shortName: string }[] = [
  {
    src: EDITORIAL_PHOTOS.boardroomAdvisory,
    alt: 'Sesión de orientación inicial ejecutiva con diagnóstico de necesidades',
    shortName: 'Orientación',
  },
  {
    src: EDITORIAL_PHOTOS.auditAnalysis,
    alt: 'Evaluación técnica y estructuración de propuesta operativa',
    shortName: 'Propuesta',
  },
  {
    src: EDITORIAL_PHOTOS.financialArchitecture,
    alt: 'Formalización contractual y protocolo de usuarios secundarios autorizados',
    shortName: 'Acuerdo',
  },
  {
    src: EDITORIAL_PHOTOS.accountingDesk,
    alt: 'Ejecución contable mensual con preliminares y constancias digitales',
    shortName: 'Ejecución',
  },
  {
    src: EDITORIAL_PHOTOS.executiveStrategy,
    alt: 'Seguimiento gerencial periódico con indicadores para toma de decisiones',
    shortName: 'Seguimiento',
  },
];

export function MethodologySection({ asSection = false }: MethodologySectionProps) {
  const [activeStage, setActiveStage] = useState(0);
  const HeadingTag = asSection ? 'h2' : 'h1';

  const currentStage = WORKFLOW_STAGES[activeStage];
  const currentVisual = STAGE_VISUALS[activeStage] ?? STAGE_VISUALS[0];
  const progressRatio = (activeStage + 1) / WORKFLOW_STAGES.length;

  const handleStep = (direction: -1 | 1) => {
    setActiveStage((prev) => cycleShowcaseIndex(prev, direction, WORKFLOW_STAGES.length));
  };

  return (
    <section
      id="metodologia"
      aria-labelledby="metodologia-heading"
      className="py-20 sm:py-28 bg-[#F2F7FB]/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[2px] w-8 bg-[#E5A924]" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.16em] text-[#1E6B9E] uppercase">
                Cómo Trabajamos · 5 Etapas
              </p>
            </div>
            <HeadingTag
              id="metodologia-heading"
              className="text-[clamp(1.9rem,3.3vw,2.9rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#08243E]"
            >
              Un proceso claro, documentado y{' '}
              <span className="font-editorial text-[#1E6B9E] text-[1.08em]">auditable</span> de
              inicio a fin.
            </HeadingTag>
          </div>

          <div className="flex items-center gap-3 self-start lg:self-auto">
            <span
              data-testid="methodology-counter"
              className="font-mono text-sm font-semibold text-[#0B2B4C] tabular-nums"
            >
              {formatShowcaseCounter(activeStage, WORKFLOW_STAGES.length)}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Etapa anterior de metodología"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white text-[#0B2B4C] hover:bg-[#0B2B4C] hover:text-white transition-colors shadow-[0_6px_18px_rgba(11,43,76,0.06)] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Etapa siguiente de metodología"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white text-[#0B2B4C] hover:bg-[#0B2B4C] hover:text-white transition-colors shadow-[0_6px_18px_rgba(11,43,76,0.06)] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Interactive Horizontal 5-Step Progress Track (Animated #E5A924 Progress Line) */}
        <div className="mt-12">
          <div className="relative h-[2px] w-full bg-[#0B2B4C]/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-[#E5A924] origin-left"
              initial={false}
              animate={{ scaleX: progressRatio }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>

          <div
            role="tablist"
            aria-label="Etapas de la metodología ATLOB"
            className="mt-4 grid grid-cols-5 gap-2 sm:gap-4"
          >
            {WORKFLOW_STAGES.map((stage, idx) => {
              const isSelected = activeStage === idx;
              const isPast = idx < activeStage;
              return (
                <button
                  key={stage.step}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="methodology-stage-panel"
                  onClick={() => setActiveStage(idx)}
                  className="group text-left py-2 transition-colors cursor-pointer focus-visible:outline-[#1E6B9E]"
                >
                  <span
                    className={`block font-editorial text-2xl sm:text-3xl leading-none transition-colors ${
                      isSelected
                        ? 'text-[#0B2B4C]'
                        : isPast
                          ? 'text-[#1E6B9E]'
                          : 'text-[#0B2B4C]/35 group-hover:text-[#0B2B4C]/70'
                    }`}
                  >
                    {stage.step}
                  </span>
                  <span
                    className={`mt-1.5 block text-[11px] sm:text-xs font-semibold truncate transition-colors ${
                      isSelected
                        ? 'text-[#08243E]'
                        : 'text-[#475569] group-hover:text-[#08243E]'
                    }`}
                  >
                    {STAGE_VISUALS[idx]?.shortName ?? stage.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Borderless 2-Column Editorial Stage Showcase (Photo Left + Concise Narrative Right) */}
        <div id="methodology-stage-panel" role="tabpanel" className="mt-10 sm:mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStage.step}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
            >
              {/* Left: Editorial Corporate Photograph (aspect 16:10, zero heavy borders) */}
              <div className="lg:col-span-6">
                <div className="group relative aspect-[16/10] w-full rounded-2xl overflow-hidden shadow-[0_24px_60px_rgba(11,43,76,0.1)]">
                  <EditorialImage
                    src={currentVisual.src}
                    alt={currentVisual.alt}
                    className="w-full h-full"
                    imgClassName="group-hover:scale-105 transition-transform duration-700 ease-out"
                    overlayClassName="bg-gradient-to-t from-[#08243E]/45 via-[#0B2B4C]/12 to-transparent"
                  />
                  <div className="absolute bottom-5 left-6 flex items-center gap-3 text-white">
                    <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#E5A924] uppercase tabular-nums">
                      Etapa {currentStage.step}
                    </span>
                    <span className="opacity-60" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-xs font-medium text-white/95">
                      {currentStage.subtitle}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right: Editorial Copy & Minimalist Gold-Accented Verifiable Deliverable */}
              <div className="lg:col-span-6 space-y-6">
                <div className="flex items-baseline gap-4">
                  <span className="font-editorial text-5xl sm:text-6xl text-[#1E6B9E] leading-none">
                    {currentStage.step}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#475569]">
                    {currentStage.subtitle}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#08243E] leading-snug">
                  {currentStage.title}
                </h3>

                <p className="text-base sm:text-lg text-[#334155] leading-relaxed">
                  {currentStage.description}
                </p>

                {/* Minimalist Verifiable Deliverable with Gold Accent (No Heavy Box) */}
                <div className="pt-6 border-t border-[#0B2B4C]/8">
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="h-[2px] w-6 bg-[#E5A924]" aria-hidden="true" />
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1E6B9E]">
                      Entregable verificable
                    </span>
                  </div>
                  <p className="text-base sm:text-lg font-semibold text-[#08243E]">
                    {currentStage.output}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
