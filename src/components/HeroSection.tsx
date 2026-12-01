import { useRef, useState } from 'react';
import {
  ArrowUpRight,
  BellRing,
  Calculator,
  MessageCircle,
  Scale,
  Users,
} from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { AtlobMarkSvg, BRAND_ASSETS } from './AtlobLogo';
import { buildGeneralOrientationUrl } from '../utils/atlobLogic';
import type { AtlobRoute } from '../utils/routes';

interface HeroSectionProps {
  onGoToDiagnostics: () => void;
  onNavigate?: (route: AtlobRoute) => void;
  onRequestQuoteForNeed?: (needId: string) => void;
}

export function HeroSection({
  onGoToDiagnostics,
  onNavigate,
  onRequestQuoteForNeed,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isotipoFailed, setIsotipoFailed] = useState(false);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 55, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 55, damping: 24 });

  const emblemX = useTransform(smoothX, [-1, 1], [-14, 14]);
  const emblemY = useTransform(smoothY, [-1, 1], [-12, 12]);
  const outerRingX = useTransform(smoothX, [-1, 1], [10, -10]);
  const outerRingY = useTransform(smoothY, [-1, 1], [8, -8]);

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerX.set(((event.clientX - rect.left) / rect.width) * 2 - 1);
    pointerY.set(((event.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const whatsappUrl = buildGeneralOrientationUrl();

  const quickAccessItems = [
    {
      id: 'contabilidad-sire',
      label: 'Contabilidad y SIRE',
      hint: 'IGV, Renta y libros',
      icon: Calculator,
      onClick: () => onNavigate?.('/servicios'),
    },
    {
      id: 'planillas-laboral',
      label: 'Planillas y Laboral',
      hint: 'T-Registro y PLAME',
      icon: Users,
      onClick: () => onNavigate?.('/servicios'),
    },
    {
      id: 'buzon-sol-sunafil',
      label: 'Buzón SOL / SUNAFIL',
      hint: 'Diagnóstico y alertas',
      icon: BellRing,
      onClick: () => onGoToDiagnostics(),
    },
    {
      id: 'fiscalizaciones',
      label: 'Fiscalizaciones',
      hint: 'Regularización técnica',
      icon: Scale,
      onClick: () =>
        onRequestQuoteForNeed
          ? onRequestQuoteForNeed('regularizacion')
          : onNavigate?.('/cotizacion'),
    },
  ];

  return (
    <section
      id="inicio"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative bg-white text-[#0B2B4C] overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle luminous radial light field */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 68% 64% at 78% 34%, rgba(242, 247, 251, 0.95) 0%, rgba(242, 247, 251, 0.35) 54%, rgba(255, 255, 255, 0) 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column (7 cols): Editorial Headline, Pill CTAs & Borderless Quick Access */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3"
            >
              <span className="h-[2px] w-8 bg-[#E5A924] shrink-0" aria-hidden="true" />
              <p className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-[#1E6B9E] uppercase">
                ASESORÍA PROFESIONAL · CUMPLIMIENTO · INNOVACIÓN
              </p>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(2.55rem,4.7vw,4.15rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#0B2B4C]"
            >
              Información{' '}
              <span className="font-editorial text-[#1E6B9E] text-[1.08em]">ordenada.</span>{' '}
              <br className="hidden sm:block" />
              Decisiones mejor{' '}
              <span className="font-editorial text-[#1E6B9E] text-[1.08em]">sustentadas.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg text-[#334155] leading-relaxed max-w-xl"
            >
              Estudio contable, tributario, laboral y de gestión empresarial con atención presencial
              coordinada en Huancayo y cobertura remota estructurada para negocios y empresas en
              todo el Perú.
            </motion.p>

            {/* Two Refined Pill CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1"
            >
              <button
                type="button"
                onClick={onGoToDiagnostics}
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#0B2B4C] text-white hover:bg-[#1E6B9E] hover:shadow-[0_14px_32px_rgba(11,43,76,0.18)] transition-all duration-250 pl-6 pr-2 py-2.5 text-sm sm:text-base font-semibold whitespace-nowrap cursor-pointer"
              >
                <span>Solicitar Diagnóstico</span>
                <span
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E5A924] text-[#08243E]"
                  aria-hidden="true"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#F2F7FB] text-[#0B2B4C] hover:bg-white hover:shadow-[0_12px_30px_rgba(11,43,76,0.09)] transition-all duration-250 px-6 py-3.5 text-sm sm:text-base font-semibold whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#1E6B9E] shrink-0" aria-hidden="true" />
                <span>Orientación Inicial Gratuita</span>
              </a>
            </motion.div>

            {/* 4 Borderless Quick-Access Operational Tiles */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="pt-4"
            >
              <div
                data-testid="hero-quick-access"
                className="grid grid-cols-2 sm:grid-cols-4 gap-3"
              >
                {quickAccessItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.onClick}
                      className="group text-left rounded-2xl bg-[#F2F7FB]/80 hover:bg-white hover:shadow-[0_20px_50px_rgba(11,43,76,0.08)] hover:-translate-y-1 p-4 transition-all duration-300 cursor-pointer flex flex-col justify-between gap-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white text-[#0B2B4C] group-hover:bg-[#0B2B4C] group-hover:text-white transition-colors duration-250 shadow-[0_4px_14px_rgba(11,43,76,0.05)]">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <ArrowUpRight
                          className="w-4 h-4 text-[#1E6B9E] opacity-55 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-250"
                          aria-hidden="true"
                        />
                      </div>
                      <div>
                        <span className="block text-xs sm:text-[13px] font-bold text-[#08243E] leading-snug">
                          {item.label}
                        </span>
                        <span className="block text-[11px] text-[#475569] mt-0.5 leading-tight">
                          {item.hint}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <p className="mt-5 text-xs text-[#475569]">
                Huancayo · Presencial coordinada y remota a todo el Perú · Trabajo exclusivo con usuarios secundarios autorizados.
              </p>
            </motion.div>
          </div>

          {/* Right Column (5 cols): Free-Floating Animated 3D ATLOB Isotipo (Zero Box, Zero Card) */}
          <div className="lg:col-span-5 flex items-center justify-center py-4 lg:py-0">
            <div
              data-testid="hero-free-isotipo"
              className="relative w-full max-w-[390px] sm:max-w-[440px] aspect-square flex items-center justify-center select-none"
            >
              {/* Soft warm gold & ice-blue ambient aura behind free isotipo */}
              <div
                aria-hidden="true"
                className="absolute inset-6 rounded-full pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at 50% 48%, rgba(229, 169, 36, 0.16) 0%, rgba(30, 107, 158, 0.07) 48%, rgba(255, 255, 255, 0) 74%)',
                }}
              />

              {/* Subtle golden sheen accent behind the emblem */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-14 overflow-hidden rounded-full opacity-75"
              >
                <div className="w-1/3 h-full bg-gradient-to-r from-transparent via-[#E5A924]/25 to-transparent atlob-sheen" />
              </div>

              {/* Two ultra-thin concentric orbital rings counter-rotating */}
              <motion.div
                style={{ x: outerRingX, y: outerRingY }}
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
              >
                <div className="w-[92%] h-[92%] rounded-full border border-[#1E6B9E]/15 border-dashed atlob-orbit-slow relative">
                  <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#E5A924]" />
                </div>
              </motion.div>

              <motion.div
                style={{ x: outerRingX, y: outerRingY }}
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
              >
                <div className="w-[70%] h-[70%] rounded-full border border-[#1E6B9E]/15 atlob-orbit-reverse relative">
                  <span className="absolute bottom-3 right-6 w-1.5 h-1.5 rounded-full bg-[#1E6B9E]/60" />
                  <span className="absolute top-3 left-6 w-1.5 h-1.5 rounded-full bg-[#E5A924]/80" />
                </div>
              </motion.div>

              {/* Soft ambient floor shadow beneath floating isotipo (never outlines JPG bounds) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[16%] left-1/2 -translate-x-1/2 w-[42%] h-5 rounded-full bg-[#0B2B4C]/12 blur-lg"
              />

              {/* Free-floating ATLOB Isotipo: zero stacking isolation + mix-blend-multiply + circular mask removes JPG backdrop 100% */}
              <motion.div
                style={{ x: emblemX, y: emblemY }}
                className="relative w-[68%] h-[68%] flex items-center justify-center mix-blend-multiply"
              >
                {!isotipoFailed ? (
                  <img
                    src={BRAND_ASSETS.isotipoColor}
                    alt="Isotipo 3D oficial de ATLOB Consultores"
                    referrerPolicy="no-referrer"
                    onError={() => setIsotipoFailed(true)}
                    style={{
                      WebkitMaskImage:
                        'radial-gradient(circle at center, #000 54%, transparent 74%)',
                      maskImage:
                        'radial-gradient(circle at center, #000 54%, transparent 74%)',
                    }}
                    className="w-full h-full object-contain atlob-isotipo-3d mix-blend-multiply contrast-[1.06]"
                  />
                ) : (
                  <AtlobMarkSvg className="w-full h-full atlob-isotipo-3d" variant="color" />
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
