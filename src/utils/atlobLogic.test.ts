import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildDiagnosticWhatsAppUrl,
  buildDirectContactWhatsAppUrl,
  buildGeneralOrientationUrl,
  buildLocalBusinessJsonLd,
  buildQuoteSummaryLines,
  buildQuoteWhatsAppUrl,
  computeReconciliationSummary,
  computeSalesExpenseMetrics,
  computeSunatComplianceSummary,
  formatPenCurrency,
  isQuoteComplete,
  resolveDirectContactTopicId,
  shouldUseVideoMedia,
  validateQuoteStep,
  type QuoteFormState,
} from './atlobLogic';
import { computePolarCardPosition, lerpValue } from './orbitalMath';
import { getRouteMeta, NAV_ROUTES, normalizeRoutePath } from './routes';
import { SERVICES_FAQS, SOCIAL_LINKS } from '../data/atlobData';
import { filterServiceFaqs, toggleAccordionId } from './faqLogic';
import { cycleShowcaseIndex, formatShowcaseCounter } from './showcaseLogic';

test('buildGeneralOrientationUrl uses international Peruvian WhatsApp format without + or spaces', () => {
  const url = buildGeneralOrientationUrl();
  assert.ok(url.startsWith('https://wa.me/51940781298?text='));
  assert.ok(!url.includes('wa.me/+'));
  assert.ok(!url.includes('wa.me/51 '));
  assert.ok(decodeURIComponent(url).includes('orientación inicial gratuita'));
});

test('buildDiagnosticWhatsAppUrl encodes plan name, price, and scope accurately', () => {
  const expressUrl = buildDiagnosticWhatsAppUrl('express');
  const operativeUrl = buildDiagnosticWhatsAppUrl('operativo');
  const integralUrl = buildDiagnosticWhatsAppUrl('integral');

  assert.ok(expressUrl.startsWith('https://wa.me/51940781298?text='));
  assert.ok(decodeURIComponent(expressUrl).includes('EXPRESS'));
  assert.ok(decodeURIComponent(expressUrl).includes('S/ 35'));

  assert.ok(decodeURIComponent(operativeUrl).includes('OPERATIVO'));
  assert.ok(decodeURIComponent(operativeUrl).includes('S/ 65'));

  assert.ok(decodeURIComponent(integralUrl).includes('INTEGRAL ACOTADO'));
  assert.ok(decodeURIComponent(integralUrl).includes('S/ 99'));
  assert.ok(decodeURIComponent(integralUrl).includes('hasta 6 periodos'));
});

test('Pre-cotizador validation enforces required selections across 3 steps', () => {
  const emptyState: QuoteFormState = {
    needId: '',
    regimeId: '',
    volumeId: '',
    payrollId: '',
    modalityId: '',
    contactName: '',
    city: '',
  };
  assert.equal(validateQuoteStep(1, emptyState), false);
  assert.equal(validateQuoteStep(2, emptyState), false);
  assert.equal(validateQuoteStep(3, emptyState), false);
  assert.equal(isQuoteComplete(emptyState), false);

  const validState: QuoteFormState = {
    needId: 'contabilidad',
    regimeId: 'rmt',
    volumeId: '51-200',
    payrollId: '1-5',
    modalityId: 'huancayo',
    contactName: 'Comercial Andina SAC',
    city: 'Huancayo',
  };
  assert.equal(isQuoteComplete(validState), true);

  const summary = buildQuoteSummaryLines(validState);
  assert.ok(summary.some((line) => line.includes('Comercial Andina SAC')));
  assert.ok(summary.some((line) => line.includes('Régimen MYPE Tributario')));

  const waUrl = buildQuoteWhatsAppUrl(validState);
  assert.ok(waUrl.startsWith('https://wa.me/51940781298?text='));
  assert.ok(decodeURIComponent(waUrl).includes('51 a 200 comprobantes / mes'));
});

