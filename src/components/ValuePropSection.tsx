import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { VALUE_PILLARS, type ValuePillar } from '../data/atlobData';
import { AtlobColorIsotipo } from './AtlobLogo';
import { computePolarCardPosition, lerpValue } from '../utils/orbitalMath';
import type { AtlobRoute } from '../utils/routes';

interface ValuePropSectionProps {
  onNavigate?: (route: AtlobRoute) => void;
}

const ROUTE_PREVIEW_CARDS: { route: AtlobRoute; label: string; summary: string }[] = [
  {
    route: '/diagnosticos',
    label: 'Diagnósticos desde S/ 35',
    summary: 'Express, Operativo e Integral Acotado con entregable técnico.',
  },
  {
    route: '/servicios',
    label: 'Portafolio de Servicios',
    summary: 'Gestión mensual recurrente y atención especializada SUNAT/SUNAFIL.',
  },
  {
    route: '/panel',
    label: 'Panel Ejecutivo',
    summary: 'Tablero gerencial interactivo por proyecto sobre datos reales.',
  },
  {
    route: '/cotizacion',
    label: 'Pre-Cotizador Rápido',
    summary: 'Arma tu resumen en 3 pasos y coordina por WhatsApp.',
  },
];

const ARENA_WIDTH = 960;
const ARENA_HEIGHT = 520;
const ORBIT_CX = ARENA_WIDTH / 2;
const ORBIT_CY = ARENA_HEIGHT / 2;
const ORBIT_RADIUS_X = 305;
const ORBIT_VERTICAL_FACTOR = 0.5;
const CARD_WIDTH = 286;
const CARD_HEIGHT = 176;
const INITIAL_ANGLE = -Math.PI / 6;

