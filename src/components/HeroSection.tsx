import { useRef, useState } from 'react';
import {
  ArrowUpRight,
  BellRing,
  Calculator,
  Check,
  MessageCircle,
  Scale,
  Users,
} from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { AtlobColorIsotipo } from './AtlobLogo';
import { EDITORIAL_PHOTOS } from './EditorialImage';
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
  const [photoFailed, setPhotoFailed] = useState(false);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 60, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 60, damping: 24 });

  // Subtle 3D parallax reaction on the superimposed ATLOB isotipo capsule
  const capsuleX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const capsuleY = useTransform(smoothY, [-1, 1], [-10, 10]);
  const sceneX = useTransform(smoothX, [-1, 1], [6, -6]);
  const sceneY = useTransform(smoothY, [-1, 1], [5, -5]);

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

          {/* Right Column (5 cols): Escena 2 — Escena Editorial + Isotipo 3D Superpuesto */}
          <div className="lg:col-span-5 pt-6 lg:pt-4">
            <div
              data-testid="hero-editorial-scene"
              className="relative w-full max-w-[490px] mx-auto lg:ml-auto"
            >
              {/* Superimposed Luminous Glassmorphism Capsule with 3D ATLOB Isotipo (Top-Left, slightly protruding) */}
              <motion.div
                style={{ x: capsuleX, y: capsuleY }}
                data-testid="hero-superimposed-isotipo-capsule"
                className="relative sm:absolute sm:-top-6 sm:-left-6 z-20 mb-4 sm:mb-0 inline-flex items-center gap-3.5 bg-white/88 backdrop-blur-md rounded-3xl shadow-xl px-4 py-3 sm:px-5 sm:py-3.5 atlob-float"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 flex items-center justify-center">
                  <AtlobColorIsotipo
                    priority
                    className="w-12 h-12 sm:w-14 sm:h-14"
                    alt="Isotipo 3D oficial de ATLOB Consultores"
                  />
                </div>
                <div className="pr-1">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#1E6B9E]">
                    FIRMA CORPORATIVA
                  </p>
                  <p className="mt-0.5 text-xs sm:text-[13px] font-bold text-[#08243E] leading-snug">
                    ATLOB · Trazabilidad 100% · Sin Clave SOL principal
                  </p>
                </div>
              </motion.div>

              {/* Protagonist Architectural Visual Stage */}
              <motion.div
                style={{ x: sceneX, y: sceneY }}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="relative h-[400px] sm:h-[440px] w-full rounded-[32px] overflow-hidden shadow-[0_28px_70px_rgba(11,43,76,0.18)] bg-gradient-to-br from-[#08243E] to-[#1E6B9E]"
              >
                {/* Continuous gentle Ken Burns zoom loop on architectural navy & warm gold photography */}
                {!photoFailed ? (
                  <motion.img
                    src={EDITORIAL_PHOTOS.heroNavyGoldArchitecture}
                    alt="Arquitectura corporativa moderna en tonos azul marino y luz cálida dorada"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setPhotoFailed(true)}
                    animate={{ scale: [1, 1.08, 1] }}
                    transition={{
                      duration: 22,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="w-full h-full bg-gradient-to-br from-[#08243E] to-[#1E6B9E]"
                  />
                )}

                {/* Subtle dark base gradient overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08243E]/85 via-[#0B2B4C]/20 to-transparent"
                />

                {/* Bottom Glassmorphism Strip inside the image */}
                <div className="absolute bottom-5 inset-x-5">
                  <div
                    data-testid="hero-bottom-glass-band"
                    className="bg-white/15 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between gap-3.5"
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#E5A924]">
                        ESTÁNDAR INSTITUCIONAL
                      </p>
                      <p className="mt-1 text-xs sm:text-sm font-medium text-white leading-snug">
                        Huancayo presencial · Cobertura remota en todo el Perú
                      </p>
                    </div>

                    <span
                      aria-hidden="true"
                      className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#E5A924] text-[#08243E] shadow-[0_8px_20px_rgba(229,169,36,0.38)] shrink-0"
                    >
                      <Check className="w-4 h-4" strokeWidth={2.75} />
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
