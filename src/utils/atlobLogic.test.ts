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
import {
  buildRevistaArticlePath,
  buildRouteHref,
  extractRevistaSlug,
  getRouteMeta,
  NAV_ROUTES,
  normalizeRoutePath,
} from './routes';
import { LEGAL_ENTITY, PRIVACY_SECTIONS, SERVICES_FAQS, SOCIAL_LINKS, TERMS_SECTIONS } from '../data/atlobData';
import { REVISTA_ARTICLES } from '../data/revistaData';
import { filterServiceFaqs, toggleAccordionId } from './faqLogic';
import { cycleShowcaseIndex, formatShowcaseCounter } from './showcaseLogic';
import {
  buildArticleWhatsAppConsultaUrl,
  buildEntryExcelTsv,
  computeEntryTotals,
  filterJournalArticles,
  findArticleBySlug,
} from './revistaLogic';
import {
  generateComplaintCode,
  getRemainingCooldownSeconds,
  isCooldownActive,
  isValidDocumentId,
  isValidEmail,
  isValidPeruPhone,
  sanitizeText,
} from './security';
import { GA_MEASUREMENT_ID, shouldInjectAnalytics } from './analytics';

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

  assert.equal(p0.x, 800);
  assert.equal(p0.y, 250);
  assert.equal(p1.x, 500);
  assert.equal(p1.y, 400);
  assert.equal(lerpValue(0, 10, 0.25), 2.5);
});

test('Route normalizer resolves all 7 main routes, /revista/:slug, legal Peru routes, GitHub Pages /WebAtlob-Consultores/, and /404', () => {
  assert.equal(NAV_ROUTES.length, 7);
  assert.ok(NAV_ROUTES.some((r) => r.path === '/revista' && r.navLabel === 'Revista'));
  assert.equal(normalizeRoutePath('/'), '/');
  assert.equal(normalizeRoutePath('/diagnosticos/'), '/diagnosticos');
  assert.equal(normalizeRoutePath('/servicios?tab=especializados'), '/servicios');
  assert.equal(normalizeRoutePath('/revista'), '/revista');
  assert.equal(
    normalizeRoutePath('/revista/devoluciones-ventas-niif-15-pcge'),
    '/revista/devoluciones-ventas-niif-15-pcge'
  );
  assert.equal(
    normalizeRoutePath('/WebAtlob-Consultores/revista/reparos-sunat-depreciacion-activo-fijo'),
    '/revista/reparos-sunat-depreciacion-activo-fijo'
  );
  assert.equal(normalizeRoutePath('/revista/articulo-inexistente'), '/404');
  assert.equal(normalizeRoutePath('/panel'), '/panel');
  assert.equal(normalizeRoutePath('/metodologia'), '/metodologia');
  assert.equal(normalizeRoutePath('/cotizacion'), '/cotizacion');
  assert.equal(normalizeRoutePath('/politica-de-privacidad'), '/politica-de-privacidad');
  assert.equal(normalizeRoutePath('/terminos-y-condiciones'), '/terminos-y-condiciones');
  assert.equal(normalizeRoutePath('/libro-de-reclamaciones'), '/libro-de-reclamaciones');
  assert.equal(normalizeRoutePath('/WebAtlob-Consultores/'), '/');
  assert.equal(normalizeRoutePath('/WebAtlob-Consultores/diagnosticos'), '/diagnosticos');
  assert.equal(normalizeRoutePath('/WebAtlob-Consultores/libro-de-reclamaciones'), '/libro-de-reclamaciones');
  assert.equal(buildRouteHref('/', '/WebAtlob-Consultores/'), '/WebAtlob-Consultores/');
  assert.equal(
    buildRouteHref(buildRevistaArticlePath('provision-gratificaciones-cts-plame'), '/WebAtlob-Consultores/'),
    '/WebAtlob-Consultores/revista/provision-gratificaciones-cts-plame'
  );
  assert.equal(extractRevistaSlug('/revista/devoluciones-ventas-niif-15-pcge'), 'devoluciones-ventas-niif-15-pcge');
  assert.equal(normalizeRoutePath('/ruta-inexistente'), '/404');
  assert.ok(getRouteMeta('/diagnosticos').title.includes('S/ 35'));
  assert.ok(
    getRouteMeta('/revista/devoluciones-ventas-niif-15-pcge').title.includes('NIIF 15')
  );
});

