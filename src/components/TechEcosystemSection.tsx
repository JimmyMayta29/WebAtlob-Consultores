import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Bell,
  Check,
  Cpu,
  Database,
  FileCheck2,
  Layers,
  Play,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { EDITORIAL_PHOTOS, EditorialImage } from './EditorialImage';
import type { AtlobRoute } from '../utils/routes';

interface TechEcosystemSectionProps {
  onNavigate?: (route: AtlobRoute) => void;
  onRequestQuoteForNeed?: (needId: string) => void;
}

interface EcosystemSystem {
  id: string;
  code: string;
  name: string;
  role: string;
  description: string;
  benefits: [string, string];
  photo: string;
  photoAlt: string;
  statusLabel: string;
  statusMetric: string;
  secondaryMetric: string;
  icon: typeof Bell;
}

const ECOSYSTEM_SYSTEMS: EcosystemSystem[] = [
  {
    id: 'atlob-buzon',
    code: '01',
    name: 'ATLOB Buzón',
    role: 'Monitoreo preventivo SUNAT y SUNAFIL',
    description:
      'Supervisión continua de notificaciones electrónicas para clasificar alertas tributarias y laborales antes de cualquier vencimiento.',
    benefits: [
      'Revisión diaria de Buzón SOL y Casilla SUNAFIL',
      'Escalamiento oportuno para descargos sustentados',
    ],
    photo: EDITORIAL_PHOTOS.financialArchitecture,
    photoAlt: 'Arquitectura institucional simbolizando vigilancia tributaria preventiva',
    statusLabel: 'Buzón SOL · Casilla SUNAFIL',
    statusMetric: 'Buzón SOL: 0 alertas vencidas',
    secondaryMetric: 'Monitoreo activo por RUC',
    icon: Bell,
  },
  {
    id: 'atlob-sync',
    code: '02',
    name: 'ATLOB Sync',
    role: 'Validación cruzada SIRE y comprobantes',
    description:
      'Contraste estructurado entre comprobantes electrónicos, compras/ventas SIRE y conciliación bancaria antes del cierre mensual.',
    benefits: [
      'Cruce automatizado Compras / Ventas SIRE',
      'Detección temprana de diferencias antes del PDT 621',
    ],
    photo: EDITORIAL_PHOTOS.auditAnalysis,
    photoAlt: 'Panel financiero con métricas conciliadas en estación de trabajo ejecutiva',
    statusLabel: 'Motor de Conciliación SIRE',
    statusMetric: 'SIRE: 100% conciliado',
    secondaryMetric: 'Cruce CPE vs. bancos sin brechas',
    icon: Database,
  },
  {
    id: 'atlob-erp',
    code: '03',
    name: 'ATLOB ERP',
    role: 'Repositorio y trazabilidad documental',
    description:
      'Archivo digital modular que centraliza constancias oficiales, estados financieros y expediente contable histórico por periodo.',
    benefits: [
      'Constancias ordenadas por RUC y periodo fiscal',
      'Base lista para proyectos de Panel Ejecutivo BI',
    ],
    photo: EDITORIAL_PHOTOS.accountingDesk,
    photoAlt: 'Escritorio corporativo con archivadores organizados y reportes ejecutivos',
    statusLabel: 'Archivo Auditable de Constancias',
    statusMetric: 'Archivo ERP: 12/12 periodos al día',
    secondaryMetric: 'Constancias SIRE · PDT · PLAME',
    icon: Layers,
  },
  {
    id: 'atlob-sanciones',
    code: '04',
    name: 'ATLOB Sanciones Pro 2026',
    role: 'Cálculo de gradualidad y contingencias',
    description:
      'Motor normativo interno para simular multas, rebajas por gradualidad e intereses referenciales antes de regularizar periodos.',
    benefits: [
      'Simulación comparativa de rebajas por gradualidad',
      'Criterio cuantitativo antes de rectificar ante SUNAT',
    ],
    photo: EDITORIAL_PHOTOS.boardroomAdvisory,
    photoAlt: 'Directivos revisando cálculos tributarios y estrategia de regularización',
    statusLabel: 'Simulador Tributario 2026',
    statusMetric: 'UIT 2026: S/ 5,500',
    secondaryMetric: 'Cálculo de gradualidad verificado',
    icon: ShieldAlert,
  },
  {
    id: 'atlob-fiscal-ai',
    code: '05',
    name: 'ATLOB Fiscal AI',
    role: 'Asistencia analítica supervisada',
    description:
      'Apoyo interno de contraste normativo y consistencia documental que agiliza revisiones siempre bajo filtro de contadores colegiados.',
    benefits: [
      'Revisión preliminar acelerada de expedientes',
      'Validación final obligatoria por equipo colegiado',
    ],
    photo: EDITORIAL_PHOTOS.executiveStrategy,
    photoAlt: 'Oficina ejecutiva contemporánea para análisis normativo y estratégico',
    statusLabel: 'Contraste Normativo Asistido',
    statusMetric: 'Fiscal AI: Revisión colegiada activa',
    secondaryMetric: 'Criterio técnico humano al cierre',
    icon: Cpu,
  },
];

