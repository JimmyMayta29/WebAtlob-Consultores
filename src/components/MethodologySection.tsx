import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { WORKFLOW_STAGES } from '../data/atlobData';
import { AtlobVerticalLogo } from './AtlobLogo';

export function MethodologySection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState(0);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 72%', 'end 68%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0.06, 1]);

  return (
    <section id="metodologia" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Sticky Left Editorial Introduction */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[2px] w-8 bg-[#E5A924]" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.14em] text-[#1E6B9E] uppercase">
                Cómo Trabajamos
              </p>
            </div>
            <h1 className="text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold leading-[1.14] tracking-[-0.02em] text-[#08243E]">
              Un proceso claro, documentado y auditable de inicio a fin.
            </h1>
            <p className="mt-4 text-base text-[#334155] leading-relaxed">
              Cada etapa tiene entregables verificables, responsables definidos y reglas claras desde la orientación inicial hasta el seguimiento periódico.
            </p>

            {/* Active Stage Summary Highlight */}
            <div className="mt-8 rounded-xl bg-[#123A5E] text-white p-6 border border-[#123A5E]">
              <p className="font-mono text-xs text-[#E5A924] uppercase tracking-wider">
                Etapa {WORKFLOW_STAGES[activeStage].step} de 05
              </p>
              <p className="mt-2 text-lg font-bold text-white">
                {WORKFLOW_STAGES[activeStage].title}
              </p>
              <p className="mt-2 text-sm text-slate-200 leading-relaxed">
                Entregable clave: {WORKFLOW_STAGES[activeStage].output}.
              </p>
            </div>

            {/* Compact Institutional Vertical Logo Card */}
            <div className="mt-5 rounded-xl bg-[#F2F7FB] border border-[#0B2B4C]/10 p-5 flex items-center gap-5">
              <AtlobVerticalLogo className="h-16 w-auto shrink-0" />
              <p className="text-xs text-[#334155] leading-relaxed">
                Metodología de control continuo con usuarios secundarios autorizados y constancias digitales en cada periodo.
              </p>
            </div>
          </div>

          {/* Right Scroll-Driven Vertical Timeline */}
          <div ref={timelineRef} className="lg:col-span-7 relative pl-8 sm:pl-11">
            {/* Base vertical track */}
            <div
              className="absolute left-3 sm:left-4 top-2 bottom-2 w-[2px] bg-[#0B2B4C]/12"
              aria-hidden="true"
            />
            {/* Scroll-illuminated progress line (compositor scaleY) */}
            <motion.div
              style={{ scaleY: lineScaleY }}
              className="absolute left-3 sm:left-4 top-2 bottom-2 w-[2px] origin-top bg-gradient-to-b from-[#1E6B9E] via-[#E5A924] to-[#0B2B4C]"
              aria-hidden="true"
            />

            <ol className="space-y-6">
              {WORKFLOW_STAGES.map((stage, idx) => {
                const isSelected = activeStage === idx;
                return (
                  <motion.li
                    key={stage.step}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="relative"
                  >
                    {/* Timeline Node */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-8 sm:-left-11 top-6 w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-mono text-[11px] font-bold border transition-colors ${
                        isSelected
                          ? 'bg-[#123A5E] text-[#E5A924] border-[#E5A924]'
                          : 'bg-white text-[#08243E] border-[#1E6B9E]/45'
                      }`}
                    >
                      {stage.step}
                    </span>

                    <button
                      type="button"
                      onClick={() => setActiveStage(idx)}
                      aria-expanded={isSelected}
                      className={`w-full text-left rounded-xl p-6 transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? 'bg-[#F2F7FB] border-2 border-[#1E6B9E]'
                          : 'bg-white border border-[#0B2B4C]/12 hover:border-[#1E6B9E]/45'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h2 className="text-lg sm:text-xl font-bold text-[#08243E]">
                          {stage.step}. {stage.title}
                        </h2>
                        <span className="text-xs font-medium text-[#1E6B9E]">
                          {stage.subtitle}
                        </span>
                      </div>

                      <p className="mt-3 text-sm sm:text-base text-[#334155] leading-relaxed">
                        {stage.description}
                      </p>

                      <p className="mt-4 pt-3 border-t border-[#0B2B4C]/10 text-xs font-medium text-[#08243E]">
                        Resultado: <span className="text-[#475569] font-normal">{stage.output}</span>
                      </p>
                    </button>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