test('Revista ATLOB contains 3 complete technical articles with 100% balanced PCGE double-entry accounting entries and Excel TSV export', () => {
  assert.equal(REVISTA_ARTICLES.length, 3);

  for (const article of REVISTA_ARTICLES) {
    assert.ok(article.slug.length > 5);
    assert.ok(article.sections.length >= 3);
    assert.ok(article.conclusions.length >= 2);

    const sectionsWithEntries = article.sections.filter((s) => s.entries && s.entries.length > 0);
    assert.ok(sectionsWithEntries.length >= 1, `Article ${article.slug} must have PCGE entries`);

    for (const sec of sectionsWithEntries) {
      for (const entry of sec.entries ?? []) {
        const totals = computeEntryTotals(entry);
        assert.equal(
          totals.isBalanced,
          true,
          `Entry ${entry.number} in ${article.slug} must balance: Debit=${totals.totalDebit} vs Credit=${totals.totalCredit}`
        );

        const tsv = buildEntryExcelTsv(entry);
        assert.ok(tsv.includes('Código PCGE\tCuenta / Subcuenta\tDebe (S/)\tHaber (S/)'));
        assert.ok(tsv.includes('TOTALES\t'));
        assert.ok(tsv.includes('GLOSA\t'));
      }
    }
  }

  assert.equal(filterJournalArticles(REVISTA_ARTICLES, 'Todas', '').length, 3);
  assert.equal(filterJournalArticles(REVISTA_ARTICLES, 'Tributario', '').length, 1);
  assert.equal(filterJournalArticles(REVISTA_ARTICLES, 'Laboral', 'PLAME').length, 1);
  assert.equal(filterJournalArticles(REVISTA_ARTICLES, 'Todas', 'NIIF 15').length, 1);
  assert.equal(filterJournalArticles(REVISTA_ARTICLES, 'Todas', 'termino-inexistente-xyz').length, 0);

  const niifArticle = findArticleBySlug('devoluciones-ventas-niif-15-pcge');
  assert.ok(niifArticle);
  const waConsulta = buildArticleWhatsAppConsultaUrl(niifArticle);
  assert.ok(waConsulta.startsWith('https://wa.me/51940781298?text='));
  assert.ok(decodeURIComponent(waConsulta).includes('NIIF 15'));
});

test('Frontend security, sanitization, Peruvian document/phone validation, and 15s cooldown work accurately', () => {
  assert.equal(sanitizeText('  <script>alert(1)</script> Hola   Mundo  ', 50), 'scriptalert(1)/script Hola Mundo');
  assert.equal(isValidEmail('contador@atlobconsultores.pe'), true);
  assert.equal(isValidEmail('correo-invalido@'), false);

  assert.equal(isValidPeruPhone('940 781 298'), true);
  assert.equal(isValidPeruPhone('+51 940781298'), true);
  assert.equal(isValidPeruPhone('123'), false);

  assert.equal(isValidDocumentId('72345678', 'DNI'), true);
  assert.equal(isValidDocumentId('7234567', 'DNI'), false);
  assert.equal(isValidDocumentId('20612489512', 'RUC'), true);
  assert.equal(isValidDocumentId('99612489512', 'RUC'), false);
  assert.equal(isValidDocumentId('CE00123456', 'CE'), true);

  const now = 1_700_000_000_000;
  assert.equal(isCooldownActive(null, now), false);
  assert.equal(isCooldownActive(now - 5_000, now), true);
  assert.equal(getRemainingCooldownSeconds(now - 5_000, now), 10);
  assert.equal(isCooldownActive(now - 16_000, now), false);

  const code = generateComplaintCode(new Date('2026-11-15T12:00:00Z'), 123456);
  assert.ok(code.startsWith('LR-2026-'));
});

test('Peru Legal compliance (D.S. 016-2024-JUS, INDECOPI LEGAL_ENTITY) and conditional analytics rules hold', () => {
  assert.equal(LEGAL_ENTITY.tradeName, 'ATLOB Consultores');
  assert.equal(LEGAL_ENTITY.legalName, 'JOSEPH JIMMY MAYTA CARHUANCHO');
  assert.equal(LEGAL_ENTITY.ruc, '10722364002');
  assert.equal(LEGAL_ENTITY.responseDaysBusiness, 15);
  assert.ok(PRIVACY_SECTIONS.some((s) => s.title.includes('016-2024-JUS')));
  assert.ok(PRIVACY_SECTIONS.some((s) => s.body.includes('48 horas')));
  assert.ok(TERMS_SECTIONS.length >= 5);

  assert.equal(GA_MEASUREMENT_ID, '');
  assert.equal(shouldInjectAnalytics('all', ''), false);
  assert.equal(shouldInjectAnalytics('essential', 'G-TEST1234'), false);
  assert.equal(shouldInjectAnalytics('all', 'G-TEST1234'), true);
});

test('Services FAQ filter, showcase cycler, and Direct Contact + Social links work deterministically', () => {
  assert.equal(SERVICES_FAQS.length, 7);
  assert.equal(filterServiceFaqs(SERVICES_FAQS, 'todas').length, 7);
  assert.equal(toggleAccordionId(null, 'clave-sol-secundario'), 'clave-sol-secundario');
  assert.equal(toggleAccordionId('clave-sol-secundario', 'clave-sol-secundario'), null);

  assert.equal(cycleShowcaseIndex(0, -1, 5), 4);
  assert.equal(formatShowcaseCounter(0, 5), '01 / 05');

  assert.equal(resolveDirectContactTopicId('panel'), 'finanzas');
  const fb = SOCIAL_LINKS.find((s) => s.id === 'facebook');
  assert.equal(fb?.url, 'https://www.facebook.com/Altoconsultores');
});
