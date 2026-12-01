import { useState } from 'react';
import { ArrowUpRight, Check, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { DIAGNOSTIC_PLANS, type DiagnosticPlan } from '../data/atlobData';
import { buildDiagnosticWhatsAppUrl } from '../utils/atlobLogic';

interface DiagnosticsSectionProps {
  asSection?: boolean;
}

export function DiagnosticsSection({ asSection = false }: DiagnosticsSectionProps) {
  const [selectedId, setSelectedId] = useState<DiagnosticPlan['id']>('integral');
  const activePlan =
    DIAGNOSTIC_PLANS.find((plan) => plan.id === selectedId) ?? DIAGNOSTIC_PLANS[2];

  const HeadingTag = asSection ? 'h2' : 'h1';

  return (
    <section id="diagnosticos" className="py-16 sm:py-24 bg-[#F2F7FB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Quick Selector Control */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[2px] w-8 bg-[#E5A924]" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.14em] text-[#1E6B9E] uppercase">
                Diagnósticos Empresariales
              </p>
            </div>
            <HeadingTag className="text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold leading-[1.14] tracking-[-0.02em] text-[#08243E]">
              Conoce el{' '}
              <span className="font-editorial text-[#1E6B9E] text-[1.08em]">estado real</span> de
              tu empresa.
            </HeadingTag>
            <p className="mt-4 text-base text-[#334155] leading-relaxed">
              Revisión técnica preliminar contable, tributaria y laboral con entregable acotado. Orientación comercial inicial sin costo.
            </p>
          </div>

          {/* Interactive Comparative Selector */}
          <div
            role="group"
            aria-label="Comparar planes de diagnóstico"
            className="grid grid-cols-3 sm:inline-flex items-center gap-1 p-1 rounded-full bg-white shadow-[0_6px_20px_rgba(11,43,76,0.05)] w-full sm:w-auto"
          >
            {DIAGNOSTIC_PLANS.map((plan) => {
              const isSelected = plan.id === selectedId;
              const shortLabel = plan.id === 'integral' ? 'INTEGRAL' : plan.name;
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => setSelectedId(plan.id)}
                  aria-pressed={isSelected}
                  className={`px-2.5 sm:px-4 py-2 rounded-full text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap text-center cursor-pointer ${
                    isSelected
                      ? 'bg-[#0B2B4C] text-white'
                      : 'text-[#334155] hover:text-[#08243E]'
                  }`}
                >
                  <span className="sm:hidden">{shortLabel} · S/{plan.pricePen}</span>
                  <span className="hidden sm:inline">{plan.name} · S/ {plan.pricePen}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 Diagnostic Cards — Borderless Light Executive Surfaces */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {DIAGNOSTIC_PLANS.map((plan, index) => {
            const isRecommended = Boolean(plan.recommended);
            const isSelected = plan.id === selectedId;
            const waUrl = buildDiagnosticWhatsAppUrl(plan.id);

            return (
              <motion.article
                key={plan.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => setSelectedId(plan.id)}
                className={`relative flex flex-col justify-between rounded-2xl overflow-hidden bg-white text-[#08243E] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(11,43,76,0.1)] ${
                  isRecommended
                    ? 'shadow-[0_20px_50px_rgba(11,43,76,0.1)] ring-1 ring-[#E5A924]/55'
                    : isSelected
                      ? 'shadow-[0_18px_44px_rgba(11,43,76,0.08)] ring-1 ring-[#1E6B9E]/35'
                      : 'shadow-[0_8px_28px_rgba(11,43,76,0.04)]'
                }`}
              >
                {/* Top Navy Band for Recommended Plan */}
                {isRecommended && (
                  <div className="bg-[#0B2B4C] px-7 sm:px-8 py-3 flex items-center justify-between gap-2">
                    <span className="text-xs font-bold tracking-[0.12em] uppercase text-[#E5A924]">
                      Opción integral sugerida
                    </span>
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wide bg-[#E5A924] text-[#08243E] whitespace-nowrap">
                      Recomendado
                    </span>
                  </div>
                )}

                <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-sm font-bold tracking-[0.12em] uppercase text-[#1E6B9E]">
                        {plan.name}
                      </h3>
                      <span className="text-xs text-[#475569]">{plan.audience}</span>
                    </div>

                    {/* Price & Metadata (Art. 4.1 Ley N.° 29571: Precio total incluye IGV) */}
                    <div className="mt-5 flex flex-wrap items-baseline gap-2">
                      <span className="font-mono text-4xl sm:text-[2.65rem] font-bold tracking-tight tabular-nums text-[#08243E]">
                        S/ {plan.pricePen}
                      </span>
                      <span className="text-xs font-semibold text-[#1E6B9E]">
                        Precio total (incluye IGV)
                      </span>
                    </div>

                    <p className="mt-2 text-xs sm:text-sm font-medium text-[#334155]">
                      {plan.turnaround}
                      <span className="mx-2 opacity-60" aria-hidden="true">·</span>
                      {plan.scopePeriod}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                      {plan.summary}
                    </p>

                    <div className="my-6 h-px bg-[#0B2B4C]/8" />

                    <ul className="space-y-3 text-sm">
                      {plan.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check
                            className="w-4 h-4 mt-0.5 shrink-0 text-[#1E6B9E]"
                            aria-hidden="true"
                          />
                          <span className="text-[#334155]">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Link to WhatsApp */}
                  <div className="mt-8 pt-4">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Solicitar Diagnóstico ${plan.name} por WhatsApp`}
                      className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full text-sm font-semibold transition-colors whitespace-nowrap ${
                        isRecommended
                          ? 'bg-[#E5A924] text-[#08243E] hover:bg-[#F0BC44]'
                          : 'bg-[#0B2B4C] text-white hover:bg-[#1E6B9E]'
                      }`}
                    >
                      <span>Solicitar {plan.name}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Focused Recommendation Detail Strip */}
        <div className="mt-7 rounded-2xl bg-white px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 shadow-[0_8px_28px_rgba(11,43,76,0.04)]">
          <div className="text-sm text-[#334155]">
            <span className="font-semibold text-[#08243E]">
              Selección activa ({activePlan.name} · S/ {activePlan.pricePen}):
            </span>{' '}
            {activePlan.idealFor}
          </div>
          <span className="font-mono text-xs text-[#1E6B9E] whitespace-nowrap shrink-0 tabular-nums">
            {activePlan.turnaround} · {activePlan.scopePeriod}
          </span>
        </div>

        {/* Mandatory Rigor Footnote in Soft Cream (#FEF8E7) */}
        <div
          role="note"
          className="mt-5 rounded-2xl bg-[#FEF8E7] px-5 py-4 flex items-start gap-3"
        >
          <Info className="w-4 h-4 text-[#08243E] mt-0.5 shrink-0" aria-hidden="true" />
          <p className="text-xs sm:text-sm text-[#08243E] leading-relaxed">
            <strong className="font-semibold">Nota de rigor técnico:</strong> Revisión preliminar; no equivale a una auditoría integral ni incluye rectificaciones, descargos o representación.
          </p>
        </div>
      </div>
    </section>
  );
}
