import { useEffect, useState } from 'react';
import { shouldUseVideoMedia } from '../utils/atlobLogic';

const ASSET_BASE =
  (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL) || '/';

export const BRAND_ASSETS = {
  isotipoColor: `${ASSET_BASE}assets/aistudio/Isotipo_b792a1ec.webp`,
  logoHorizontal: `${ASSET_BASE}assets/aistudio/Logo_Formato_1_4101a807.webp`,
  logoVertical: `${ASSET_BASE}assets/aistudio/Logo_formato_2_e92584ae.webp`,
  logoAppDark: `${ASSET_BASE}assets/aistudio/Logo_app_ee68f09d.webp`,
} as const;

interface AtlobMarkSvgProps {
  className?: string;
  variant?: 'color' | 'white';
  animated?: boolean;
}

/**
 * Precision vector interpretation of the ATLOB curved triangular interlocking ribbon isotipo.
 * - variant="white": Pure-white isotipo for dark footer (#08243E) and scrolled mid-blue navbar (#123A5E).
 * - variant="color": Color SVG alternative/fallback when video or raster assets are unavailable.
 */
export function AtlobMarkSvg({
  className = 'w-9 h-9',
  variant = 'color',
  animated = false,
}: AtlobMarkSvgProps) {
  if (variant === 'white') {
    return (
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        {/* Outer curved triangular ribbon in pure crisp white with subtle depth facets */}
        <path
          d="M57 18C64 18 71 23 76 31L99 72C105 83 98 97 85 98C77 99 69 95 62 90L45 77C39 73 32 72 28 77C24 81 24 89 31 94C21 91 16 79 21 68L43 29C47 22 52 18 57 18ZM57 39L41 68C48 68 55 71 61 76L73 84C77 87 82 86 84 82C86 78 85 74 83 70L65 39C62 35 59 35 57 39Z"
          fill="#FFFFFF"
          fillOpacity="0.92"
        />
        {/* Interlocking diagonal S-ribbon highlight */}
        <path
          d="M84 35C92 35 97 43 92 52C87 60 80 62 74 71L62 88C54 99 38 103 29 94C35 95 42 91 47 82L60 59C67 45 75 35 84 35Z"
          fill="#FFFFFF"
        />
        <path
          d="M57 39L41 68C48 68 55 71 61 76L73 84"
          stroke="#FFFFFF"
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="atlob-steel-grad" x1="18" y1="96" x2="72" y2="16" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#124772" />
          <stop offset="55%" stopColor="#1E6B9E" />
          <stop offset="100%" stopColor="#3B92C9" />
        </linearGradient>
        <linearGradient id="atlob-gold-grad" x1="28" y1="96" x2="94" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C88B14" />
          <stop offset="50%" stopColor="#E5A924" />
          <stop offset="100%" stopColor="#F5C451" />
        </linearGradient>
      </defs>

      <path
        d="M57 18C64 18 71 23 76 31L99 72C105 83 98 97 85 98C77 99 69 95 62 90L45 77C39 73 32 72 28 77C24 81 24 89 31 94C21 91 16 79 21 68L43 29C47 22 52 18 57 18ZM57 39L41 68C48 68 55 71 61 76L73 84C77 87 82 86 84 82C86 78 85 74 83 70L65 39C62 35 59 35 57 39Z"
        fill="url(#atlob-steel-grad)"
      />
      <path
        d="M84 35C92 35 97 43 92 52C87 60 80 62 74 71L62 88C54 99 38 103 29 94C35 95 42 91 47 82L60 59C67 45 75 35 84 35Z"
        fill="url(#atlob-gold-grad)"
      />
      {animated && (
        <circle
          cx="60"
          cy="60"
          r="54"
          stroke="#E5A924"
          strokeOpacity="0.28"
          strokeWidth="1"
          strokeDasharray="4 8"
          className="origin-center atlob-orbit-slow"
        />
      )}
    </svg>
  );
}

/**
 * Horizontal official ATLOB logo for light backgrounds (normal navbar).
 * Uses object-contain with clean height and no aggressive cropping.
 */
export function AtlobHorizontalLogo({
  className = 'h-14 sm:h-[64px] w-auto max-w-[230px]',
}: {
  className?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <span className="inline-flex items-center gap-2 font-bold text-[#0B2B4C] text-base tracking-tight whitespace-nowrap">
        <AtlobMarkSvg className="w-7 h-7 shrink-0" variant="color" />
        <span>ATLOB Consultores</span>
      </span>
    );
  }

  return (
    <img
      src={BRAND_ASSETS.logoHorizontal}
      alt="Logotipo institucional de ATLOB Consultores"
      loading="eager"
      fetchPriority="high"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className={`${className} block object-contain mix-blend-multiply contrast-[1.06] select-none`}
    />
  );
}

