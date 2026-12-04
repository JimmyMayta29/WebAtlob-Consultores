import {
  CUSTOM_SOFTWARE_CHIPS,
  SOFTWARE_CATALOG,
  SOFTWARE_INDIVIDUAL_PLANS,
  type BillingCycle,
  type CustomSoftwareChip,
  type IndividualProjectOption,
  type IndividualSubscriptionTier,
  type SoftwareIndividualPlan,
  type SoftwarePackItem,
  type SoftwarePackTier,
  type SoftwareStation,
  type SoftwareStationId,
} from '../data/atlobData';
import { buildWhatsAppUrl, formatPenCurrency } from './atlobLogic';

export interface WheelTransitionResult {
  nextIndex: number;
  direction: -1 | 0 | 1;
  changed: boolean;
  shouldPreventScroll: boolean;
}

export interface SyncSimulationSnapshot {
  runCount: number;
  validatedCpe: number;
  xmlDownloaded: number;
  spotMatchPct: number;
  pdtProgressPct: number;
  batchLabel: string;
}

/**
 * Pure wheel-scroll state machine for the central glassmorphism card.
 * - Never traps page scroll at the boundaries:
 *   - Scrolling up at station 01 (index 0) releases normal page scroll.
 *   - Scrolling down at station 05 (index total - 1) releases normal page scroll.
 * - Between stations, switches smoothly with a cooldown debounce (~450ms)
 *   and prevents default page scrolling during the transition.
 */
export function resolveWheelStationTransition(
  currentIndex: number,
  total: number,
  deltaY: number,
  elapsedMs: number,
  cooldownMs = 450,
  minDeltaY = 12
): WheelTransitionResult {
  if (total <= 1 || Math.abs(deltaY) < minDeltaY) {
    return {
      nextIndex: currentIndex,
      direction: 0,
      changed: false,
      shouldPreventScroll: false,
    };
  }

  const scrollingDown = deltaY > 0;

  if (scrollingDown && currentIndex >= total - 1) {
    return {
      nextIndex: currentIndex,
      direction: 0,
      changed: false,
      shouldPreventScroll: false,
    };
  }

  if (!scrollingDown && currentIndex <= 0) {
    return {
      nextIndex: currentIndex,
      direction: 0,
      changed: false,
      shouldPreventScroll: false,
    };
  }

  if (elapsedMs < cooldownMs) {
    return {
      nextIndex: currentIndex,
      direction: 0,
      changed: false,
      shouldPreventScroll: true,
    };
  }

  const direction: -1 | 1 = scrollingDown ? 1 : -1;
  return {
    nextIndex: Math.min(total - 1, Math.max(0, currentIndex + direction)),
    direction,
    changed: true,
    shouldPreventScroll: true,
  };
}

/**
 * Pure horizontal swipe resolver for mobile touch gestures on the glass card.
 */
export function resolveSwipeStationTransition(
  currentIndex: number,
  total: number,
  deltaX: number,
  deltaY: number,
  minSwipePx = 44
): { nextIndex: number; direction: -1 | 0 | 1; changed: boolean } {
  if (total <= 1 || Math.abs(deltaX) < minSwipePx || Math.abs(deltaX) <= Math.abs(deltaY)) {
    return { nextIndex: currentIndex, direction: 0, changed: false };
  }

  // Swiping left (deltaX < 0) advances to next station; swiping right rewinds
  const direction: -1 | 1 = deltaX < 0 ? 1 : -1;
  const nextIndex = Math.min(total - 1, Math.max(0, currentIndex + direction));
  if (nextIndex === currentIndex) {
    return { nextIndex: currentIndex, direction: 0, changed: false };
  }

  return { nextIndex, direction, changed: true };
}

export function findSoftwareStationIndex(stationId?: SoftwareStationId | null): number {
  if (!stationId) return 0;
  const normalizedId = stationId === 'panel-bi' ? 'panel' : stationId;
  const idx = SOFTWARE_CATALOG.findIndex((item) => item.id === normalizedId);
  return idx >= 0 ? idx : 0;
}

export function buildCustomScenarioWhatsAppUrl(
  scenarioLabel: string,
  formatLabel: string
): string {
  return buildWhatsAppUrl(
    `Hola ATLOB Consultores, quisiera solicitar un diagnóstico para un sistema a medida enfocado en "${scenarioLabel}" en formato ${formatLabel}.`
  );
}

export function buildStationWhatsAppUrl(
  station: SoftwareStation,
  customChipId?: CustomSoftwareChip['id']
): string {
  if (station.id === 'a-medida' && customChipId) {
    const chip = CUSTOM_SOFTWARE_CHIPS.find((item) => item.id === customChipId);
    if (chip) {
      return buildWhatsAppUrl(
        `Hola ATLOB Consultores, deseo cotizar un desarrollo a medida en la modalidad "${chip.label}" adaptado al flujo contable y operativo de mi empresa.`
      );
    }
  }
  return buildWhatsAppUrl(station.whatsappPrompt);
}

