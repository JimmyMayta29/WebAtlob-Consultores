import { useEffect, useState } from 'react';
import { ArrowRight, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { EDITORIAL_PHOTOS, EditorialImage } from './EditorialImage';
import type { AtlobRoute } from '../utils/routes';
import { cycleShowcaseIndex, formatShowcaseCounter } from '../utils/showcaseLogic';

interface ValuePropSectionProps {
  onNavigate?: (route: AtlobRoute) => void;
  onRequestQuoteForNeed?: (needId: string) => void;
}

interface EditorialKpi {
  metric: string;
  label: string;
  detail: string;
}

interface SpecialtyItem {
  number: string;
  shortLabel: string;
  title: string;
  photo: string;
  photoAlt: string;
  floatingTag: string;
  impactSentence: string;
  highlights: [string, string, string];
  targetRoute: AtlobRoute;
  quoteNeedId?: string;
}

const EDITORIAL_KPIS: EditorialKpi[] = [
  {
    metric: '24–72 h',
    label: 'Plazo de entrega',
    detail: 'Diagnóstico Técnico Preliminar con informe escrito',
  },
  {
    metric: 'S/ 35',
    label: 'Inversión inicial',
    detail: 'Desde Diagnóstico Express para validación puntual',
  },
  {
    metric: '5 Sistemas',
    label: 'Ecosistema propio',
    detail: 'Sync, Buzón, ERP, Sanciones Pro y Fiscal AI',
  },
  {
    metric: '100%',
    label: 'Trazabilidad documental',
    detail: 'Preliminares previos y constancias verificables',
  },
];

const SPECIALTIES_SHOWCASE: SpecialtyItem[] = [
  {
    number: '01',
    shortLabel: 'Contabilidad Mensual',
    title: 'Contabilidad y Tributación Mensual',
    photo: EDITORIAL_PHOTOS.accountingDesk,
    photoAlt: 'Escritorio corporativo con reportes financieros y libros organizados',
    floatingTag: 'SIRE · PDT 621 · Constancias',
    impactSentence:
      'Tu cierre contable y tributario validado antes de cada vencimiento para declarar sin sobresaltos ante SUNAT.',
    highlights: [
      'Validación mensual de registros SIRE / PLE',
      'Pre-liquidación previa de IGV y Renta',
      'Conciliación bancaria y archivo de constancias',
    ],
    targetRoute: '/servicios',
    quoteNeedId: 'contabilidad',
  },
  {
    number: '02',
    shortLabel: 'Planillas y Laboral',
    title: 'Planillas y Gestión Laboral',
    photo: EDITORIAL_PHOTOS.boardroomAdvisory,
    photoAlt: 'Consultores revisando planillas y cumplimiento laboral en sala ejecutiva',
    floatingTag: 'T-Registro · PLAME · AFPNet',
    impactSentence:
      'Administración puntual de tu planilla y beneficios sociales para prevenir contingencias frente a SUNAFIL.',
    highlights: [
      'Altas, bajas y actualizaciones en T-Registro',
      'Cálculo de remuneraciones, boletas y PLAME',
      'Control oportuno de AFPNet, CTS y gratificaciones',
    ],
    targetRoute: '/servicios',
    quoteNeedId: 'planillas',
  },
  {
    number: '03',
    shortLabel: 'Buzón SOL y SUNAFIL',
    title: 'Monitoreo de Buzón SOL y SUNAFIL',
    photo: EDITORIAL_PHOTOS.financialArchitecture,
    photoAlt: 'Arquitectura corporativa contemporánea simbolizando vigilancia preventiva',
    floatingTag: 'Buzón SOL · Casilla SUNAFIL',
    impactSentence:
      'Vigilancia continua de notificaciones electrónicas para atender alertas y requerimientos dentro del plazo legal.',
    highlights: [
      'Revisión diaria de Buzón SOL y Casilla SUNAFIL',
      'Clasificación inmediata por urgencia y vencimiento',
      'Escritos y descargos técnicos bien sustentados',
    ],
    targetRoute: '/cotizacion',
    quoteNeedId: 'regularizacion',
  },
  {
    number: '04',
    shortLabel: 'Fiscalizaciones',
    title: 'Fiscalizaciones y Regularizaciones',
    photo: EDITORIAL_PHOTOS.auditAnalysis,
    photoAlt: 'Análisis técnico de auditoría financiera y regularización tributaria',
    floatingTag: 'Rectificatorias · Gradualidad',
    impactSentence:
      'Puesta al día de periodos atrasados y defensa técnica documentada para recuperar orden fiscal con criterio.',
    highlights: [
      'Levantamiento de declaraciones y libros omitidos',
      'Cálculo técnico de gradualidad y rectificatorias',
      'Expediente probatorio y archivo histórico limpio',
    ],
    targetRoute: '/cotizacion',
    quoteNeedId: 'regularizacion',
  },
  {
    number: '05',
    shortLabel: 'Finanzas y Panel BI',
    title: 'Finanzas Gerenciales y Panel BI',
    photo: EDITORIAL_PHOTOS.executiveStrategy,
    photoAlt: 'Oficina de dirección financiera con vista panorámica y análisis estratégico',
    floatingTag: 'Flujo de Caja · Ratios · BI',
    impactSentence:
      'Transformamos tu contabilidad real en indicadores ejecutivos de liquidez, margen y control POS–Bancos.',
    highlights: [
      'Lectura periódica de liquidez y rentabilidad',
      'Conciliación POS–Bancos y flujo proyectado',
      'Panel Ejecutivo BI implementado por proyecto',
    ],
    targetRoute: '/software',
    quoteNeedId: 'finanzas',
  },
];

const AUTO_CYCLE_MS = 6000;

export function ValuePropSection({
  onNavigate,
  onRequestQuoteForNeed,
}: ValuePropSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const activeSpecialty = SPECIALTIES_SHOWCASE[activeIndex];
  const counterLabel = formatShowcaseCounter(activeIndex, SPECIALTIES_SHOWCASE.length);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const onChange = (event: MediaQueryListEvent) => setPrefersReducedMotion(event.matches);
    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => cycleShowcaseIndex(prev, 1, SPECIALTIES_SHOWCASE.length));
    }, AUTO_CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion]);

  const handleSelect = (idx: number) => {
    setIsPaused(true);
    setActiveIndex(idx);
  };

  const handleStep = (direction: -1 | 1) => {
    setIsPaused(true);
    setActiveIndex((prev) =>
      cycleShowcaseIndex(prev, direction, SPECIALTIES_SHOWCASE.length)
    );
  };

  const handleConsultService = () => {
    if (activeSpecialty.quoteNeedId && onRequestQuoteForNeed) {
      onRequestQuoteForNeed(activeSpecialty.quoteNeedId);
      return;
    }
    onNavigate?.(activeSpecialty.targetRoute);
  };

  return (
    <div id="propuesta-valor">
      {/* BLOCK A: Horizontal 4-KPI Editorial Strip */}
      <section
        aria-label="Indicadores clave de ATLOB Consultores"
        data-testid="editorial-kpi-strip"
        className="bg-white border-y border-[#0B2B4C]/8"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#0B2B4C]/8">
            {EDITORIAL_KPIS.map((kpi, idx) => (
              <div
                key={kpi.metric}
                className={`py-7 sm:py-8 lg:px-7 first:lg:pl-0 last:lg:pr-0 ${
                  idx % 2 === 1 ? 'sm:pl-6 lg:pl-7' : 'sm:pr-6 lg:pr-7'
                } ${idx >= 2 ? 'sm:border-t sm:border-[#0B2B4C]/8 lg:border-t-0' : ''}`}
              >
                <p className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-[#0B2B4C] tabular-nums">
                  {kpi.metric}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#1E6B9E]">{kpi.label}</p>
                <p className="mt-1 text-xs sm:text-[13px] text-[#475569] leading-relaxed">
                  {kpi.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BLOCK B: Light-Mode Dynamic Editorial Specialty Showcase */}
      <section
        aria-labelledby="especialidades-heading"
        data-testid="light-specialties-showcase"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="py-20 sm:py-28 bg-[#F2F7FB]/50 text-[#0B2B4C]"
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
                  Vitrina de Especialidades
                </p>
              </div>
              <h2
                id="especialidades-heading"
                className="text-[clamp(1.9rem,3.3vw,2.95rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#08243E]"
              >
                Cinco frentes clave con control{' '}
                <span className="font-editorial text-[#1E6B9E] text-[1.1em]">verificable.</span>
              </h2>
            </div>

            <p className="text-sm text-[#475569] max-w-xs leading-relaxed">
              Explora cada especialidad para conocer su enfoque operativo y solicitar atención directa.
            </p>
          </motion.div>

          {/* Top Single-Row Interactive Pills with Sliding layoutId Indicator */}
          <div className="mt-10">
            <div
              role="tablist"
              aria-label="Especialidades clave de ATLOB Consultores"
              className="flex items-center gap-2 overflow-x-auto pb-2 lg:overflow-visible lg:pb-0 lg:flex-wrap"
            >
              {SPECIALTIES_SHOWCASE.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.number}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="specialty-showcase-panel"
                    onClick={() => handleSelect(idx)}
                    className={`relative inline-flex items-center gap-2 rounded-full px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive ? 'text-white' : 'text-[#334155] hover:text-[#08243E] hover:bg-white/80'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="specialty-active-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-[#0B2B4C] shadow-[0_10px_26px_rgba(11,43,76,0.16)]"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={`relative z-10 font-mono text-xs tabular-nums ${
                        isActive ? 'text-[#E5A924] font-bold' : 'text-[#1E6B9E]'
                      }`}
                    >
                      {item.number}
                    </span>
                    <span className="relative z-10">{item.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Thin Gold Auto-Cycle Progress Line */}
            <div
              className="mt-5 h-[2px] w-full bg-[#0B2B4C]/8 rounded-full overflow-hidden"
              aria-hidden="true"
            >
              {!isPaused && !prefersReducedMotion ? (
                <motion.div
                  key={`progress-${activeIndex}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: AUTO_CYCLE_MS / 1000, ease: 'linear' }}
                  style={{ transformOrigin: 'left center' }}
                  className="h-full w-full bg-[#E5A924]"
                />
              ) : (
                <div
                  className="h-full bg-[#E5A924] transition-all duration-300"
                  style={{
                    width: `${((activeIndex + 1) / SPECIALTIES_SHOWCASE.length) * 100}%`,
                  }}
                />
              )}
            </div>
          </div>

          {/* 2-Column Asymmetric Borderless Visual Stage */}
          <div
            id="specialty-showcase-panel"
            role="tabpanel"
            className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
          >
            {/* Left (6 cols): Living Editorial Photograph with Ken Burns & Bottom Glassmorphism Tag */}
            <div className="lg:col-span-6">
              <motion.div
                key={`photo-${activeSpecialty.number}`}
                initial={{ opacity: 0.25, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                className="group relative rounded-2xl overflow-hidden aspect-[16/10] shadow-[0_24px_60px_rgba(11,43,76,0.09)]"
              >
                <motion.div
                  key={`kenburns-${activeSpecialty.number}`}
                  initial={{ scale: 1 }}
                  animate={prefersReducedMotion ? { scale: 1 } : { scale: 1.06 }}
                  transition={{ duration: 7.5, ease: 'easeOut' }}
                  className="w-full h-full"
                >
                  <EditorialImage
                    src={activeSpecialty.photo}
                    alt={activeSpecialty.photoAlt}
                    priority
                    className="w-full h-full"
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                    overlayClassName="bg-gradient-to-t from-[#08243E]/82 via-[#08243E]/12 to-transparent"
                  />
                </motion.div>

                {/* Floating Glassmorphism Tag only in the subtle dark bottom band */}
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#08243E]/65 backdrop-blur-md px-4 py-1.5 text-xs font-mono font-medium text-white tracking-wide">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E5A924]" aria-hidden="true" />
                    {activeSpecialty.floatingTag}
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Right (6 cols): Light, Scannable Editorial Content */}
            <div className="lg:col-span-6">
              <motion.div
                key={`copy-${activeSpecialty.number}`}
                initial={{ opacity: 0.25, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-editorial text-5xl sm:text-6xl leading-none text-[#E5A924] select-none">
                    {activeSpecialty.number}
                  </span>
                  <span className="h-[1px] flex-1 bg-[#0B2B4C]/10" aria-hidden="true" />
                </div>

                <div>
                  <h3 className="text-2xl sm:text-[2rem] font-bold tracking-[-0.02em] text-[#08243E] leading-tight">
                    {activeSpecialty.title}
                  </h3>
                  <p className="mt-3 text-base text-[#334155] leading-relaxed">
                    {activeSpecialty.impactSentence}
                  </p>
                </div>

                <ul className="space-y-3 pt-1">
                  {activeSpecialty.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-sm sm:text-[15px] font-medium text-[#08243E]"
                    >
                      <span
                        className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-white text-[#1E6B9E] shadow-[0_2px_8px_rgba(11,43,76,0.08)] shrink-0"
                        aria-hidden="true"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Bottom Action Link + Controls + Counter (01 / 05) */}
                <div className="pt-6 border-t border-[#0B2B4C]/10 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={handleConsultService}
                    className="group/cta inline-flex items-center gap-2 text-sm sm:text-[15px] font-bold text-[#0B2B4C] hover:text-[#1E6B9E] transition-colors cursor-pointer"
                  >
                    <span>Consultar este servicio</span>
                    <ArrowRight
                      className="w-4 h-4 text-[#E5A924] transition-transform duration-200 group-hover/cta:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>

                  <div className="flex items-center gap-3">
                    <span
                      data-testid="showcase-counter"
                      className="font-mono text-xs sm:text-sm font-semibold tracking-wider text-[#475569] tabular-nums"
                    >
                      {counterLabel}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleStep(-1)}
                        aria-label="Especialidad anterior"
                        className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white text-[#0B2B4C] shadow-[0_4px_14px_rgba(11,43,76,0.07)] hover:bg-[#0B2B4C] hover:text-white transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStep(1)}
                        aria-label="Especialidad siguiente"
                        className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white text-[#0B2B4C] shadow-[0_4px_14px_rgba(11,43,76,0.07)] hover:bg-[#0B2B4C] hover:text-white transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