test('shouldUseVideoMedia respects prefers-reduced-motion, prefers-reduced-data, saveData, and slow networks', () => {
  assert.equal(
    shouldUseVideoMedia({
      prefersReducedMotion: false,
      prefersReducedData: false,
      saveData: false,
      effectiveConnectionType: '4g',
      hasVideoAsset: false,
    }),
    false
  );

  assert.equal(
    shouldUseVideoMedia({
      prefersReducedMotion: true,
      prefersReducedData: false,
      saveData: false,
      effectiveConnectionType: '4g',
      hasVideoAsset: true,
    }),
    false
  );

  assert.equal(
    shouldUseVideoMedia({
      prefersReducedMotion: false,
      prefersReducedData: true,
      saveData: false,
      effectiveConnectionType: '4g',
      hasVideoAsset: true,
    }),
    false
  );

  assert.equal(
    shouldUseVideoMedia({
      prefersReducedMotion: false,
      prefersReducedData: false,
      saveData: true,
      effectiveConnectionType: '4g',
      hasVideoAsset: true,
    }),
    false
  );

  assert.equal(
    shouldUseVideoMedia({
      prefersReducedMotion: false,
      prefersReducedData: false,
      saveData: false,
      effectiveConnectionType: '2g',
      hasVideoAsset: true,
    }),
    false
  );

  assert.equal(
    shouldUseVideoMedia({
      prefersReducedMotion: false,
      prefersReducedData: false,
      saveData: false,
      effectiveConnectionType: '4g',
      hasVideoAsset: true,
    }),
    true
  );
});

test('Executive dashboard financial, reconciliation, and SUNAT calculators produce accurate metrics', () => {
  const cash = computeSalesExpenseMetrics();
  assert.equal(cash.totalSales, 579900);
  assert.equal(cash.totalExpenses, 404000);
  assert.equal(cash.netResult, 175900);
  assert.equal(cash.marginPct, 30.3);

  const recon = computeReconciliationSummary();
  assert.equal(recon.totalPos, 46890.5);
  assert.equal(recon.totalBank, 46135.5);
  assert.equal(recon.variance, 755);
  assert.equal(recon.reconciledCount, 2);
  assert.equal(recon.pendingCount, 2);

  const sunat = computeSunatComplianceSummary();
  assert.equal(sunat.total, 5);
  assert.equal(sunat.filedCount, 3);
  assert.equal(sunat.reviewCount, 1);
  assert.equal(sunat.scheduledCount, 1);

  assert.ok(formatPenCurrency(99).includes('99'));
});

test('buildLocalBusinessJsonLd includes Huancayo, Peru areaServed, and official phone', () => {
  const ld = buildLocalBusinessJsonLd('https://atlobconsultores.pe');
  assert.equal(ld.name, 'ATLOB Consultores');
  assert.equal(ld.telephone, '+51940781298');
  assert.equal(ld.address.addressLocality, 'Huancayo');
  assert.ok(ld.areaServed.includes('Perú'));
});

test('Polar orbital math positions 4 cards symmetrically on ellipse with smooth lerp', () => {
  const p0 = computePolarCardPosition({
    index: 0,
    total: 4,
    angleRad: 0,
    cx: 500,
    cy: 250,
    radiusX: 300,
    verticalFactor: 0.5,
  });
  const p1 = computePolarCardPosition({
    index: 1,
    total: 4,
    angleRad: 0,
    cx: 500,
    cy: 250,
    radiusX: 300,
    verticalFactor: 0.5,
  });
  const p2 = computePolarCardPosition({
    index: 2,
    total: 4,
    angleRad: 0,
    cx: 500,
    cy: 250,
    radiusX: 300,
    verticalFactor: 0.5,
  });
  const p3 = computePolarCardPosition({
    index: 3,
    total: 4,
    angleRad: 0,
    cx: 500,
    cy: 250,
    radiusX: 300,
    verticalFactor: 0.5,
  });

  assert.equal(p0.x, 800);
  assert.equal(p0.y, 250);
  assert.equal(p1.x, 500);
  assert.equal(p1.y, 400);
  assert.equal(p2.x, 200);
  assert.equal(p2.y, 250);
  assert.equal(p3.x, 500);
  assert.equal(p3.y, 100);
  assert.ok(p1.zIndex > p3.zIndex);
  assert.equal(lerpValue(0, 10, 0.25), 2.5);
});

