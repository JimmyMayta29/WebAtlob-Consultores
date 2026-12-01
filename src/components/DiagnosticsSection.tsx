import { useState } from 'react';
import { ArrowUpRight, Check, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { DIAGNOSTIC_PLANS, type DiagnosticPlan } from '../data/atlobData';
import { buildDiagnosticWhatsAppUrl } from '../utils/atlobLogic';

export function DiagnosticsSection() {
  const [selectedId, setSelectedId] = useState<DiagnosticPlan['id']>('integral');
  const activePlan =
    DIAGNOSTIC_PLANS.find((plan) => plan.id === selectedId) ?? DIAGNOSTIC_PLANS[2];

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
            <h1 className="text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold leading-[1.14] tracking-[-0.02em] text-[#08243E]">
              Conoce el estado real de tu empresa.
            </h1>
            <p className="mt-4 text-base text-[#334155] leading-relaxed">
              Revisión técnica preliminar contable, tributaria y laboral con entregable acotado. Orientación comercial inicial sin costo.
            </p>
          </div>

          {/* Interactive Comparative Selector */}
          <div
            role="group"
            aria-label="Comparar planes de diagnóstico"
            className="grid grid-cols-3 sm:inline-flex items-center gap-1 p-1 rounded-lg bg-white border border-[#0B2B4C]/12 w-full sm:w-auto"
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
                  className={`px-2 sm:px-3.5 py-2 rounded-md text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap text-center cursor-pointer ${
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

        {/* 3 Diagnostic Cards — Light Executive Surfaces */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {DIAGNOSTIC_PLANS.map((plan, index) => {
            const isRecommended = Boolean(plan.recommended);
            const isSelected = plan.id === selectedId;
            const waUrl = buildDiagnosticWhatsAppUrl(plan.id);

            return (
              <motion.article
                key={plan.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => setSelectedId(plan.id)}
                className={`relative flex flex-col justify-between rounded-xl overflow-hidden bg-white text-[#08243E] transition-all duration-200 ${
                  isRecommended
                    ? 'border-2 border-[#123A5E] shadow-[0_16px_36px_rgba(18,58,94,0.12)]'
                    : isSelected
                      ? 'border-2 border-[#1E6B9E]'
                      : 'border border-[#0B2B4C]/12 hover:border-[#1E6B9E]/55'
                }`}
              >
                {/* Top Mid-Blue Band for Recommended Plan */}
                {isRecommended && (
                  <div className="bg-[#123A5E] px-7 sm:px-8 py-3 flex items-center justify-between gap-2">
                    <span className="text-xs font-bold tracking-[0.12em] uppercase text-[#E5A924]">
                      Opción integral sugerida
                    </span>
                    <span className="inline-block px-2.5 py-0.5 rounded text-[11px] font-bold tracking-wide bg-[#E5A924] text-[#08243E] whitespace-nowrap">
                      Recomendado
                    </span>
                  </div>
                )}

                <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h2 className="text-sm font-bold tracking-[0.12em] uppercase text-[#1E6B9E]">
                        {plan.name}
                      </h2>
                      <span className="text-xs text-[#475569]">{plan.audience}</span>
                    </div>

                    {/* Price & Metadata */}
                    <div className="mt-5 flex items-baseline gap-2">
                      <span className="font-mono text-4xl sm:text-[2.65rem] font-bold tracking-tight tabular-nums text-[#08243E]">
                        S/ {plan.pricePen}
                      </span>
                      <span className="text-xs font-medium text-[#475569]">pago único</span>
                    </div>

                    <p className="mt-2 text-xs sm:text-sm font-medium text-[#334155]">
                      {plan.turnaround}
                      <span className="mx-2 opacity-60" aria-hidden="true">·</span>
                      {plan.scopePeriod}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                      {plan.summary}
                    </p>

                    <div className="my-6 h-px bg-[#0B2B4C]/10" />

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
                      className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
                        isRecommended
                          ? 'bg-[#E5A924] text-[#08243E] hover:bg-[#F0BC44]'
                          : 'bg-[#0B2B4C] text-white hover:bg-[#123A5E]'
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
        <div className="mt-6 rounded-xl bg-white border border-[#0B2B4C]/10 px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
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
          className="mt-5 rounded-xl bg-[#FEF8E7] border border-[#E5A924]/55 px-5 py-4 flex items-start gap-3"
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
