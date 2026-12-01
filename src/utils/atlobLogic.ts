import {
  DASHBOARD_MONTHLY_SERIES,
  DIAGNOSTIC_PLANS,
  DIRECT_CONTACT_TOPICS,
  POS_RECONCILIATION_ROWS,
  QUOTE_MODALITIES,
  QUOTE_NEEDS,
  QUOTE_PAYROLL_SIZES,
  QUOTE_REGIMES,
  QUOTE_VOLUMES,
  SUNAT_OBLIGATIONS,
  WHATSAPP_NUMBER,
  type DiagnosticPlan,
  type MonthlyCashPoint,
  type PosReconciliationRow,
  type SunatObligationRow,
} from '../data/atlobData';

export interface QuoteFormState {
  needId: string;
  regimeId: string;
  volumeId: string;
  payrollId: string;
  modalityId: string;
  contactName: string;
  city: string;
}

export interface MediaPreferenceSignals {
  prefersReducedMotion: boolean;
  prefersReducedData: boolean;
  saveData: boolean;
  effectiveConnectionType?: string;
  hasVideoAsset: boolean;
}

export function buildWhatsAppUrl(message: string): string {
  const cleanMessage = message.trim();
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  if (!cleanMessage) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(cleanMessage)}`;
}

export function buildGeneralOrientationUrl(): string {
  return buildWhatsAppUrl(
    'Hola ATLOB Consultores, deseo solicitar una orientación inicial gratuita para mi negocio.'
  );
}

export function buildDiagnosticWhatsAppUrl(planId: DiagnosticPlan['id']): string {
  const plan = DIAGNOSTIC_PLANS.find((item) => item.id === planId);
  if (!plan) {
    return buildGeneralOrientationUrl();
  }
  const message = `Hola ATLOB Consultores, deseo solicitar el Diagnóstico Empresarial ${plan.name} (S/ ${plan.pricePen} · ${plan.turnaround} · ${plan.scopePeriod}). Quedo atento para coordinar el inicio.`;
  return buildWhatsAppUrl(message);
}

export function validateQuoteStep(step: 1 | 2 | 3, state: QuoteFormState): boolean {
  if (step === 1) {
    return Boolean(state.needId);
  }
  if (step === 2) {
    return Boolean(state.regimeId);
  }
  return Boolean(state.volumeId && state.payrollId && state.modalityId);
}

export function isQuoteComplete(state: QuoteFormState): boolean {
  return (
    validateQuoteStep(1, state) &&
    validateQuoteStep(2, state) &&
    validateQuoteStep(3, state)
  );
}

export function buildQuoteSummaryLines(state: QuoteFormState): string[] {
  const need = QUOTE_NEEDS.find((n) => n.id === state.needId)?.label ?? 'No especificado';
  const regime = QUOTE_REGIMES.find((r) => r.id === state.regimeId)?.label ?? 'No especificado';
  const volume = QUOTE_VOLUMES.find((v) => v.id === state.volumeId)?.label ?? 'No especificado';
  const payroll = QUOTE_PAYROLL_SIZES.find((p) => p.id === state.payrollId)?.label ?? 'No especificado';
  const modality = QUOTE_MODALITIES.find((m) => m.id === state.modalityId)?.label ?? 'No especificado';

  const lines = [
    `• Necesidad principal: ${need}`,
    `• Régimen / tamaño: ${regime}`,
    `• Volumen mensual: ${volume}`,
    `• Planilla laboral: ${payroll}`,
    `• Modalidad preferida: ${modality}`,
  ];

  if (state.contactName.trim()) {
    lines.unshift(`• Contacto / Empresa: ${state.contactName.trim()}`);
  }
  if (state.city.trim()) {
    lines.push(`• Ciudad: ${state.city.trim()}`);
  }

  return lines;
}

export function buildQuoteWhatsAppUrl(state: QuoteFormState): string {
  const lines = buildQuoteSummaryLines(state);
  const message = [
    'Hola ATLOB Consultores, envío mi resumen desde el Pre-Cotizador web para recibir orientación y propuesta:',
    '',
    ...lines,
  ].join('\n');
  return buildWhatsAppUrl(message);
}

export interface DirectContactPayload {
  topicId: string;
  contactName?: string;
  briefMessage?: string;
}

export function resolveDirectContactTopicId(
  needId?: string
): 'diagnostico' | 'contabilidad' | 'planillas' | 'regularizacion' | 'finanzas' {
  if (!needId) return 'diagnostico';
  if (needId === 'panel') return 'finanzas';
  const match = DIRECT_CONTACT_TOPICS.find((item) => item.id === needId);
  return match ? match.id : 'diagnostico';
}

export function buildDirectContactWhatsAppUrl(payload: DirectContactPayload): string {
  const resolvedId = resolveDirectContactTopicId(payload.topicId);
  const topic =
    DIRECT_CONTACT_TOPICS.find((item) => item.id === resolvedId) ?? DIRECT_CONTACT_TOPICS[0];

  const cleanName = payload.contactName?.trim() ?? '';
  const cleanNote = payload.briefMessage?.trim() ?? '';

  const parts: string[] = [
    cleanName
      ? `Hola ATLOB Consultores, soy ${cleanName} y deseo conversar con un especialista sobre ${topic.whatsappContext}.`
      : `Hola ATLOB Consultores, deseo conversar con un especialista sobre ${topic.whatsappContext}.`,
  ];

  if (cleanNote) {
    parts.push(`Detalle adicional: ${cleanNote}`);
  }

  return buildWhatsAppUrl(parts.join(' '));
}

export function shouldUseVideoMedia(signals: MediaPreferenceSignals): boolean {
  if (!signals.hasVideoAsset) {
    return false;
  }
  if (signals.prefersReducedMotion || signals.prefersReducedData || signals.saveData) {
    return false;
  }
  const slowTypes = new Set(['slow-2g', '2g']);
  if (signals.effectiveConnectionType && slowTypes.has(signals.effectiveConnectionType)) {
    return false;
  }
  return true;
}

export function formatPenCurrency(amount: number, showDecimals = false): string {
  const formatted = new Intl.NumberFormat('es-PE', {
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  }).format(amount);
  return `S/ ${formatted}`;
}

export function computeSalesExpenseMetrics(series: MonthlyCashPoint[] = DASHBOARD_MONTHLY_SERIES) {
  const totalSales = series.reduce((sum, item) => sum + item.sales, 0);
  const totalExpenses = series.reduce((sum, item) => sum + item.expenses, 0);
  const netResult = totalSales - totalExpenses;
  const marginPct = totalSales > 0 ? Number(((netResult / totalSales) * 100).toFixed(1)) : 0;
  const totalIgv = series.reduce((sum, item) => sum + item.igvEstimate, 0);

  return {
    totalSales,
    totalExpenses,
    netResult,
    marginPct,
    totalIgv,
  };
}

export function computeReconciliationSummary(rows: PosReconciliationRow[] = POS_RECONCILIATION_ROWS) {
  const totalPos = rows.reduce((sum, r) => sum + r.posAmount, 0);
  const totalBank = rows.reduce((sum, r) => sum + r.bankDeposit, 0);
  const variance = Number((totalPos - totalBank).toFixed(2));
  const reconciledCount = rows.filter((r) => r.status === 'Conciliado').length;
  const pendingCount = rows.length - reconciledCount;
  const reconciliationRate =
    totalPos > 0 ? Number(((totalBank / totalPos) * 100).toFixed(1)) : 100;

  return {
    totalPos,
    totalBank,
    variance,
    reconciledCount,
    pendingCount,
    reconciliationRate,
  };
}

export function computeSunatComplianceSummary(rows: SunatObligationRow[] = SUNAT_OBLIGATIONS) {
  const filedCount = rows.filter((r) => r.status === 'Presentado con constancia').length;
  const reviewCount = rows.filter((r) => r.status === 'En revisión preliminar').length;
  const scheduledCount = rows.filter((r) => r.status === 'Programado').length;
  const compliancePct = rows.length > 0 ? Math.round((filedCount / rows.length) * 100) : 0;

  return {
    total: rows.length,
    filedCount,
    reviewCount,
    scheduledCount,
    compliancePct,
  };
}

export function buildLocalBusinessJsonLd(appUrl?: string) {
  return {
    '@context': 'https://schema.org',
    '@type': ['ProfessionalService', 'AccountingService', 'LocalBusiness'],
    name: 'ATLOB Consultores',
    ...(appUrl ? { url: appUrl } : {}),
    telephone: '+51940781298',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Huancayo',
      addressRegion: 'Junín',
      addressCountry: 'PE',
    },
    areaServed: ['Huancayo', 'Junín', 'Perú'],
  };
}
