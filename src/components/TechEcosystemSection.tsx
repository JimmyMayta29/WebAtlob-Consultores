import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Bell,
  Check,
  Database,
  Layers,
  Play,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { AtlobRoute } from '../utils/routes';

interface TechEcosystemSectionProps {
  onNavigate?: (route: AtlobRoute) => void;
  onRequestQuoteForNeed?: (needId: string) => void;
}

interface EcosystemSystem {
  id: 'buzon' | 'sync' | 'erp' | 'panel' | 'planillas';
  code: string;
  name: string;
  versionBadge: string;
  role: string;
  description: string;
  benefits: [string, string];
  videoFile: string;
  posterFile: string;
  posterAlt: string;
  statusLabel: string;
  statusMetric: string;
  secondaryMetric: string;
  icon: typeof Bell;
}

function resolvePublicAssetUrl(relativePath: string): string {
  const rawBase =
    (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.BASE_URL) || '/';
  const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
  return `${base}${relativePath.replace(/^\/+/, '')}`;
}

const ECOSYSTEM_SYSTEMS: EcosystemSystem[] = [
  {
    id: 'buzon',
    code: '01',
    name: 'ATLOB Buzón',
    versionBadge: 'v1.8 · Windows',
    role: 'Monitoreo masivo de Buzón SOL (SUNAT)',
    description:
      'Monitoreo diario masivo de Buzón SOL (SUNAT) con clasificación de actos críticos, vista previa PDF integrada y descarga estructurada en ZIP por RUC y periodo.',
    benefits: [
      'Semáforo multi-RUC de salud SOL y alertas críticas',
      'Bandeja unificada de Coactivas, Esquelas y descarga ZIP',
    ],
    videoFile: 'videos/atlob-buzon.mp4',
    posterFile: 'posters/atlob-buzon.webp',
    posterAlt: 'Interfaz real de ATLOB Buzón mostrando monitoreo multi-RUC de Buzón SOL',
    statusLabel: 'v1.8 · Monitoreo SUNAT',
    statusMetric: 'Buzón SOL: 0 alertas vencidas',
    secondaryMetric: 'Lectura masiva, PDF integrado y bitácora ZIP',
    icon: Bell,
  },
  {
    id: 'sync',
    code: '02',
    name: 'ATLOB Sync',
    versionBadge: 'v2.0 · Windows',
    role: 'Validación cruzada SIRE, CPE y Detracciones SPOT',
    description:
      'Descarga y validación masiva de propuestas SIRE (RVIE/RCE), bóveda XML/PDF/CDR, cruce automático de Detracciones SPOT y Pre-Liquidación PDT 621 en vivo.',
    benefits: [
      'Sincronización directa RCE/RVIE y bóveda XML/PDF/CDR',
      'Cruce de Detracciones SPOT y Pre-Liquidación PDT 621',
    ],
    videoFile: 'videos/atlob-sync.mp4',
    posterFile: 'posters/atlob-sync.webp',
    posterAlt: 'Interfaz real de ATLOB Sync con propuestas SIRE, bóveda CPE y cruce SPOT',
    statusLabel: 'v2.0 · Motor SIRE y SPOT',
    statusMetric: 'SIRE: 100% conciliado',
    secondaryMetric: 'Bóveda CPE, SPOT y simulador PDT 621',
    icon: Database,
  },
  {
    id: 'erp',
    code: '03',
    name: 'ATLOB ERP',
    versionBadge: 'ERP 2026',
    role: 'Contabilidad PCGE, SIRE 8.4/14.4 y EEFF NIIF',
    description:
      'Sistema contable y tributario de alta densidad: alta guiada multiempresa, compras y ventas conciliadas automáticamente con Libro Diario y Estados Financieros comparativos.',
    benefits: [
      'Compras (8.4) y Ventas (14.4) integradas al Libro Diario',
      'Estados Financieros NIIF · Formato 3.1 SUNAT',
    ],
    videoFile: 'videos/atlob-erp.mp4',
    posterFile: 'posters/atlob-erp.webp',
    posterAlt: 'Interfaz real de ATLOB ERP mostrando libros contables PCGE y Estados Financieros',
    statusLabel: 'ERP 2026 · PCGE y NIIF',
    statusMetric: 'Archivo ERP: 12/12 periodos al día',
    secondaryMetric: 'SIRE 8.4/14.4 · Libro Diario · EEFF NIIF',
    icon: Layers,
  },
  {
    id: 'panel',
    code: '04',
    name: 'ATLOB Panel',
    versionBadge: 'Web SaaS',
    role: 'Control operativo y CRM para estudios contables',
    description:
      'Centro de mando para estudios contables: distribución de carga laboral, vencimientos por dígito RUC, KPIs del equipo, biblioteca documental por cliente y pipeline comercial.',
    benefits: [
      'Seguimiento mensual de SIRE y PDT 621 por dígito RUC 0–9',
      'KPIs del equipo, cronómetro en vivo y biblioteca documental',
    ],
    videoFile: 'videos/atlob-panel.mp4',
    posterFile: 'posters/atlob-panel.webp',
    posterAlt: 'Interfaz real de ATLOB Panel con control de vencimientos por RUC y KPIs',
    statusLabel: 'Web SaaS · Control Operativo',
    statusMetric: 'Panel: Trazabilidad por RUC 0–9',
    secondaryMetric: 'Supervisión, carga laboral y CRM Kanban',
    icon: BarChart3,
  },
  {
    id: 'planillas',
    code: '05',
    name: 'ATLOB Planillas',
    versionBadge: 'Multi-Empresa 2026',
    role: 'Planillas multiempresa, boletas y exportación PLAME',
    description:
      'Gestión integral de planillas multiempresa (General, MYPE y Construcción Civil) con Tabla 22 editable, importador TXT de 4ta Categoría, boletas D.S. 001-98-TR y exportación PLAME.',
    benefits: [
      'Tabla 22 multiempresa y boletas oficiales D.S. 001-98-TR',
      'Importador 4ta Categoría y exportación .rem / .jor / PLAME',
    ],
    videoFile: 'videos/atlob-planillas.mp4',
    posterFile: 'posters/atlob-planillas.webp',
    posterAlt: 'Interfaz real de ATLOB Planillas con cálculo Tabla 22 y exportación PLAME',
    statusLabel: 'Multi-Empresa · PLAME y T-Registro',
    statusMetric: 'PLAME / T-Registro: Validación 100%',
    secondaryMetric: 'General, MYPE y Construcción Civil',
    icon: Users,
  },
];

