import { useState } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  Bell,
  CalendarCheck2,
  Check,
  Code2,
  Gift,
  Layers,
  Plus,
  ReceiptText,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  SOFTWARE_INDIVIDUAL_PLANS,
  SOFTWARE_PACKS,
  type BillingCycle,
  type SoftwarePackItem,
  type SoftwareStationId,
} from '../data/atlobData';
import { formatPenCurrency } from '../utils/atlobLogic';
import {
  buildGuidedDemoWhatsAppUrl,
  buildIndividualPlanWhatsAppUrl,
  buildPackWhatsAppUrl,
  computeIndividualSubscriptionPricing,
  computePackPricing,
} from '../utils/softwareLogic';
import { OfficialWhatsAppIcon } from './SocialIcons';

type PricingViewMode = 'packs' | 'individual';

const PLAN_ICONS: Record<SoftwareStationId, typeof Bell> = {
  buzon: Bell,
  sync: RefreshCw,
  panel: BarChart3,
  planillas: Users,
  erp: Layers,
  'a-medida': Code2,
  'panel-bi': BarChart3,
};

const PLAN_HIGHLIGHTS: Record<SoftwareStationId, string[]> = {
  buzon: [
    'Monitoreo diario masivo de Buzón SOL (SUNAT) y Casilla SUNAFIL',
    'Descarga automática de actos administrativos PDF (OP, REC, Esquelas y Cartas)',
    'Historial ordenado por RUC con alertas preventivas antes de vencimiento',
  ],
  sync: [
    'Propuestas SIRE RVIE/RCE y descarga masiva de XML, PDF, CDR y RHE',
    'Validador Masivo SUNAT CPE v2.0 con operación 100% offline en Windows',
    'Cruce automático de Detracciones SPOT y Pre-Liquidación PDT 621',
  ],
  panel: [
    'Control operativo de clientes, carga de trabajo del equipo y vencimientos SUNAT',
    'Semáforo tributario por último dígito RUC y trazabilidad de entregas en revisión',
    'Autologin seguro mediante extensión a SUNAT Operaciones en Línea y AFPNet',
  ],
  planillas: [
    'Gestión integral multi-empresa con cálculo de planilla mensual, quinta categoría y AFP/ONP',
    'Liquidación de beneficios sociales (CTS, gratificaciones y vacaciones truncas) con vista previa',
    'Exportación directa para T-Registro, PLAME (.rem/.jor/.snl) y AFPNet sin reprocesos',
  ],
  erp: [
    'Asistente SUNAT de alta rápida, Compras RCE 8.4, Ventas RVIE 14.4 y Facturación UBL 2.1',
    'Motor contable PCGE con Hoja de Trabajo de 10 columnas y validación de partida doble',
    'Estados Financieros NIIF comparativos listos para gerencia, auditoría y bancos',
  ],
  'a-medida': [
    'Levantamiento técnico y cotización cerrada sin costo previo',
    'Automatizaciones de procesos, conectores API o aplicaciones web y escritorio a medida',
    'Documentación clara, capacitación al equipo y soporte directo de ingeniería ATLOB',
  ],
  'panel-bi': [
    'Control operativo de clientes, carga de trabajo del equipo y vencimientos SUNAT',
    'Semáforo tributario por último dígito RUC y trazabilidad de entregas en revisión',
    'Autologin seguro mediante extensión a SUNAT Operaciones en Línea y AFPNet',
  ],
};