/**
 * Vertical official ATLOB logo for narrow spaces (open mobile menu, side cards).
 */
export function AtlobVerticalLogo({ className = 'h-24 w-auto' }: { className?: string }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <div className="flex flex-col items-center gap-2 text-[#0B2B4C]">
        <AtlobMarkSvg className="w-12 h-12" variant="color" />
        <span className="font-bold text-sm tracking-wide">ATLOB CONSULTORES</span>
      </div>
    );
  }

  return (
    <img
      src={BRAND_ASSETS.logoVertical}
      alt="ATLOB Consultores — Logotipo institucional vertical"
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className={`${className} object-contain mix-blend-multiply contrast-[1.06] brightness-[1.03] select-none`}
    />
  );
}

/**
 * Standalone color isotipo for Hero 3D capsule, loader/preloader, and 404 view.
 */
export function AtlobColorIsotipo({
  className = 'w-14 h-14',
  alt = 'Isotipo oficial de ATLOB Consultores',
  decorative = false,
  priority = false,
}: {
  className?: string;
  alt?: string;
  decorative?: boolean;
  priority?: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return <AtlobMarkSvg className={className} variant="color" />;
  }

  return (
    <img
      src={BRAND_ASSETS.isotipoColor}
      alt={decorative ? 'Isotipo decorativo ATLOB Consultores' : alt}
      aria-hidden={decorative ? 'true' : undefined}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      style={{
        WebkitMaskImage: 'radial-gradient(circle at center, #000 56%, transparent 74%)',
        maskImage: 'radial-gradient(circle at center, #000 56%, transparent 74%)',
      }}
      className={`${className} block object-contain mix-blend-multiply contrast-[1.06] select-none`}
    />
  );
}

interface BrandMediaSlotProps {
  videoMp4Src?: string;
  videoWebmSrc?: string;
  posterSrc?: string;
  priority?: 'hero' | 'lazy';
  tone?: 'dark' | 'light';
}

interface NavigatorConnection {
  saveData?: boolean;
  effectiveType?: string;
}

/**
 * Architectural brand showcase slot for Hero / Preloader.
 * Displays the official uploaded ATLOB dark-badge emblem framed inside animated precision SVG rings.
 * When compressed brand video clips (<2MB H.264/WebM) are provided, respects
 * prefers-reduced-motion, prefers-reduced-data, and navigator.connection automatically.
 */