export function ValuePropSection({ onNavigate }: ValuePropSectionProps) {
  const [selectedNumber, setSelectedNumber] = useState<string | null>(null);
  const [isManualPaused, setIsManualPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isDesktopOrbit, setIsDesktopOrbit] = useState(false);

  const angleRef = useRef(INITIAL_ANGLE);
  const velocityRef = useRef(0.2);
  const lastFrameRef = useRef<number | null>(null);
  const rafIdRef = useRef<number>(0);
  const startLoopRef = useRef<(() => void) | null>(null);
  const hoveredRef = useRef(false);
  const touchPausedRef = useRef(false);
  const manualPausedRef = useRef(false);
  const selectedRef = useRef<string | null>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);

  selectedRef.current = selectedNumber;
  manualPausedRef.current = isManualPaused;

  const selectedPillar: ValuePillar | null =
    VALUE_PILLARS.find((item) => item.number === selectedNumber) ?? null;

  useEffect(() => {
    const motionMedia = window.matchMedia('(prefers-reduced-motion: reduce)');
    const viewportMedia = window.matchMedia('(min-width: 1024px)');

    const syncFlags = () => {
      setPrefersReducedMotion(motionMedia.matches);
      setIsDesktopOrbit(viewportMedia.matches);
    };

    syncFlags();
    motionMedia.addEventListener('change', syncFlags);
    viewportMedia.addEventListener('change', syncFlags);
    return () => {
      motionMedia.removeEventListener('change', syncFlags);
      viewportMedia.removeEventListener('change', syncFlags);
    };
  }, []);

  // Pure GPU-composited requestAnimationFrame orbit loop (zero 60Hz React setState re-renders;
  // idles completely when paused or modal is open to avoid wasted CPU/compositor frames).
  useEffect(() => {
    if (!isDesktopOrbit || prefersReducedMotion) {
      startLoopRef.current = null;
      return;
    }

    const applyPositions = (angle: number) => {
      VALUE_PILLARS.forEach((_, index) => {
        const node = slotRefs.current[index];
        if (!node) return;
        const pos = computePolarCardPosition({
          index,
          total: VALUE_PILLARS.length,
          angleRad: angle,
          cx: ORBIT_CX,
          cy: ORBIT_CY,
          radiusX: ORBIT_RADIUS_X,
          verticalFactor: ORBIT_VERTICAL_FACTOR,
        });
        const dx = pos.x - ORBIT_CX;
        const dy = pos.y - ORBIT_CY;
        node.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${pos.scale})`;
        node.style.zIndex = String(pos.zIndex);
      });
    };

    applyPositions(angleRef.current);

    const cruiseSpeed = 0.22;

    const tick = (timestamp: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = timestamp;
      }
      const dt = Math.min(0.05, (timestamp - lastFrameRef.current) / 1000);
      lastFrameRef.current = timestamp;

      const shouldMove =
        !hoveredRef.current &&
        !touchPausedRef.current &&
        !manualPausedRef.current &&
        !selectedRef.current;

      const targetVelocity = shouldMove ? cruiseSpeed : 0;
      const smoothing = shouldMove ? 0.08 : 0.26;
      velocityRef.current = lerpValue(velocityRef.current, targetVelocity, smoothing);

      if (!shouldMove && Math.abs(velocityRef.current) < 0.004) {
        velocityRef.current = 0;
        lastFrameRef.current = null;
        rafIdRef.current = 0;
        return;
      }

      if (Math.abs(velocityRef.current) > 0.0004) {
        angleRef.current = (angleRef.current + velocityRef.current * dt) % (Math.PI * 2);
        applyPositions(angleRef.current);
      }

      rafIdRef.current = window.requestAnimationFrame(tick);
    };

    const ensureRunning = () => {
      if (rafIdRef.current === 0) {
        lastFrameRef.current = null;
        rafIdRef.current = window.requestAnimationFrame(tick);
      }
    };

    startLoopRef.current = ensureRunning;
    ensureRunning();

    return () => {
      if (rafIdRef.current !== 0) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = 0;
      }
      startLoopRef.current = null;
      lastFrameRef.current = null;
    };
  }, [isDesktopOrbit, prefersReducedMotion]);

  // Wake orbital animation when user resumes or closes modal
  useEffect(() => {
    if (!isManualPaused && !selectedNumber) {
      startLoopRef.current?.();
    }
  }, [isManualPaused, selectedNumber]);

  useEffect(() => {
    if (!selectedNumber) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedNumber(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedNumber]);

  const cyclePillar = (direction: -1 | 1) => {
    if (!selectedNumber) return;
    const currentIndex = VALUE_PILLARS.findIndex((p) => p.number === selectedNumber);
    const nextIndex = (currentIndex + direction + VALUE_PILLARS.length) % VALUE_PILLARS.length;
    setSelectedNumber(VALUE_PILLARS[nextIndex].number);
  };

  return (
    <section id="propuesta-valor" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[2px] w-8 bg-[#E5A924]" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.14em] text-[#1E6B9E] uppercase">
                Propuesta de valor
              </p>
            </div>
            <h2 className="text-[clamp(1.75rem,3vw,2.65rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#08243E]">
              Un estudio diseñado para acompañar decisiones y cumplir obligaciones con trazabilidad.
            </h2>
          </div>

          {isDesktopOrbit && !prefersReducedMotion && (
            <div className="flex items-center gap-3 self-start lg:self-auto">
              <p className="text-xs text-[#475569]">
                Pasa el cursor para pausar · Haz clic para centrar
              </p>
              <button
                type="button"
                onClick={() => {
                  touchPausedRef.current = false;
                  setIsManualPaused((prev) => !prev);
                }}
                aria-pressed={isManualPaused}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#0B2B4C]/15 bg-[#F2F7FB] text-xs font-semibold text-[#0B2B4C] hover:border-[#1E6B9E] transition-colors cursor-pointer"
              >
                {isManualPaused ? (
                  <>
                    <Play className="w-3.5 h-3.5 text-[#1E6B9E]" aria-hidden="true" />
                    <span>Reanudar órbita</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-3.5 h-3.5 text-[#1E6B9E]" aria-hidden="true" />
                    <span>Pausar órbita</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        <LayoutGroup id="atlob-value-pillars">
          {/* Desktop Orbital Interactive Stage (GPU-composited translate3d, disabled under prefers-reduced-motion) */}
          {isDesktopOrbit && !prefersReducedMotion ? (
            <div
              data-testid="orbital-pillars-stage"
              onMouseEnter={() => {
                hoveredRef.current = true;
              }}
              onMouseLeave={() => {
                hoveredRef.current = false;
                startLoopRef.current?.();
              }}
              onTouchStart={() => {
                touchPausedRef.current = true;
              }}
              className="relative mt-10 mx-auto w-full max-w-[960px] h-[520px] rounded-2xl bg-[#F2F7FB]/80 border border-[#0B2B4C]/10 overflow-hidden"
            >
              {/* Subtle elliptical orbit guides & center emblem */}
              <svg
                viewBox={`0 0 ${ARENA_WIDTH} ${ARENA_HEIGHT}`}
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                <ellipse
                  cx={ORBIT_CX}
                  cy={ORBIT_CY}
                  rx={ORBIT_RADIUS_X}
                  ry={ORBIT_RADIUS_X * ORBIT_VERTICAL_FACTOR}
                  fill="none"
                  stroke="#0B2B4C"
                  strokeOpacity="0.1"
                  strokeWidth="1.2"
                  strokeDasharray="5 6"
                />
                <ellipse
                  cx={ORBIT_CX}
                  cy={ORBIT_CY}
                  rx={ORBIT_RADIUS_X * 0.56}
                  ry={ORBIT_RADIUS_X * ORBIT_VERTICAL_FACTOR * 0.56}
                  fill="none"
                  stroke="#E5A924"
                  strokeOpacity="0.32"
                  strokeWidth="1"
                />
                <line x1={ORBIT_CX - 22} y1={ORBIT_CY} x2={ORBIT_CX + 22} y2={ORBIT_CY} stroke="#1E6B9E" strokeOpacity="0.2" strokeWidth="1" />
                <line x1={ORBIT_CX} y1={ORBIT_CY - 22} x2={ORBIT_CX} y2={ORBIT_CY + 22} stroke="#1E6B9E" strokeOpacity="0.2" strokeWidth="1" />
              </svg>

              {/* Center institutional anchor */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center text-center pointer-events-none select-none z-[5]">
                <div className="w-16 h-16 rounded-2xl bg-white border border-[#0B2B4C]/10 shadow-sm flex items-center justify-center p-2.5">
                  <AtlobColorIsotipo className="w-11 h-11" decorative />
                </div>
                <p className="mt-2.5 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#0B2B4C] uppercase">
                  4 Pilares ATLOB
                </p>
              </div>

              {/* 4 Orbiting Cards positioned via GPU translate3d */}
              {VALUE_PILLARS.map((pillar, index) => {
                const initialPos = computePolarCardPosition({
                  index,
                  total: VALUE_PILLARS.length,
                  angleRad: INITIAL_ANGLE,
                  cx: ORBIT_CX,
                  cy: ORBIT_CY,
                  radiusX: ORBIT_RADIUS_X,
                  verticalFactor: ORBIT_VERTICAL_FACTOR,
                });
                const isSelected = selectedNumber === pillar.number;

                return (
                  <div
                    key={pillar.number}
                    ref={(el) => {
                      slotRefs.current[index] = el;
                    }}
                    style={{
                      left: `calc(50% - ${CARD_WIDTH / 2}px)`,
                      top: `calc(50% - ${CARD_HEIGHT / 2}px)`,
                      width: `${CARD_WIDTH}px`,
                      minHeight: `${CARD_HEIGHT}px`,
                      transform: `translate3d(${initialPos.x - ORBIT_CX}px, ${initialPos.y - ORBIT_CY}px, 0) scale(${initialPos.scale})`,
                      zIndex: initialPos.zIndex,
                      willChange: 'transform',
                    }}
                    className="absolute"
                  >
                    <motion.button
                      type="button"
                      layoutId={`pillar-card-${pillar.number}`}
                      onClick={() => setSelectedNumber(pillar.number)}
                      aria-label={`Ampliar pilar ${pillar.number}: ${pillar.title}`}
                      className={`w-full h-full text-left rounded-xl p-5 bg-white border transition-colors duration-200 shadow-[0_12px_28px_rgba(8,36,62,0.08)] cursor-pointer focus-visible:outline-[#1E6B9E] ${
                        isSelected
                          ? 'opacity-0 pointer-events-none'
                          : 'border-[#0B2B4C]/12 hover:border-[#1E6B9E]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#0B2B4C]/10">
                        <span className="font-mono text-xs font-semibold text-[#1E6B9E] tabular-nums">
                          {pillar.number}.
                        </span>
                        <span className="text-[11px] font-medium text-[#475569] truncate">
                          {pillar.keyControl}
                        </span>
                      </div>

                      <h3 className="mt-3 text-base font-bold text-[#08243E] leading-snug">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-[#334155] leading-relaxed line-clamp-3">
                        {pillar.summary}
                      </p>
                      <div className="mt-3 h-[2px] w-10 bg-[#E5A924]" aria-hidden="true" />
                    </motion.button>
                  </div>
                );
              })}
            </div>
          ) : (
            /* Accessible Static Grid Fallback for Mobile & prefers-reduced-motion */
            <div
              data-testid="static-pillars-grid"
              className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5"
            >
              {VALUE_PILLARS.map((pillar) => (
                <motion.button
                  key={pillar.number}
                  type="button"
                  layoutId={`pillar-card-${pillar.number}`}
                  onClick={() => setSelectedNumber(pillar.number)}
                  aria-label={`Ampliar pilar ${pillar.number}: ${pillar.title}`}
                  className="text-left rounded-xl p-6 bg-[#F2F7FB] border border-[#0B2B4C]/12 hover:border-[#1E6B9E] transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#0B2B4C]/10">
                    <span className="font-mono text-sm font-semibold text-[#1E6B9E] tabular-nums">
                      {pillar.number}.
                    </span>
                    <span className="text-xs font-medium text-[#475569]">
                      {pillar.keyControl}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#08243E]">{pillar.title}</h3>
                  <p className="mt-2 text-sm text-[#334155] leading-relaxed">{pillar.summary}</p>
                  <div className="mt-4 h-[2px] w-10 bg-[#E5A924]" aria-hidden="true" />
                </motion.button>
              ))}
            </div>
          )}

          {/* Shared-Layout Centered Expanded Spotlight Modal */}
          <AnimatePresence>
            {selectedPillar && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setSelectedNumber(null)}
                role="dialog"
                aria-modal="true"
                aria-labelledby="expanded-pillar-title"
                className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#08243E]/45 backdrop-blur-xs"
              >
                <motion.article
                  layoutId={`pillar-card-${selectedPillar.number}`}
                  onClick={(e) => e.stopPropagation()}
                  transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                  className="w-full max-w-xl rounded-2xl bg-white border border-[#0B2B4C]/15 p-7 sm:p-8 shadow-[0_28px_64px_rgba(8,36,62,0.28)]"
                >
                  <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#0B2B4C]/10">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm font-bold text-[#1E6B9E] tabular-nums">
                        Pilar {selectedPillar.number} / 04
                      </span>
                      <span className="text-xs text-[#475569]">· {selectedPillar.keyControl}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedNumber(null)}
                      aria-label="Cerrar detalle del pilar"
                      className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#0B2B4C] hover:bg-[#F2F7FB] transition-colors cursor-pointer"
                    >
                      <X className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </div>

                  <h3
                    id="expanded-pillar-title"
                    className="mt-5 text-2xl sm:text-3xl font-bold tracking-tight text-[#08243E]"
                  >
                    {selectedPillar.title}
                  </h3>

                  <p className="mt-4 text-base text-[#0B2B4C] leading-relaxed font-medium">
                    {selectedPillar.summary}
                  </p>

                  <p className="mt-3 text-sm sm:text-base text-[#334155] leading-relaxed">
                    {selectedPillar.detail}
                  </p>

                  <div className="mt-6 h-[2px] w-16 bg-[#E5A924]" aria-hidden="true" />

                  <div className="mt-7 pt-5 border-t border-[#0B2B4C]/10 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => cyclePillar(-1)}
                        aria-label="Pilar anterior"
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-[#0B2B4C]/15 text-xs font-semibold text-[#0B2B4C] hover:bg-[#F2F7FB] cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                        <span>Anterior</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => cyclePillar(1)}
                        aria-label="Pilar siguiente"
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-[#0B2B4C]/15 text-xs font-semibold text-[#0B2B4C] hover:bg-[#F2F7FB] cursor-pointer"
                      >
                        <span>Siguiente</span>
                        <ChevronRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedNumber(null)}
                      className="px-4 py-2 rounded-lg bg-[#0B2B4C] text-white text-xs font-semibold hover:bg-[#123A5E] transition-colors cursor-pointer"
                    >
                      Volver a órbita
                    </button>
                  </div>
                </motion.article>
              </motion.div>
            )}
          </AnimatePresence>
        </LayoutGroup>

        {/* Direct Route Exploration Strip on Home */}
        {onNavigate && (
          <div className="mt-14 pt-12 border-t border-[#0B2B4C]/10">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#1E6B9E] uppercase mb-5">
              Explora nuestras áreas
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {ROUTE_PREVIEW_CARDS.map((card) => (
                <button
                  key={card.route}
                  type="button"
                  onClick={() => onNavigate(card.route)}
                  className="group text-left rounded-xl p-5 bg-[#F2F7FB] border border-[#0B2B4C]/10 hover:border-[#1E6B9E] hover:bg-white transition-all duration-200 cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#08243E]">{card.label}</span>
                    <ArrowRight
                      className="w-4 h-4 text-[#1E6B9E] transition-transform group-hover:translate-x-0.5 shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2 text-xs text-[#475569] leading-relaxed">{card.summary}</p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