export function SoftwarePricingSection() {
  const prefersReducedMotion = useReducedMotion();
  const [viewMode, setViewMode] = useState<PricingViewMode>('packs');
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');

  // Per-pack active scale tier (Pack Estudio Operativo defaults to 'estudio')
  const [packTiers, setPackTiers] = useState<Record<SoftwarePackItem['id'], string>>({
    'duo-sunat': 'independiente',
    'estudio-operativo': 'estudio',
    'ecosistema-total': 'estudio',
  });

  // Active solution in Vista 2 Interactive Configurator (6 solutions)
  const [activeIndividualId, setActiveIndividualId] = useState<SoftwareStationId>('buzon');

  // Per-individual solution active tier/option (defaults to entry tier to show "Desde S/..." in rail)
  const [individualTiers, setIndividualTiers] = useState<Record<string, string>>({
    buzon: 'independiente',
    sync: 'independiente',
    panel: 'estudio-base',
    planillas: 'independiente',
    erp: 'empresa',
    'a-medida': 'automatizacion-conector',
  });

  const guidedDemoUrl = buildGuidedDemoWhatsAppUrl();

  const handleSelectPackTier = (packId: SoftwarePackItem['id'], tierId: string) => {
    setPackTiers((prev) => ({ ...prev, [packId]: tierId }));
  };

  const handleSelectIndividualTier = (planId: string, optionId: string) => {
    setIndividualTiers((prev) => ({ ...prev, [planId]: optionId }));
  };

  const activeIndividualPlan =
    SOFTWARE_INDIVIDUAL_PLANS.find((p) => p.id === activeIndividualId) ??
    SOFTWARE_INDIVIDUAL_PLANS[0];

  const activeSelectedTierId = individualTiers[activeIndividualPlan.id];
  const activeSubPricing =
    activeIndividualPlan.pricingMode === 'subscription'
      ? computeIndividualSubscriptionPricing(
          activeIndividualPlan,
          activeSelectedTierId,
          billingCycle
        )
      : null;

  const activeProjectOpt =
    activeIndividualPlan.pricingMode === 'project'
      ? activeIndividualPlan.projectOptions?.find((o) => o.id === activeSelectedTierId) ??
        activeIndividualPlan.projectOptions?.[0]
      : undefined;

  const activeIndividualWaHref = buildIndividualPlanWhatsAppUrl(
    activeIndividualPlan,
    activeSelectedTierId,
    billingCycle
  );

  return (
    <section
      id="tarifario-software"
      aria-labelledby="software-pricing-heading"
      data-testid="software-pricing-section"
      className="relative py-16 sm:py-22 border-t border-[#0B2B4C]/8 bg-gradient-to-b from-white/70 via-[#F2F7FB]/55 to-[#F2F7FB]/85"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <header className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center justify-center gap-2 sm:gap-3 mb-3.5">
            <span className="h-[2px] w-3 sm:w-7 bg-[#E5A924] shrink-0" aria-hidden="true" />
            <p className="font-mono text-[9.5px] sm:text-xs font-semibold tracking-[0.09em] sm:tracking-[0.16em] text-[#1E6B9E] uppercase whitespace-nowrap">
              PLANES Y LICENCIAS · PRECIOS CON IGV INCLUIDO
            </p>
            <span className="h-[2px] w-3 sm:w-7 bg-[#E5A924] shrink-0" aria-hidden="true" />
          </div>

          <h2
            id="software-pricing-heading"
            className="text-[clamp(1.75rem,3.3vw,2.85rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#08243E]"
          >
            Elige un aplicativo o potencia tu estudio con un{' '}
            <span className="font-editorial text-[#1E6B9E] text-[1.1em]">pack integral</span>.
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed max-w-2xl mx-auto">
            Tarifas transparentes en soles con IGV (18%) incluido. Escala por volumen de RUCs o
            ahorra hasta 30% combinando el ecosistema completo.
          </p>
        </header>

        {/* Double Centered Interactive Controls */}
        <div className="mt-8 sm:mt-10 flex flex-col items-center gap-3.5">
          {/* Control 1: Mode Tabs (Packs vs Individual) */}
          <div
            role="tablist"
            aria-label="Modalidad del tarifario de software"
            className="inline-flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-1 p-1.5 rounded-2xl sm:rounded-full bg-white/80 backdrop-blur-xl shadow-[0_12px_34px_rgba(11,43,76,0.07)] border border-white/90 w-full max-w-xs sm:w-auto sm:max-w-none"
          >
            {(
              [
                { id: 'packs', label: 'Packs con Ahorro (Hasta 30%)' },
                { id: 'individual', label: 'Por Aplicativo Individual' },
              ] as const
            ).map((tab) => {
              const isActive = viewMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  data-testid={`pricing-mode-${tab.id}`}
                  onClick={() => setViewMode(tab.id)}
                  className={`relative rounded-xl sm:rounded-full px-4 sm:px-6 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#0B2B4C] text-white shadow-[0_8px_22px_rgba(11,43,76,0.18)]'
                      : 'text-[#334155] hover:text-[#08243E]'
                  }`}
                >
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Control 2: Billing Switch (Mensual vs Anual) */}
          <div
            role="group"
            aria-label="Periodo de facturación"
            className="inline-flex items-center gap-1 p-1 rounded-full bg-white/75 backdrop-blur-lg shadow-[0_8px_24px_rgba(11,43,76,0.06)] border border-white/90"
          >
            <button
              type="button"
              aria-pressed={billingCycle === 'monthly'}
              data-testid="billing-monthly-btn"
              onClick={() => setBillingCycle('monthly')}
              className={`relative rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                billingCycle === 'monthly'
                  ? 'bg-[#F2F7FB] text-[#08243E] shadow-xs border border-[#0B2B4C]/10'
                  : 'text-[#475569] hover:text-[#08243E]'
              }`}
            >
              <span className="relative z-10">Mensual</span>
            </button>

            <button
              type="button"
              aria-pressed={billingCycle === 'annual'}
              data-testid="billing-annual-btn"
              onClick={() => setBillingCycle('annual')}
              className={`relative inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                billingCycle === 'annual'
                  ? 'bg-[#FEF8E7] text-[#08243E] shadow-xs border border-[#E5A924]/45'
                  : 'text-[#475569] hover:text-[#08243E]'
              }`}
            >
              <span className="relative z-10">Anual</span>
              <span className="relative z-10 rounded-full bg-[#E5A924] text-[#08243E] font-mono text-[10px] font-bold px-2 py-0.5 whitespace-nowrap">
                -17% · 2 meses gratis
              </span>
            </button>
          </div>
        </div>

        {/* Active Pricing View */}
        <div className="mt-10 sm:mt-12">
          {/* VISTA 1: PACKS CON AHORRO (3 CARDS) */}
          {viewMode === 'packs' && (
            <div
              key="view-packs"
              data-testid="pricing-packs-grid"
              className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch"
            >
              {SOFTWARE_PACKS.map((pack) => {
                const selectedTierId = packTiers[pack.id];
                const computed = computePackPricing(pack, selectedTierId, billingCycle);
                const waHref = buildPackWhatsAppUrl(pack, selectedTierId, billingCycle);
                const isFeatured = Boolean(pack.featured);

                return (
                  <article
                    key={pack.id}
                    data-testid={`pack-card-${pack.id}`}
                    className={`relative rounded-3xl p-7 flex flex-col justify-between transition-transform duration-300 ${
                      isFeatured
                        ? 'bg-gradient-to-br from-[#0B2B4C] to-[#123A5E] text-white shadow-[0_28px_70px_rgba(11,43,76,0.22)] lg:-translate-y-2'
                        : 'bg-white/75 backdrop-blur-xl text-[#08243E] border border-white/85 shadow-[0_20px_55px_rgba(11,43,76,0.08)]'
                    }`}
                  >
                    <div>
                      {/* Top Badges Row */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center rounded-full px-3 py-1 font-mono text-[11px] font-bold tracking-wide ${
                            isFeatured
                              ? 'bg-[#E5A924] text-[#08243E]'
                              : 'bg-[#FEF8E7] text-[#8A5A00]'
                          }`}
                        >
                          {pack.featuredLabel ?? pack.savingsBadge}
                        </span>
                        {isFeatured && (
                          <span className="font-mono text-[11px] font-semibold text-[#E5A924]">
                            {pack.savingsBadge}
                          </span>
                        )}
                      </div>

                      {/* Pack Title & Included Stack */}
                      <h3
                        className={`mt-4 text-xl sm:text-2xl font-bold tracking-tight ${
                          isFeatured ? 'text-white' : 'text-[#08243E]'
                        }`}
                      >
                        {pack.name}
                      </h3>
                      <p
                        className={`mt-1.5 text-xs sm:text-sm leading-relaxed ${
                          isFeatured ? 'text-slate-200' : 'text-[#475569]'
                        }`}
                      >
                        {pack.subtitle}
                      </p>

                      {/* Scale Mini Pill Selector (supports 2 or 3 tiers cleanly) */}
                      {pack.tiers.length > 1 ? (
                        <div
                          role="group"
                          aria-label={`Escala de capacidad para ${pack.name}`}
                          className={`mt-5 inline-flex flex-wrap items-center gap-1 p-1 rounded-2xl sm:rounded-full ${
                            isFeatured ? 'bg-white/12' : 'bg-[#F2F7FB]'
                          }`}
                        >
                          {pack.tiers.map((tier) => {
                            const active = tier.id === computed.tier.id;
                            return (
                              <button
                                key={tier.id}
                                type="button"
                                aria-pressed={active}
                                data-testid={`pack-${pack.id}-tier-${tier.id}`}
                                onClick={() => handleSelectPackTier(pack.id, tier.id)}
                                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                                  active
                                    ? isFeatured
                                      ? 'bg-white text-[#08243E] shadow-xs'
                                      : 'bg-[#0B2B4C] text-white shadow-xs'
                                    : isFeatured
                                      ? 'text-slate-200 hover:text-white'
                                      : 'text-[#475569] hover:text-[#08243E]'
                                }`}
                              >
                                {tier.label}
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="mt-5">
                          <span
                            className={`inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                              isFeatured
                                ? 'bg-white/12 text-white'
                                : 'bg-[#F2F7FB] text-[#1E6B9E]'
                            }`}
                          >
                            {computed.tier.label}
                          </span>
                        </div>
                      )}

                      <p
                        className={`mt-2.5 font-mono text-[11px] ${
                          isFeatured ? 'text-slate-300' : 'text-[#475569]'
                        }`}
                      >
                        {computed.tier.capacityNote}
                      </p>

                      {/* Animated Price Readout */}
                      <div
                        className={`mt-5 pt-5 border-t ${
                          isFeatured ? 'border-white/12' : 'border-[#0B2B4C]/8'
                        }`}
                      >
                        <div className="flex items-baseline gap-2.5">
                          <span
                            className={`font-mono text-sm line-through tabular-nums ${
                              isFeatured ? 'text-slate-300/80' : 'text-[#64748B]'
                            }`}
                          >
                            Antes {formatPenCurrency(computed.referencePrice)}
                          </span>
                          <span
                            data-testid={`pack-${pack.id}-savings`}
                            className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold tabular-nums ${
                              isFeatured
                                ? 'bg-[#E5A924]/20 text-[#E5A924]'
                                : 'bg-emerald-500/12 text-emerald-800'
                            }`}
                          >
                            {computed.savingsLabel}
                          </span>
                        </div>

                        <motion.div
                          key={`${pack.id}-${computed.tier.id}-${billingCycle}`}
                          initial={{ opacity: 0.4, y: prefersReducedMotion ? 0 : 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.22 }}
                          className="mt-2 flex items-baseline gap-1.5"
                        >
                          <span
                            data-testid={`pack-${pack.id}-price`}
                            className={`font-mono text-3xl sm:text-4xl font-bold tracking-tight tabular-nums ${
                              isFeatured ? 'text-white' : 'text-[#08243E]'
                            }`}
                          >
                            {formatPenCurrency(computed.price)}
                          </span>
                          <span
                            className={`font-mono text-sm font-medium ${
                              isFeatured ? 'text-slate-200' : 'text-[#475569]'
                            }`}
                          >
                            {computed.periodSuffix}
                          </span>
                        </motion.div>

                        <p
                          className={`mt-1 text-[11px] font-mono ${
                            isFeatured ? 'text-slate-300' : 'text-[#475569]'
                          }`}
                        >
                          IGV (18%) incluido ·{' '}
                          {billingCycle === 'annual'
                            ? 'Pago anual (2 meses gratis)'
                            : 'Sin permanencia forzosa'}
                        </p>

                        {pack.annualBonusNote && (
                          <p
                            className={`mt-2.5 inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[11px] font-semibold ${
                              billingCycle === 'annual'
                                ? 'bg-[#FEF8E7] text-[#8A5A00]'
                                : 'bg-[#F2F7FB] text-[#1E6B9E]'
                            }`}
                          >
                            <Sparkles
                              className="w-3.5 h-3.5 text-[#E5A924] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{pack.annualBonusNote}</span>
                          </p>
                        )}
                      </div>

                      {/* Included List */}
                      <ul className="mt-6 space-y-2.5 text-xs sm:text-[13px]">
                        {pack.included.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              className={`inline-flex items-center justify-center w-4 h-4 rounded-full mt-0.5 shrink-0 ${
                                isFeatured
                                  ? 'bg-[#E5A924]/20 text-[#E5A924]'
                                  : 'bg-[#F2F7FB] text-[#1E6B9E]'
                              }`}
                              aria-hidden="true"
                            >
                              <Check className="w-3 h-3" />
                            </span>
                            <span
                              className={
                                isFeatured
                                  ? 'text-slate-100 leading-snug'
                                  : 'text-[#334155] leading-snug'
                              }
                            >
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Direct WhatsApp CTA */}
                    <div className="mt-7 pt-5 border-t border-current/10">
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid={`pack-${pack.id}-cta`}
                        className={`w-full inline-flex items-center justify-center gap-2.5 rounded-full px-5 py-3 text-sm font-bold transition-colors ${
                          isFeatured
                            ? 'bg-[#E5A924] text-[#08243E] hover:bg-[#F0BC44] shadow-[0_12px_28px_rgba(229,169,36,0.28)]'
                            : 'bg-[#25D366] text-white hover:bg-[#1EBE5D] shadow-[0_10px_24px_rgba(37,211,102,0.26)]'
                        }`}
                      >
                        <OfficialWhatsAppIcon className="w-4 h-4 shrink-0" />
                        <span>Solicitar {pack.name}</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* VISTA 2: CONFIGURADOR INTERACTIVO POR APLICATIVO INDIVIDUAL (6 SOLUCIONES) */}
          {viewMode === 'individual' && (
            <div
              key="view-individual"
              data-testid="pricing-individual-configurator"
              className="max-w-5xl mx-auto space-y-5"
            >
              {/* Interactive 6-Solution Selector Rail */}
              <div
                role="tablist"
                aria-label="Seleccionar aplicativo individual ATLOB"
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5"
              >
                {SOFTWARE_INDIVIDUAL_PLANS.map((plan) => {
                  const isActive = plan.id === activeIndividualPlan.id;
                  const Icon = PLAN_ICONS[plan.id] ?? Layers;
                  const previewSub =
                    plan.pricingMode === 'subscription'
                      ? computeIndividualSubscriptionPricing(
                          plan,
                          individualTiers[plan.id],
                          billingCycle
                        )
                      : null;
                  const previewProj =
                    plan.pricingMode === 'project'
                      ? plan.projectOptions?.find((o) => o.id === individualTiers[plan.id]) ??
                        plan.projectOptions?.[0]
                      : undefined;

                  const previewPrice = previewSub
                    ? `Desde ${formatPenCurrency(previewSub.price)}${previewSub.periodSuffix}`
                    : previewProj
                      ? `${previewProj.pricePrefix ? 'Desde ' : ''}${formatPenCurrency(
                          previewProj.priceAmount
                        )}`
                      : '';

                  return (
                    <button
                      key={plan.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      data-testid={`individual-tab-${plan.id}`}
                      onClick={() => setActiveIndividualId(plan.id)}
                      className={`relative rounded-2xl p-3.5 text-left transition-all cursor-pointer border ${
                        isActive
                          ? 'bg-gradient-to-br from-[#0B2B4C] to-[#123A5E] text-white border-[#0B2B4C] shadow-[0_16px_38px_rgba(11,43,76,0.18)] -translate-y-0.5'
                          : 'bg-white/75 backdrop-blur-lg text-[#08243E] border-white/90 shadow-[0_8px_24px_rgba(11,43,76,0.05)] hover:bg-white hover:shadow-[0_12px_30px_rgba(11,43,76,0.09)]'
                      }`}
                    >
                      <div className="relative z-10 flex flex-col justify-between h-full gap-2">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center justify-center w-7 h-7 rounded-lg ${
                              isActive
                                ? 'bg-white/12 text-[#E5A924]'
                                : 'bg-[#F2F7FB] text-[#1E6B9E]'
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                          <span
                            className={`font-mono text-[10px] font-bold tabular-nums ${
                              isActive ? 'text-[#E5A924]' : 'text-[#475569]'
                            }`}
                          >
                            {plan.step}
                          </span>
                        </div>

                        <div>
                          <p
                            className={`text-xs sm:text-[13px] font-bold leading-snug ${
                              isActive ? 'text-white' : 'text-[#08243E]'
                            }`}
                          >
                            {plan.id === 'a-medida' ? 'A Medida' : plan.name}
                          </p>
                          <p
                            className={`mt-0.5 font-mono text-[10.5px] tabular-nums ${
                              isActive ? 'text-slate-200' : 'text-[#1E6B9E] font-semibold'
                            }`}
                          >
                            {previewPrice}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Main 2-Column Interactive Glass Stage */}
              <div
                role="tabpanel"
                data-testid={`individual-stage-${activeIndividualPlan.id}`}
                className="rounded-[28px] bg-white/75 backdrop-blur-2xl border border-white/90 shadow-[0_24px_64px_rgba(11,43,76,0.09)] p-5 sm:p-7 lg:p-8"
              >
                <motion.div
                  key={activeIndividualPlan.id}
                  initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch"
                >
                  {/* LEFT COLUMN (7 cols): Interactive Tier Cards + Dynamic Inclusions */}
                  <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1E6B9E] bg-[#F2F7FB] px-3 py-1 rounded-full tabular-nums">
                          Solución {activeIndividualPlan.step} / 06
                        </span>
                        {activeIndividualPlan.badge && (
                          <span className="rounded-full bg-[#FEF8E7] text-[#8A5A00] px-3 py-1 font-mono text-[11px] font-semibold">
                            {activeIndividualPlan.badge}
                          </span>
                        )}
                      </div>

                      <h3
                        data-testid="individual-active-title"
                        className="mt-3 text-2xl sm:text-[1.7rem] font-bold tracking-tight text-[#08243E]"
                      >
                        {activeIndividualPlan.name}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                        {activeIndividualPlan.tagline}
                      </p>

                      {/* Selectable Tier Cards Grid */}
                      <div className="mt-5">
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#475569] mb-2.5">
                          {activeIndividualPlan.pricingMode === 'subscription'
                            ? '1. Elige la escala de capacidad:'
                            : '1. Elige el alcance de tu proyecto:'}
                        </p>

                        {activeIndividualPlan.pricingMode === 'subscription' && (
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            {activeIndividualPlan.subscriptionTiers?.map((tier) => {
                              const isSelected = tier.id === activeSubPricing?.tier.id;
                              const tierPrice =
                                billingCycle === 'annual'
                                  ? tier.annualPrice
                                  : tier.monthlyPrice;
                              const suffix = billingCycle === 'annual' ? '/año' : '/mes';

                              return (
                                <button
                                  key={tier.id}
                                  type="button"
                                  aria-pressed={isSelected}
                                  data-testid={`ind-${activeIndividualPlan.id}-chip-${tier.id}`}
                                  onClick={() =>
                                    handleSelectIndividualTier(
                                      activeIndividualPlan.id,
                                      tier.id
                                    )
                                  }
                                  className={`group rounded-2xl p-4 text-left transition-all cursor-pointer border flex flex-col justify-between gap-2 ${
                                    isSelected
                                      ? 'bg-[#0B2B4C] text-white border-[#0B2B4C] shadow-[0_14px_32px_rgba(11,43,76,0.18)] -translate-y-0.5'
                                      : 'bg-white/90 text-[#08243E] border-[#0B2B4C]/10 hover:border-[#1E6B9E] hover:bg-white'
                                  }`}
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="text-xs sm:text-sm font-bold">
                                      {tier.label}
                                    </span>
                                    <span
                                      className={`inline-flex items-center justify-center w-4 h-4 rounded-full transition-colors ${
                                        isSelected
                                          ? 'bg-[#E5A924] text-[#08243E]'
                                          : 'bg-[#F2F7FB] text-transparent group-hover:bg-[#1E6B9E]/15'
                                      }`}
                                      aria-hidden="true"
                                    >
                                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                                    </span>
                                  </div>

                                  <p
                                    className={`font-mono text-[11px] ${
                                      isSelected ? 'text-[#E5A924]' : 'text-[#475569]'
                                    }`}
                                  >
                                    {tier.capacity}
                                  </p>

                                  <p
                                    className={`pt-2 border-t font-mono text-base font-bold tabular-nums ${
                                      isSelected
                                        ? 'border-white/15 text-white'
                                        : 'border-[#0B2B4C]/8 text-[#08243E]'
                                    }`}
                                  >
                                    {formatPenCurrency(tierPrice)}
                                    <span
                                      className={`text-[11px] font-medium ${
                                        isSelected ? 'text-slate-300' : 'text-[#475569]'
                                      }`}
                                    >
                                      {suffix}
                                    </span>
                                  </p>
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {activeIndividualPlan.pricingMode === 'project' && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {activeIndividualPlan.projectOptions?.map((opt) => {
                              const isSelected = opt.id === activeProjectOpt?.id;
                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  aria-pressed={isSelected}
                                  data-testid={`ind-${activeIndividualPlan.id}-chip-${opt.id}`}
                                  onClick={() =>
                                    handleSelectIndividualTier(
                                      activeIndividualPlan.id,
                                      opt.id
                                    )
                                  }
                                  className={`group rounded-2xl p-4 text-left transition-all cursor-pointer border flex flex-col justify-between gap-2 ${
                                    isSelected
                                      ? 'bg-[#0B2B4C] text-white border-[#0B2B4C] shadow-[0_14px_32px_rgba(11,43,76,0.18)] -translate-y-0.5'
                                      : 'bg-white/90 text-[#08243E] border-[#0B2B4C]/10 hover:border-[#1E6B9E] hover:bg-white'
                                  }`}
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="text-xs sm:text-sm font-bold">
                                      {opt.label}
                                    </span>
                                    <span
                                      className={`inline-flex items-center justify-center w-4 h-4 rounded-full ${
                                        isSelected
                                          ? 'bg-[#E5A924] text-[#08243E]'
                                          : 'bg-[#F2F7FB] text-transparent'
                                      }`}
                                      aria-hidden="true"
                                    >
                                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                                    </span>
                                  </div>

                                  <p
                                    className={`text-xs leading-snug ${
                                      isSelected ? 'text-slate-200' : 'text-[#475569]'
                                    }`}
                                  >
                                    {opt.scopeDetail}
                                  </p>

                                  <p
                                    className={`pt-2 border-t font-mono text-base font-bold tabular-nums ${
                                      isSelected
                                        ? 'border-white/15 text-[#E5A924]'
                                        : 'border-[#0B2B4C]/8 text-[#08243E]'
                                    }`}
                                  >
                                    {opt.pricePrefix ? `${opt.pricePrefix} ` : ''}
                                    {formatPenCurrency(opt.priceAmount)}{' '}
                                    <span
                                      className={`text-[11px] font-medium ${
                                        isSelected ? 'text-slate-200' : 'text-[#475569]'
                                      }`}
                                    >
                                      {opt.priceSuffix}
                                    </span>
                                  </p>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>

                      {/* Concrete Inclusions */}
                      <div className="mt-5 rounded-2xl bg-[#F2F7FB]/80 p-4">
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1E6B9E] mb-2.5">
                          Qué evidencia y resuelve esta licencia
                        </p>
                        <ul className="space-y-2 text-xs sm:text-[13px] text-[#334155]">
                          {(PLAN_HIGHLIGHTS[activeIndividualPlan.id] ?? []).map((point) => (
                            <li key={point} className="flex items-start gap-2.5">
                              <span
                                className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-white text-[#1E6B9E] shadow-xs mt-0.5 shrink-0"
                                aria-hidden="true"
                              >
                                <Check className="w-2.5 h-2.5" />
                              </span>
                              <span className="leading-snug">{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Direct Switch to Packs View ("+ Combinar con otro aplicativo") */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#0B2B4C]/8">
                      <button
                        type="button"
                        onClick={() => setViewMode('packs')}
                        data-testid={`combine-toggle-${activeIndividualPlan.id}`}
                        className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer border bg-white text-[#0B2B4C] border-[#0B2B4C]/12 hover:border-[#1E6B9E] hover:bg-[#F2F7FB]"
                      >
                        <Plus className="w-3.5 h-3.5 text-[#1E6B9E]" aria-hidden="true" />
                        <span>Combinar con otro aplicativo</span>
                      </button>

                      {activeIndividualPlan.footerNote && (
                        <span className="font-mono text-[11px] text-[#1E6B9E]">
                          {activeIndividualPlan.footerNote}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* RIGHT COLUMN (5 cols): Executive Summary & Live Action Card */}
                  <aside className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#0B2B4C] to-[#123A5E] text-white p-6 sm:p-7 flex flex-col justify-between shadow-[0_20px_50px_rgba(11,43,76,0.20)]">
                    <div>
                      <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/12">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E5A924]">
                          Resumen seleccionado
                        </span>
                        <span className="font-mono text-[11px] text-slate-300">
                          {activeIndividualPlan.pricingMode === 'subscription'
                            ? billingCycle === 'annual'
                              ? 'Plan Anual'
                              : 'Plan Mensual'
                            : 'Por proyecto'}
                        </span>
                      </div>

                      <div className="mt-4">
                        <p className="text-lg font-bold text-white">
                          {activeIndividualPlan.name}
                        </p>
                        <p className="mt-1 font-mono text-xs text-slate-200">
                          {activeSubPricing
                            ? `${activeSubPricing.tier.label} · ${activeSubPricing.tier.capacity}`
                            : activeProjectOpt?.label}
                        </p>
                      </div>

                      {/* Large Animated Price Readout */}
                      <div className="mt-5 pt-5 border-t border-white/12">
                        {activeSubPricing && (
                          <motion.div
                            key={`${activeIndividualPlan.id}-${activeSubPricing.tier.id}-${billingCycle}`}
                            initial={{ opacity: 0.4, y: prefersReducedMotion ? 0 : 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.22 }}
                          >
                            {activeSubPricing.referencePrice && (
                              <span className="inline-block font-mono text-xs text-slate-300 line-through tabular-nums mb-1">
                                Antes {formatPenCurrency(activeSubPricing.referencePrice)}/año
                              </span>
                            )}
                            <div className="flex items-baseline gap-1.5">
                              <span
                                data-testid={`ind-${activeIndividualPlan.id}-price`}
                                className="font-mono text-3xl sm:text-4xl font-bold text-white tabular-nums"
                              >
                                {formatPenCurrency(activeSubPricing.price)}
                              </span>
                              <span className="font-mono text-sm text-slate-200">
                                {activeSubPricing.periodSuffix}
                              </span>
                            </div>
                            <p className="mt-1.5 font-mono text-[11px] text-[#E5A924]">
                              {activeSubPricing.savingsNote ??
                                'IGV (18%) incluido · Activación rápida'}
                            </p>
                          </motion.div>
                        )}

                        {activeProjectOpt && (
                          <motion.div
                            key={`${activeIndividualPlan.id}-${activeProjectOpt.id}`}
                            initial={{ opacity: 0.4, y: prefersReducedMotion ? 0 : 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.22 }}
                          >
                            {activeProjectOpt.pricePrefix && (
                              <span className="block font-mono text-[11px] uppercase tracking-wider text-[#E5A924] font-semibold">
                                {activeProjectOpt.pricePrefix}
                              </span>
                            )}
                            <div className="flex items-baseline gap-1.5 mt-0.5">
                              <span
                                data-testid={`ind-${activeIndividualPlan.id}-price`}
                                className="font-mono text-3xl sm:text-4xl font-bold text-white tabular-nums"
                              >
                                {formatPenCurrency(activeProjectOpt.priceAmount)}
                              </span>
                              <span className="font-mono text-xs text-slate-200">
                                {activeProjectOpt.priceSuffix}
                              </span>
                            </div>
                            <p className="mt-1.5 font-mono text-[11px] text-slate-300">
                              IGV (18%) incluido · Evaluación inicial sin costo
                            </p>
                          </motion.div>
                        )}
                      </div>

                      <div className="mt-5 space-y-3">
                        <dl className="grid grid-cols-2 gap-2.5">
                          <div className="rounded-xl bg-white/8 border border-white/10 px-3 py-2.5">
                            <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-300">
                              Capacidad
                            </dt>
                            <dd className="mt-0.5 font-mono text-xs font-semibold text-white">
                              {activeSubPricing
                                ? activeSubPricing.tier.capacity
                                : activeProjectOpt?.label}
                            </dd>
                          </div>
                          <div className="rounded-xl bg-white/8 border border-white/10 px-3 py-2.5">
                            <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-300">
                              Seguridad SOL
                            </dt>
                            <dd className="mt-0.5 font-mono text-xs font-semibold text-[#E5A924]">
                              Usuario secundario
                            </dd>
                          </div>
                        </dl>

                        <div className="rounded-xl bg-white/8 border border-white/12 px-3.5 py-2.5 flex items-center justify-between gap-2 text-[11px]">
                          <span className="text-slate-200 leading-snug">
                            ¿Necesitas 2 o más sistemas? Ahorra hasta 30% en Pack.
                          </span>
                          <button
                            type="button"
                            data-testid="switch-to-packs-btn"
                            onClick={() => setViewMode('packs')}
                            className="shrink-0 font-mono font-bold text-[#E5A924] hover:underline cursor-pointer"
                          >
                            Ver Packs →
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Primary Direct Action for Active Solution */}
                    <div className="mt-6 pt-5 border-t border-white/12 space-y-3">
                      <a
                        href={activeIndividualWaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid={`ind-${activeIndividualPlan.id}-cta`}
                        className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white px-5 py-3 text-sm font-bold shadow-[0_12px_28px_rgba(37,211,102,0.32)] transition-colors"
                      >
                        <OfficialWhatsAppIcon className="w-4 h-4 shrink-0" />
                        <span>
                          {activeIndividualPlan.pricingMode === 'subscription'
                            ? `Solicitar ${activeIndividualPlan.name}`
                            : `Cotizar ${
                                activeIndividualPlan.id === 'a-medida'
                                  ? 'mi proyecto'
                                  : activeIndividualPlan.name
                              }`}
                        </span>
                      </a>

                      <p className="flex items-center justify-center gap-1.5 font-mono text-[11px] text-slate-300">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#E5A924]" aria-hidden="true" />
                        <span>Boleta o factura electrónica · Soporte directo</span>
                      </p>
                    </div>
                  </aside>
                </motion.div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Transparency & Exclusive Benefits Strip (INDECOPI Art. 4.1 Ley N.° 29571) */}
        <div
          data-testid="pricing-transparency-banner"
          className="mt-10 sm:mt-12 max-w-5xl mx-auto rounded-3xl bg-[#FEF8E7]/85 backdrop-blur-md border border-[#E5A924]/35 p-6 sm:p-7 shadow-[0_16px_42px_rgba(11,43,76,0.05)]"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-3 text-xs sm:text-sm text-[#08243E]">
              <div className="flex items-start gap-3">
                <span
                  className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#E5A924]/25 text-[#8A5A00] shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  <ReceiptText className="w-4 h-4" />
                </span>
                <p className="leading-relaxed">
                  <strong className="font-bold">
                    Transparencia comercial (Art. 4.1 Ley N.° 29571):
                  </strong>{' '}
                  Todos los precios están expresados en soles (S/) e incluyen IGV (18%). Emitimos
                  boleta o factura electrónica.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <span
                  className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#0B2B4C] text-[#E5A924] shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  <Gift className="w-4 h-4" />
                </span>
                <p className="leading-relaxed">
                  <strong className="font-bold">Beneficio exclusivo:</strong> clientes de
                  Contabilidad Mensual ATLOB acceden a <strong>30% de descuento en packs</strong> o{' '}
                  <strong>ATLOB Buzón incluido</strong>. Solicita una demostración guiada gratuita
                  de 15 minutos.
                </p>
              </div>
            </div>

            <a
              href={guidedDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="pricing-guided-demo-cta"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#0B2B4C] text-white hover:bg-[#1E6B9E] transition-colors pl-5 pr-2 py-2.5 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 self-start lg:self-center shadow-[0_12px_28px_rgba(11,43,76,0.16)]"
            >
              <CalendarCheck2 className="w-4 h-4 text-[#E5A924] shrink-0" aria-hidden="true" />
              <span>Demo guiada gratuita (15 min)</span>
              <span
                className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#E5A924] text-[#08243E]"
                aria-hidden="true"
              >
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