const WORKFLOW_MODAL_STEPS = [
  {
    step: '01',
    title: 'Monitoreo preventivo (ATLOB Buzón)',
    detail:
      'Operamos con usuario secundario autorizado (sin solicitar Clave SOL principal) y vigilamos diariamente notificaciones y actos críticos multi-RUC.',
  },
  {
    step: '02',
    title: 'Validación SIRE y SPOT (ATLOB Sync)',
    detail:
      'Contrastamos propuestas RCE/RVIE, bóveda XML/PDF/CDR y detracciones SPOT para elaborar la pre-liquidación PDT 621 sin brechas.',
  },
  {
    step: '03',
    title: 'Contabilidad y planillas (ATLOB ERP + Planillas)',
    detail:
      'Integramos Compras 8.4, Ventas 14.4, Libro Diario, Estados Financieros NIIF y planillas multiempresa con exportación validada para PLAME.',
  },
  {
    step: '04',
    title: 'Control y trazabilidad (ATLOB Panel)',
    detail:
      'Supervisamos vencimientos por último dígito de RUC, carga operativa y entrega de constancias verificables organizadas por periodo.',
  },
];

export function TechEcosystemSection({
  onNavigate,
  onRequestQuoteForNeed,
}: TechEcosystemSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPaused, setIsAutoPaused] = useState(false);
  const [workflowModalOpen, setWorkflowModalOpen] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const activeSystem = ECOSYSTEM_SYSTEMS[activeIndex];
  const activePosterUrl = resolvePublicAssetUrl(activeSystem.posterFile);
  const activeVideoUrl = resolvePublicAssetUrl(activeSystem.videoFile);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    setPrefersReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  // Discreet auto-cycle that pauses on interaction or prefers-reduced-motion
  useEffect(() => {
    if (isAutoPaused || workflowModalOpen || prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ECOSYSTEM_SYSTEMS.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [isAutoPaused, workflowModalOpen, prefersReducedMotion]);

  useEffect(() => {
    if (!workflowModalOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setWorkflowModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [workflowModalOpen]);

  return (
    <section
      id="ecosistema-tecnologico"
      aria-labelledby="ecosistema-heading"
      className="py-20 sm:py-28 bg-white scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[2px] w-8 bg-[#E5A924]" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.16em] text-[#1E6B9E] uppercase">
                Suite Operativa Propia · 5 Sistemas
              </p>
            </div>
            <h2
              id="ecosistema-heading"
              className="text-[clamp(1.9rem,3.3vw,2.9rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#08243E]"
            >
              Criterio contable respaldado por{' '}
              <span className="font-editorial text-[#1E6B9E] text-[1.08em]">
                tecnología propia.
              </span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() =>
              onNavigate ? onNavigate('/software') : onRequestQuoteForNeed?.('panel')
            }
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B2B4C] hover:text-[#1E6B9E] transition-colors cursor-pointer self-start lg:self-auto"
          >
            <span>Explorar ATLOB Software</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </motion.div>

        {/* Borderless 2-Column Interactive Showcase */}
        <div
          onMouseEnter={() => setIsAutoPaused(true)}
          onMouseLeave={() => setIsAutoPaused(false)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
        >
          {/* Left Column (5 cols): Hairline Interactive System Selector with layoutId Gold Bar */}
          <div
            role="tablist"
            aria-label="Sistemas de la suite operativa ATLOB"
            className="lg:col-span-5 divide-y divide-[#0B2B4C]/8 border-y border-[#0B2B4C]/8"
          >
            {ECOSYSTEM_SYSTEMS.map((sys, idx) => {
              const isActive = idx === activeIndex;
              const Icon = sys.icon;
              return (
                <button
                  key={sys.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="tech-ecosystem-stage"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => {
                    setIsAutoPaused(true);
                    setActiveIndex(idx);
                  }}
                  onClick={() => {
                    setIsAutoPaused(true);
                    setActiveIndex(idx);
                  }}
                  className="relative w-full text-left py-5 pl-5 pr-3 flex items-center justify-between gap-4 transition-colors duration-200 cursor-pointer group"
                >
                  {/* Animated gold indicator gliding smoothly via layoutId */}
                  {isActive && (
                    <motion.span
                      layoutId="active-tech-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute left-0 top-3 bottom-3 w-[3px] rounded-full bg-[#E5A924]"
                      aria-hidden="true"
                    />
                  )}

                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums transition-colors ${
                        isActive ? 'text-[#0B2B4C]' : 'text-[#475569]/75'
                      }`}
                    >
                      {sys.code}
                    </span>
                    <div className="min-w-0">
                      <span
                        className={`block text-base sm:text-lg font-bold tracking-tight transition-colors ${
                          isActive
                            ? 'text-[#08243E]'
                            : 'text-[#334155] group-hover:text-[#08243E]'
                        }`}
                      >
                        {sys.name}
                      </span>
                      <span className="block text-xs text-[#475569] truncate mt-0.5">
                        {sys.role}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center justify-center w-8 h-8 rounded-full transition-colors shrink-0 ${
                      isActive
                        ? 'bg-[#0B2B4C] text-[#E5A924]'
                        : 'bg-[#F2F7FB] text-[#1E6B9E] group-hover:bg-[#0B2B4C]/10'
                    }`}
                    aria-hidden="true"
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Column (7 cols): Real System Poster Stage + Direct Reference Video Trigger */}
          <div id="tech-ecosystem-stage" role="tabpanel" className="lg:col-span-7">
            <motion.div
              key={activeSystem.id}
              initial={{ opacity: 0.25, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-3xl bg-[#F2F7FB]/80 overflow-hidden shadow-[0_24px_60px_rgba(11,43,76,0.06)]"
            >
              {/* Real System Screenshot Preview with Click-to-Play Reference Video */}
              <div
                onClick={() => setWorkflowModalOpen(true)}
                className="relative aspect-[16/9] w-full overflow-hidden bg-[#08243E] cursor-pointer group"
              >
                <img
                  src={activePosterUrl}
                  alt={activeSystem.posterAlt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#08243E]/90 via-[#08243E]/30 to-[#08243E]/55"
                  aria-hidden="true"
                />

                {/* Top minimal system label */}
                <div className="absolute top-4 sm:top-5 left-5 sm:left-6 right-5 sm:right-6 flex items-center justify-between text-[11px] font-mono text-white/95 gap-3">
                  <span className="uppercase tracking-[0.14em] text-[#E5A924] font-semibold truncate">
                    {activeSystem.code} · {activeSystem.name}
                  </span>
                  <span className="tabular-nums opacity-90 shrink-0">
                    {activeSystem.statusLabel}
                  </span>
                </div>

                {/* Centered Play Hint */}
                <div
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                  aria-hidden="true"
                >
                  <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#E5A924]/95 text-[#08243E] shadow-[0_12px_32px_rgba(8,36,62,0.45)] group-hover:scale-105 transition-transform">
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  </span>
                </div>

                {/* Bottom Status Micro-Indicator Overlay */}
                <div className="absolute bottom-4 sm:bottom-5 left-5 sm:left-6 right-5 sm:right-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                  <div className="rounded-2xl bg-[#08243E]/88 backdrop-blur-md px-4 py-2.5 text-white border border-white/10">
                    <p className="font-mono text-xs sm:text-sm font-semibold text-[#E5A924] tabular-nums">
                      {activeSystem.statusMetric}
                    </p>
                    <p className="text-[11px] text-slate-200 mt-0.5">
                      {activeSystem.secondaryMetric}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setWorkflowModalOpen(true);
                    }}
                    aria-label={`Reproducir video referencial de ${activeSystem.name}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#E5A924] text-[#08243E] hover:bg-[#F0BC44] px-4 py-2.5 text-xs font-bold transition-colors self-start sm:self-auto cursor-pointer whitespace-nowrap shadow-sm"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    <span>Ver video referencial</span>
                  </button>
                </div>
              </div>

              {/* Concise Summary + 2 Key Benefits + Direct Modal Trigger */}
              <div className="p-7 sm:p-9 space-y-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#08243E]">
                      {activeSystem.name}
                    </h3>
                    <span className="inline-flex items-center rounded-full bg-white border border-[#0B2B4C]/12 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#1E6B9E]">
                      {activeSystem.versionBadge}
                    </span>
                  </div>
                  <p className="mt-2 text-sm sm:text-base text-[#334155] leading-relaxed">
                    {activeSystem.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[#0B2B4C]/8">
                  {activeSystem.benefits.map((benefit) => (
                    <div key={benefit} className="flex items-start gap-2.5 text-sm text-[#08243E]">
                      <Check
                        className="w-4 h-4 text-[#1E6B9E] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="leading-snug">{benefit}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setWorkflowModalOpen(true)}
                    data-testid="open-workflow-modal-btn"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#0B2B4C] text-white hover:bg-[#1E6B9E] transition-colors px-5 py-2.5 text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap"
                  >
                    <Play className="w-3.5 h-3.5 text-[#E5A924] fill-[#E5A924]" aria-hidden="true" />
                    <span>Ver video y flujo operativo</span>
                  </button>

                  <span className="text-xs text-[#475569]">
                    Suite ATLOB · Disponible en servicio o licencia
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Interactive Workflow Modal with Real Reference Videos for All 5 Updated Systems */}
      <AnimatePresence>
        {workflowModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setWorkflowModalOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="workflow-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#08243E]/65 backdrop-blur-xs overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl rounded-3xl bg-white shadow-[0_28px_70px_rgba(8,36,62,0.34)] overflow-hidden my-auto"
            >
              {/* Modal Header */}
              <div className="px-6 sm:px-8 py-5 border-b border-[#0B2B4C]/8 flex items-center justify-between gap-4 bg-[#F2F7FB]">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1E6B9E]">
                    Video Referencial · {activeSystem.code} {activeSystem.name}
                  </p>
                  <h3
                    id="workflow-modal-title"
                    className="mt-1 text-lg sm:text-xl font-bold text-[#08243E] truncate"
                  >
                    {activeSystem.role}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setWorkflowModalOpen(false)}
                  aria-label="Cerrar modal de video y flujo operativo"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white text-[#0B2B4C] hover:bg-[#0B2B4C] hover:text-white transition-colors cursor-pointer shrink-0 shadow-xs"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-5 max-h-[80vh] overflow-y-auto">
                {/* Interactive System Switcher Pills for All 5 Videos */}
                <div
                  role="tablist"
                  aria-label="Seleccionar video referencial del sistema ATLOB"
                  className="flex flex-wrap items-center gap-2"
                >
                  {ECOSYSTEM_SYSTEMS.map((sys, idx) => {
                    const selected = idx === activeIndex;
                    return (
                      <button
                        key={sys.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveIndex(idx)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#0B2B4C] text-white shadow-xs'
                            : 'bg-[#F2F7FB] text-[#334155] hover:bg-[#0B2B4C]/10 hover:text-[#08243E]'
                        }`}
                      >
                        <span
                          className={`font-mono text-[10px] ${
                            selected ? 'text-[#E5A924]' : 'text-[#1E6B9E]'
                          }`}
                        >
                          {sys.code}
                        </span>
                        <span>{sys.name}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Real 16:9 Reference Video Player */}
                <div className="aspect-video w-full rounded-2xl bg-[#08243E] overflow-hidden relative shadow-[0_14px_36px_rgba(8,36,62,0.18)]">
                  <video
                    key={activeSystem.id}
                    src={activeVideoUrl}
                    poster={activePosterUrl}
                    controls
                    autoPlay={!prefersReducedMotion}
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-contain bg-[#08243E]"
                  >
                    Tu navegador no soporta la reproducción de video HTML5.
                  </video>
                </div>

                <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                  <strong className="text-[#08243E]">{activeSystem.name}:</strong>{' '}
                  {activeSystem.description}
                </p>

                {/* Step-by-Step Operational Flow Breakdown */}
                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {WORKFLOW_MODAL_STEPS.map((item) => (
                    <li key={item.step} className="rounded-2xl bg-[#F2F7FB] p-4">
                      <span className="font-mono text-xs font-bold text-[#1E6B9E] tabular-nums">
                        PASO {item.step}
                      </span>
                      <h4 className="mt-1 text-sm font-bold text-[#08243E]">{item.title}</h4>
                      <p className="mt-1.5 text-xs text-[#334155] leading-relaxed">
                        {item.detail}
                      </p>
                    </li>
                  ))}
                </ol>

                {/* Modal Footer Actions */}
                <div className="pt-4 border-t border-[#0B2B4C]/8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <p className="text-xs text-[#475569] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#1E6B9E] shrink-0" aria-hidden="true" />
                    <span>Puedes iniciar con un Diagnóstico Express desde S/ 35.</span>
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setWorkflowModalOpen(false)}
                      className="px-4 py-2 rounded-full bg-[#F2F7FB] text-xs font-semibold text-[#0B2B4C] hover:bg-[#0B2B4C]/10 transition-colors cursor-pointer"
                    >
                      Cerrar
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setWorkflowModalOpen(false);
                        onNavigate?.('/software');
                      }}
                      className="px-4 py-2 rounded-full border border-[#0B2B4C]/20 text-xs font-semibold text-[#0B2B4C] hover:bg-[#F2F7FB] transition-colors cursor-pointer"
                    >
                      Ver planes de Software
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setWorkflowModalOpen(false);
                        onNavigate?.('/diagnosticos');
                      }}
                      className="px-5 py-2 rounded-full bg-[#0B2B4C] text-white text-xs font-semibold hover:bg-[#1E6B9E] transition-colors cursor-pointer"
                    >
                      Ver Diagnósticos
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