export function computeSyncSimulationState(runCount: number): SyncSimulationSnapshot {
  const safeRuns = Math.max(0, Math.floor(runCount));
  const validatedCpe = 1240 + safeRuns * 184;
  const xmlDownloaded = 986 + safeRuns * 142;
  const pdtStages = [84, 92, 97, 100];
  const pdtProgressPct = pdtStages[Math.min(safeRuns, pdtStages.length - 1)];
  const batchLabel =
    safeRuns === 0
      ? 'Lote base · Periodo 2026-09'
      : `Cruce #${safeRuns} verificado · API CPE v2.0`;

  return {
    runCount: safeRuns,
    validatedCpe,
    xmlDownloaded,
    spotMatchPct: 100,
    pdtProgressPct,
    batchLabel,
  };
}

export interface ComputedPackPricing {
  tier: SoftwarePackTier;
  price: number;
  referencePrice: number;
  savingsAmount: number;
  periodSuffix: '/mes' | '/año';
  savingsLabel: string;
  annualNote?: string;
}

export function computePackPricing(
  pack: SoftwarePackItem,
  tierId: string | undefined,
  billingCycle: BillingCycle
): ComputedPackPricing {
  const tier = pack.tiers.find((t) => t.id === tierId) ?? pack.tiers[0];
  if (billingCycle === 'annual') {
    const referenceAnnual = tier.referenceMonthlyPrice * 12;
    const savingsAnnual = Math.max(0, referenceAnnual - tier.annualPrice);
    return {
      tier,
      price: tier.annualPrice,
      referencePrice: referenceAnnual,
      savingsAmount: savingsAnnual,
      periodSuffix: '/año',
      savingsLabel: `Ahorras ${formatPenCurrency(savingsAnnual)}/año`,
      annualNote: pack.annualBonusNote ?? '2 meses gratis incluidos (plan anual)',
    };
  }

  const savingsMonthly = Math.max(0, tier.referenceMonthlyPrice - tier.monthlyPrice);
  return {
    tier,
    price: tier.monthlyPrice,
    referencePrice: tier.referenceMonthlyPrice,
    savingsAmount: savingsMonthly,
    periodSuffix: '/mes',
    savingsLabel: `Ahorras ${formatPenCurrency(savingsMonthly)}/mes`,
  };
}

export interface ComputedIndividualSubPricing {
  tier: IndividualSubscriptionTier;
  price: number;
  referencePrice?: number;
  periodSuffix: '/mes' | '/año';
  savingsNote?: string;
}

export function computeIndividualSubscriptionPricing(
  plan: SoftwareIndividualPlan,
  tierId: string | undefined,
  billingCycle: BillingCycle
): ComputedIndividualSubPricing | null {
  const tiers = plan.subscriptionTiers;
  if (!tiers || tiers.length === 0) return null;
  const tier = tiers.find((t) => t.id === tierId) ?? tiers[0];

  if (billingCycle === 'annual') {
    const fullYear = tier.monthlyPrice * 12;
    const saved = Math.max(0, fullYear - tier.annualPrice);
    return {
      tier,
      price: tier.annualPrice,
      referencePrice: fullYear,
      periodSuffix: '/año',
      savingsNote: `Ahorras ${formatPenCurrency(saved)}/año · 2 meses gratis`,
    };
  }

  return {
    tier,
    price: tier.monthlyPrice,
    periodSuffix: '/mes',
  };
}

export function buildPackWhatsAppUrl(
  pack: SoftwarePackItem,
  tierId: string | undefined,
  billingCycle: BillingCycle
): string {
  const computed = computePackPricing(pack, tierId, billingCycle);
  const periodLabel = billingCycle === 'annual' ? 'Anual' : 'Mensual';
  const amountLabel = `${formatPenCurrency(computed.price)}${computed.periodSuffix} (IGV incluido)`;
  const message = `Hola ATLOB Consultores, deseo adquirir el ${pack.name} — Nivel ${computed.tier.label} (${computed.tier.capacityNote}) en plan ${periodLabel} por ${amountLabel}. Quedo atento para coordinar la activación.`;
  return buildWhatsAppUrl(message);
}

export function buildIndividualPlanWhatsAppUrl(
  plan: SoftwareIndividualPlan,
  selectedId: string | undefined,
  billingCycle: BillingCycle
): string {
  if (plan.pricingMode === 'subscription') {
    const computed = computeIndividualSubscriptionPricing(plan, selectedId, billingCycle);
    if (!computed) {
      return buildWhatsAppUrl(`Hola ATLOB Consultores, deseo información sobre ${plan.name}.`);
    }
    const periodLabel = billingCycle === 'annual' ? 'Anual' : 'Mensual';
    const amountLabel = `${formatPenCurrency(computed.price)}${computed.periodSuffix} (IGV incluido)`;
    return buildWhatsAppUrl(
      `Hola ATLOB Consultores, deseo adquirir la licencia individual de ${plan.name} — Nivel ${computed.tier.label} (${computed.tier.capacity}) en plan ${periodLabel} por ${amountLabel}.`
    );
  }

  const options: IndividualProjectOption[] = plan.projectOptions ?? [];
  const selected = options.find((o) => o.id === selectedId) ?? options[0];
  if (!selected) {
    return buildWhatsAppUrl(`Hola ATLOB Consultores, deseo cotizar ${plan.name}.`);
  }
  const priceText = `${selected.pricePrefix ? `${selected.pricePrefix} ` : ''}${formatPenCurrency(selected.priceAmount)} ${selected.priceSuffix}`.trim();
  return buildWhatsAppUrl(
    `Hola ATLOB Consultores, deseo solicitar cotización para ${plan.name} — Opción "${selected.label}" (${priceText}, IGV incluido).`
  );
}