test('Route normalizer resolves all 6 main routes and privacy policy cleanly', () => {
  assert.equal(NAV_ROUTES.length, 6);
  assert.equal(normalizeRoutePath('/'), '/');
  assert.equal(normalizeRoutePath('/diagnosticos/'), '/diagnosticos');
  assert.equal(normalizeRoutePath('/servicios?tab=especializados'), '/servicios');
  assert.equal(normalizeRoutePath('/panel'), '/panel');
  assert.equal(normalizeRoutePath('/metodologia'), '/metodologia');
  assert.equal(normalizeRoutePath('/cotizacion'), '/cotizacion');
  assert.equal(normalizeRoutePath('/politica-de-privacidad'), '/politica-de-privacidad');
  assert.equal(normalizeRoutePath('/ruta-inexistente'), '/');
  assert.ok(getRouteMeta('/diagnosticos').title.includes('S/ 35'));
});

test('Services FAQ filter and single-open accordion toggle work deterministically', () => {
  assert.equal(SERVICES_FAQS.length, 7);
  assert.equal(filterServiceFaqs(SERVICES_FAQS, 'todas').length, 7);
  assert.ok(filterServiceFaqs(SERVICES_FAQS, 'seguridad').every((f) => f.category === 'seguridad'));
  assert.ok(filterServiceFaqs(SERVICES_FAQS, 'gestion').length >= 2);
  assert.ok(filterServiceFaqs(SERVICES_FAQS, 'alcances').length >= 2);

  // Opening a closed item sets it as active; clicking the same item collapses it
  assert.equal(toggleAccordionId(null, 'clave-sol-secundario'), 'clave-sol-secundario');
  assert.equal(
    toggleAccordionId('clave-sol-secundario', 'diagnostico-vs-recurrente'),
    'diagnostico-vs-recurrente'
  );
  assert.equal(toggleAccordionId('diagnostico-vs-recurrente', 'diagnostico-vs-recurrente'), null);
});

test('Editorial specialty showcase cycles cleanly across 01/05 to 05/05', () => {
  assert.equal(cycleShowcaseIndex(0, -1, 5), 4);
  assert.equal(cycleShowcaseIndex(4, 1, 5), 0);
  assert.equal(cycleShowcaseIndex(1, 1, 5), 2);
  assert.equal(formatShowcaseCounter(0, 5), '01 / 05');
  assert.equal(formatShowcaseCounter(4, 5), '05 / 05');
});

test('Direct contact WhatsApp builder and centralized SOCIAL_LINKS resolve cleanly', () => {
  assert.equal(resolveDirectContactTopicId('panel'), 'finanzas');
  assert.equal(resolveDirectContactTopicId('planillas'), 'planillas');
  assert.equal(resolveDirectContactTopicId('desconocido'), 'diagnostico');

  const url = buildDirectContactWhatsAppUrl({
    topicId: 'contabilidad',
    contactName: 'Grupo Junín SAC',
    briefMessage: 'RMT con 80 comprobantes al mes',
  });
  assert.ok(url.startsWith('https://wa.me/51940781298?text='));
  const decoded = decodeURIComponent(url);
  assert.ok(decoded.includes('Grupo Junín SAC'));
  assert.ok(decoded.includes('Contabilidad y Tributación Mensual'));
  assert.ok(decoded.includes('RMT con 80 comprobantes al mes'));

  assert.deepEqual(
    SOCIAL_LINKS.map((s) => s.id),
    ['facebook', 'tiktok', 'youtube']
  );
  assert.ok(SOCIAL_LINKS.every((s) => s.url.startsWith('https://')));
});