const WORKFLOW_MODAL_STEPS = [
  {
    step: '01',
    title: 'Acceso seguro con usuario secundario',
    detail:
      'Configuramos permisos acotados sin solicitar tu Clave SOL principal y activamos el calendario por último dígito de RUC.',
  },
  {
    step: '02',
    title: 'Validación cruzada (ATLOB Sync + Buzón)',
    detail:
      'Contrastamos comprobantes electrónicos SIRE, movimientos bancarios y notificaciones de SUNAT/SUNAFIL para identificar brechas.',
  },
  {
    step: '03',
    title: 'Simulación y pre-liquidación (Sanciones Pro + criterio técnico)',
    detail:
      'Evaluamos impuestos, gradualidad aplicable si hay regularización y compartimos el preliminar antes de cualquier envío oficial.',
  },
  {
    step: '04',
    title: 'Presentación y archivo auditable (ATLOB ERP)',
    detail:
      'Declaramos con conformidad previa y entregamos constancias verificables organizadas por periodo para control gerencial.',
  },
];

export function TechEcosystemSection({
  onNavigate,
  onRequestQuoteForNeed,
}: TechEcosystemSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPaused, setIsAutoPaused] = useState(false);
  const [workflowModalOpen, setWorkflowModalOpen] = useState(false);

  const activeSystem = ECOSYSTEM_SYSTEMS[activeIndex];

  // Discreet auto-cycle that pauses on interaction or prefers-reduced-motion
  useEffect(() => {
    if (isAutoPaused || workflowModalOpen) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ECOSYSTEM_SYSTEMS.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [isAutoPaused, workflowModalOpen]);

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
                Suite Operativa Interna · 5 Sistemas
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
              onRequestQuoteForNeed
                ? onRequestQuoteForNeed('panel')
                : onNavigate?.('/panel')
            }
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B2B4C] hover:text-[#1E6B9E] transition-colors cursor-pointer self-start lg:self-auto"
          >
            <span>Explorar Panel Ejecutivo BI</span>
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

          {/* Right Column (7 cols): Dynamic Visual Stage */}
          <div id="tech-ecosystem-stage" role="tabpanel" className="lg:col-span-7">
            <motion.div
              key={activeSystem.id}
              initial={{ opacity: 0.25, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-3xl bg-[#F2F7FB]/80 overflow-hidden shadow-[0_24px_60px_rgba(11,43,76,0.06)]"
            >
              {/* Modern Editorial Visual Composition with Animated Live-Status Bar */}
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <EditorialImage
                  src={activeSystem.photo}
                  alt={activeSystem.photoAlt}
                  priority
                  className="w-full h-full"
                  imgClassName="scale-[1.01]"
                  overlayClassName="bg-gradient-to-t from-[#08243E]/85 via-[#0B2B4C]/35 to-[#0B2B4C]/10"
                />

                {/* Top minimal system label */}
                <div className="absolute top-5 left-6 right-6 flex items-center justify-between text-[11px] font-mono text-white/90">
                  <span className="uppercase tracking-[0.14em] text-[#E5A924] font-semibold">
                    {activeSystem.code} · {activeSystem.name}
                  </span>
                  <span className="tabular-nums opacity-85">{activeSystem.statusLabel}</span>
                </div>

                {/* Sleek Minimalist Status Micro-Indicator Overlay */}
                <div className="absolute bottom-5 left-6 right-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                  <div className="rounded-2xl bg-[#08243E]/85 backdrop-blur-md px-4 py-3 text-white">
                    <p className="font-mono text-xs sm:text-sm font-semibold text-[#E5A924] tabular-nums">
                      {activeSystem.statusMetric}
                    </p>
                    <p className="text-[11px] text-slate-200 mt-0.5">
                      {activeSystem.secondaryMetric}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setWorkflowModalOpen(true)}
                    aria-label="Reproducir vista del flujo operativo ATLOB"
                    className="inline-flex items-center gap-2 rounded-full bg-[#E5A924] text-[#08243E] hover:bg-[#F0BC44] px-4 py-2.5 text-xs font-bold transition-colors self-start sm:self-auto cursor-pointer whitespace-nowrap"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    <span>Ver flujo operativo</span>
                  </button>
                </div>
              </div>

              {/* Concise Summary + 2 Key Benefits + Direct Modal Trigger */}
              <div className="p-7 sm:p-9 space-y-6">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#08243E]">
                    {activeSystem.name}
                  </h3>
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
                    <span>Ver flujo operativo</span>
                  </button>

                  <span className="text-xs text-[#475569]">
                    Aplicado según alcance contratado · BI a medida por proyecto
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Interactive Workflow Modal (Ready for 16:9 Explanatory Video + Step-by-Step Traceability) */}
      <AnimatePresence>
        {workflowModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setWorkflowModalOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="workflow-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#08243E]/60 backdrop-blur-xs overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl rounded-3xl bg-white shadow-[0_28px_70px_rgba(8,36,62,0.34)] overflow-hidden my-auto"
            >
              {/* Modal Header */}
              <div className="px-6 sm:px-8 py-5 border-b border-[#0B2B4C]/8 flex items-center justify-between gap-4 bg-[#F2F7FB]">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1E6B9E]">
                    Flujo Operativo ATLOB · Trazabilidad y Regularización
                  </p>
                  <h3
                    id="workflow-modal-title"
                    className="mt-1 text-lg sm:text-xl font-bold text-[#08243E]"
                  >
                    Del levantamiento inicial a las constancias verificables
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setWorkflowModalOpen(false)}
                  aria-label="Cerrar modal de flujo de trabajo"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white text-[#0B2B4C] hover:bg-[#0B2B4C] hover:text-white transition-colors cursor-pointer shrink-0 shadow-xs"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-6 max-h-[78vh] overflow-y-auto">
                {/* 16:9 Explanatory Video Ready Container */}
                <div className="aspect-video w-full rounded-2xl bg-[#08243E] p-6 sm:p-8 text-white flex flex-col justify-between relative overflow-hidden">
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(circle at 85% 20%, rgba(30, 107, 158, 0.45) 0%, rgba(8, 36, 62, 0.94) 70%)',
                    }}
                    aria-hidden="true"
                  />
                  <div className="relative z-10 flex items-center justify-between text-xs font-mono text-slate-300">
                    <span className="inline-flex items-center gap-2 text-[#E5A924]">
                      <FileCheck2 className="w-4 h-4" aria-hidden="true" />
                      ESPACIO 16:9 PREPARADO PARA VIDEO EXPLICATIVO
                    </span>
                    <span className="tabular-nums">ATLOB 2026</span>
                  </div>

                  <div className="relative z-10 max-w-xl">
                    <p className="text-xl sm:text-2xl font-bold leading-snug text-white">
                      Circuito verificado en 4 etapas con usuarios secundarios y respaldo por periodo.
                    </p>
                    <p className="mt-2 text-xs sm:text-sm text-slate-200 leading-relaxed">
                      Cuando incorpores el archivo MP4/WebM institucional 16:9, este contenedor
                      reproducirá el video explicativo respetando{' '}
                      <span className="font-mono text-[#E5A924]">prefers-reduced-motion</span> y{' '}
                      <span className="font-mono text-[#E5A924]">prefers-reduced-data</span>.
                    </p>
                  </div>

                  <div className="relative z-10 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs font-mono text-slate-300">
                    <span>ATLOB Buzón</span>
                    <span>·</span>
                    <span>ATLOB Sync</span>
                    <span>·</span>
                    <span>ATLOB ERP</span>
                    <span>·</span>
                    <span>Sanciones Pro 2026</span>
                    <span>·</span>
                    <span>Fiscal AI</span>
                  </div>
                </div>

                {/* Step-by-Step Regularization & Traceability Breakdown */}
                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                  <div className="flex items-center gap-2.5">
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