export function BrandMediaSlot({
  videoMp4Src,
  videoWebmSrc,
  posterSrc = BRAND_ASSETS.logoAppDark,
  priority = 'hero',
  tone = 'light',
}: BrandMediaSlotProps) {
  const [allowVideo, setAllowVideo] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [appIconFailed, setAppIconFailed] = useState(false);

  useEffect(() => {
    const hasVideoAsset = Boolean(videoMp4Src || videoWebmSrc);
    if (!hasVideoAsset) {
      setAllowVideo(false);
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const prefersReducedData = window.matchMedia('(prefers-reduced-data: reduce)').matches;
    const navWithConnection = navigator as Navigator & { connection?: NavigatorConnection };
    const connection = navWithConnection.connection;

    const canPlayVideo = shouldUseVideoMedia({
      prefersReducedMotion,
      prefersReducedData,
      saveData: Boolean(connection?.saveData),
      effectiveConnectionType: connection?.effectiveType,
      hasVideoAsset,
    });

    setAllowVideo(canPlayVideo);
  }, [videoMp4Src, videoWebmSrc]);

  if (allowVideo && !videoFailed && (videoMp4Src || videoWebmSrc)) {
    return (
      <div className="relative flex items-center justify-center w-full aspect-square max-w-[340px] mx-auto">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload={priority === 'hero' ? 'metadata' : 'none'}
          poster={posterSrc}
          onError={() => setVideoFailed(true)}
          className="w-full h-full object-contain rounded-2xl"
          aria-label="Animación institucional del isotipo ATLOB Consultores"
        >
          {videoWebmSrc && <source src={videoWebmSrc} type="video/webm" />}
          {videoMp4Src && <source src={videoMp4Src} type="video/mp4" />}
        </video>
      </div>
    );
  }

  const isLight = tone === 'light';

  return (
    <div
      className="relative flex items-center justify-center w-full aspect-square max-w-[330px] mx-auto select-none"
      data-testid="atlob-brand-emblem"
    >
      {/* Precision architectural rings & axis marks (animated SVG) */}
      <svg
        viewBox="0 0 360 360"
        fill="none"
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        <circle
          cx="180"
          cy="180"
          r="164"
          stroke={isLight ? '#0B2B4C' : '#FFFFFF'}
          strokeOpacity={isLight ? '0.16' : '0.22'}
          strokeWidth="1"
          strokeDasharray="3 7"
          className="origin-center atlob-orbit-slow"
        />
        <circle
          cx="180"
          cy="180"
          r="134"
          stroke={isLight ? '#1E6B9E' : '#FFFFFF'}
          strokeOpacity={isLight ? '0.18' : '0.14'}
          strokeWidth="1"
        />
        <circle
          cx="180"
          cy="180"
          r="106"
          stroke="#E5A924"
          strokeOpacity={isLight ? '0.52' : '0.34'}
          strokeWidth="1"
        />
        <line x1="180" y1="8" x2="180" y2="26" stroke="#E5A924" strokeOpacity="0.85" strokeWidth="1.5" />
        <line x1="180" y1="334" x2="180" y2="352" stroke="#E5A924" strokeOpacity="0.85" strokeWidth="1.5" />
        <line x1="8" y1="180" x2="26" y2="180" stroke={isLight ? '#0B2B4C' : '#FFFFFF'} strokeOpacity="0.32" strokeWidth="1.5" />
        <line x1="334" y1="180" x2="352" y2="180" stroke={isLight ? '#0B2B4C' : '#FFFFFF'} strokeOpacity="0.32" strokeWidth="1.5" />
      </svg>

      {/* Core Uploaded Official App Icon Emblem cropped cleanly inside dark squircle */}
      <div className="relative z-10 atlob-float flex flex-col items-center">
        {!appIconFailed ? (
          <div
            className={`w-36 h-36 sm:w-40 sm:h-40 rounded-[28px] overflow-hidden bg-[#071E35] ${
              isLight
                ? 'border border-[#0B2B4C]/15 shadow-[0_22px_40px_rgba(11,43,76,0.22)]'
                : 'border border-white/15 shadow-[0_22px_38px_rgba(4,16,30,0.42)]'
            }`}
          >
            <img
              src={BRAND_ASSETS.logoAppDark}
              alt="Isotipo oficial de ATLOB Consultores"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setAppIconFailed(true)}
              className="w-full h-full object-cover scale-[1.24]"
            />
          </div>
        ) : (
          <AtlobMarkSvg className="w-36 h-36 sm:w-40 sm:h-40" variant="color" animated />
        )}

        <div className="mt-4 text-center">
          <p
            className={`text-xs font-mono font-semibold tracking-[0.22em] uppercase ${
              isLight ? 'text-[#0B2B4C]' : 'text-[#E5A924]'
            }`}
          >
            ATLOB CONSULTORES
          </p>
          <p
            className={`mt-1 text-xs tracking-wide ${
              isLight ? 'text-[#475569]' : 'text-slate-200'
            }`}
          >
            Orden · Trazabilidad · Control Técnico
          </p>
        </div>
      </div>
    </div>
  );
}