export function buildGuidedDemoWhatsAppUrl(): string {
  return buildWhatsAppUrl(
    'Hola ATLOB Consultores, deseo agendar una demostración guiada gratuita de 15 minutos del ecosistema ATLOB Software y consultar los beneficios para clientes de Contabilidad Mensual.'
  );
}

export interface IndividualBundleSummary {
  count: number;
  subscriptionTotal: number;
  projectItemsCount: number;
  periodSuffix: '/mes' | '/año';
  suggestedPackName: string | null;
  suggestedPackNote: string | null;
}

export function computeIndividualBundleSummary(
  selectedPlanIds: SoftwareStationId[],
  selectedTiers: Record<string, string>,
  billingCycle: BillingCycle
): IndividualBundleSummary {
  const uniqueIds = Array.from(new Set(selectedPlanIds));
  let subscriptionTotal = 0;
  let projectItemsCount = 0;

  for (const id of uniqueIds) {
    const plan = SOFTWARE_INDIVIDUAL_PLANS.find((p) => p.id === id);
    if (!plan) continue;
    if (plan.pricingMode === 'subscription') {
      const computed = computeIndividualSubscriptionPricing(plan, selectedTiers[id], billingCycle);
      if (computed) subscriptionTotal += computed.price;
    } else {
      projectItemsCount += 1;
    }
  }

  const hasBuzon = uniqueIds.includes('buzon');
  const hasSync = uniqueIds.includes('sync');
  const hasPanel = uniqueIds.includes('panel') || uniqueIds.includes('panel-bi');
  const hasPlanillas = uniqueIds.includes('planillas');
  const hasErp = uniqueIds.includes('erp');

  let suggestedPackName: string | null = null;
  let suggestedPackNote: string | null = null;

  if (hasErp && (hasBuzon || hasSync || hasPanel || hasPlanillas)) {
    suggestedPackName = 'Pack Ecosistema Total ATLOB';
    suggestedPackNote = 'Con este pack ahorras ~31% frente a licencias por separado.';
  } else if ((hasPanel || hasPlanillas) && (hasBuzon || hasSync)) {
    suggestedPackName = 'Pack Estudio Operativo';
    suggestedPackNote = 'Combinando tus sistemas en Pack Estudio Operativo ahorras ~26%.';
  } else if (hasBuzon && hasSync) {
    suggestedPackName = 'Pack Dúo SUNAT';
    suggestedPackNote = 'El Pack Dúo SUNAT incluye ambos sistemas con ~20% de ahorro.';
  }

  return {
    count: uniqueIds.length,
    subscriptionTotal,
    projectItemsCount,
    periodSuffix: billingCycle === 'annual' ? '/año' : '/mes',
    suggestedPackName,
    suggestedPackNote,
  };
}

export function buildMultiIndividualWhatsAppUrl(
  selectedPlanIds: SoftwareStationId[],
  selectedTiers: Record<string, string>,
  billingCycle: BillingCycle
): string {
  const uniqueIds = Array.from(new Set(selectedPlanIds));
  if (uniqueIds.length === 0) {
    return buildGuidedDemoWhatsAppUrl();
  }
  const periodLabel = billingCycle === 'annual' ? 'Anual' : 'Mensual';
  const lines: string[] = [];

  for (const id of uniqueIds) {
    const plan = SOFTWARE_INDIVIDUAL_PLANS.find((p) => p.id === id);
    if (!plan) continue;
    if (plan.pricingMode === 'subscription') {
      const computed = computeIndividualSubscriptionPricing(plan, selectedTiers[id], billingCycle);
      if (computed) {
        lines.push(
          `• ${plan.name} — ${computed.tier.label} (${computed.tier.capacity}): ${formatPenCurrency(computed.price)}${computed.periodSuffix}`
        );
      }
    } else {
      const opt =
        plan.projectOptions?.find((o) => o.id === selectedTiers[id]) ?? plan.projectOptions?.[0];
      if (opt) {
        const priceText = `${opt.pricePrefix ? `${opt.pricePrefix} ` : ''}${formatPenCurrency(opt.priceAmount)} ${opt.priceSuffix}`.trim();
        lines.push(`• ${plan.name} — ${opt.label}: ${priceText}`);
      }
    }
  }

  const message = [
    `Hola ATLOB Consultores, armé esta combinación de soluciones en plan ${periodLabel} (IGV incluido) y deseo cotizar su activación:`,
    '',
    ...lines,
  ].join('\n');

  return buildWhatsAppUrl(message);
}


