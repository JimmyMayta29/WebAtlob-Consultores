import { useRef } from 'react';
import { ArrowDownRight, MessageCircle, ShieldCheck } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { BrandMediaSlot } from './AtlobLogo';
import { buildGeneralOrientationUrl } from '../utils/atlobLogic';

interface HeroSectionProps {
  onGoToDiagnostics: () => void;
}

export function HeroSection({ onGoToDiagnostics }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 70, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 70, damping: 24 });

  const gridShiftX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const gridShiftY = useTransform(smoothY, [-1, 1], [-12, 12]);
  const emblemShiftX = useTransform(smoothX, [-1, 1], [10, -10]);
  const emblemShiftY = useTransform(smoothY, [-1, 1], [10, -10]);

  const handlePointerMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const normX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const normY = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(normX);
    pointerY.set(normY);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const whatsappUrl = buildGeneralOrientationUrl();

  return (
    <section
      id="inicio"
      ref={sectionRef}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      className="relative min-h-[calc(100svh-4rem)] flex flex-col justify-between bg-[#123A5E] text-white overflow-hidden pt-10 pb-8"
    >
      {/* Subtle geometric vector grid with cursor parallax */}
      <motion.div
        style={{ x: gridShiftX, y: gridShiftY }}
        className="absolute -inset-8 hero-grid-pattern pointer-events-none"
        aria-hidden="true"
      />

      {/* Lively mid-blue directional ambient illumination */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 78% 36%, rgba(30, 107, 158, 0.42) 0%, rgba(18, 58, 94, 0.35) 44%, rgba(11, 43, 76, 0.55) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Precision vertical architectural hairlines */}
      <div className="absolute inset-y-0 left-1/2 w-px bg-white/[0.06] hidden lg:block pointer-events-none" aria-hidden="true" />
      <div className="absolute top-12 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#E5A924]/30 to-transparent pointer-events-none" aria-hidden="true" />

      {/* Main Hero Grid */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex-1 flex items-center py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center w-full">
          {/* Left Column: Editorial Headline & Actions */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3"
            >
              <span className="h-[1.5px] w-8 bg-[#E5A924] shrink-0" aria-hidden="true" />
              <p className="text-xs sm:text-[13px] font-semibold tracking-[0.16em] text-[#E5A924]">
                CONTABILIDAD, TRIBUTACIÓN Y GESTIÓN EMPRESARIAL
              </p>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(2.35rem,4.5vw,3.9rem)] font-bold leading-[1.08] tracking-[-0.025em] text-white max-w-2xl"
            >
              Información ordenada.{' '}
              <span className="text-slate-100">Decisiones mejor sustentadas.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl tracking-[0.01em]"
            >
              Asesoría profesional, cumplimiento verificable e innovación aplicada para personas naturales con negocio, MYPE y empresas en todo el Perú.
            </motion.p>

            {/* CTAs: 1 clear primary action + 1 secondary action */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2"
            >
              <button
                type="button"
                onClick={onGoToDiagnostics}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#E5A924] text-[#08243E] font-semibold text-sm sm:text-base hover:bg-[#F0BC44] active:scale-[0.99] transition-all duration-200 whitespace-nowrap cursor-pointer"
              >
                <span>Solicitar Diagnóstico</span>
                <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-white/30 bg-white/[0.06] text-white font-semibold text-sm sm:text-base hover:bg-white/12 hover:border-white/50 transition-all duration-200 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#E5A924] shrink-0" aria-hidden="true" />
                <span>Orientación Inicial Gratuita</span>
              </a>
            </motion.div>

            {/* Quiet security assurance line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200 pt-1"
            >
              <ShieldCheck className="w-4 h-4 text-[#E5A924] shrink-0" aria-hidden="true" />
              <span>
                Trabajo exclusivo con usuarios secundarios autorizados — nunca solicitamos tu Clave SOL principal.
              </span>
            </motion.div>
          </div>

          {/* Right Column: Institutional Emblem Portal */}
          <motion.div
            style={{ x: emblemShiftX, y: emblemShiftY }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex items-center justify-center"
          >
            <div className="relative w-full max-w-[420px] p-6 sm:p-8 rounded-2xl border border-white/15 bg-[#0E3152]/70 backdrop-blur-sm">
              <div className="flex items-center justify-between text-xs text-slate-200 border-b border-white/12 pb-3 mb-4">
                <span className="font-mono text-[#E5A924]">ESTÁNDAR ATLOB</span>
                <span className="font-mono text-slate-200">HUANCAYO · PERÚ</span>
              </div>

              <BrandMediaSlot priority="hero" />

              <div className="mt-4 pt-4 border-t border-white/12 grid grid-cols-3 gap-3 text-center">
                <div>
                  <p className="font-mono text-sm font-semibold text-white tabular-nums">SIRE / PLE</p>
                  <p className="text-[11px] text-slate-200 mt-0.5">Validación mensual</p>
                </div>
                <div className="border-x border-white/12 px-1">
                  <p className="font-mono text-sm font-semibold text-[#E5A924] tabular-nums">S/ 35 – 99</p>
                  <p className="text-[11px] text-slate-200 mt-0.5">Diagnósticos</p>
                </div>
                <div>
                  <p className="font-mono text-sm font-semibold text-white tabular-nums">24–72 h</p>
                  <p className="text-[11px] text-slate-200 mt-0.5">Entregable técnico</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Floating Trust Strip */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-white/15 bg-[#0E3152]/80 backdrop-blur-md px-5 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-xs sm:text-sm">
          <p className="font-medium text-white">
            Huancayo <span className="text-[#E5A924] mx-1.5" aria-hidden="true">·</span> Atención presencial coordinada y remota a todo el Perú.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-200 text-xs">
            <span>Personas naturales con negocio</span>
            <span aria-hidden="true">·</span>
            <span>MYPE y Régimen General</span>
            <span aria-hidden="true">·</span>
            <span>Constancias verificables</span>
          </div>
        </div>
      </div>
    </section>
  );
}
