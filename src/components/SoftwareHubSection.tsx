import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpenCheck,
  Building2,
  Calculator,
  CalendarCheck,
  CheckCircle2,
  FileSpreadsheet,
  FileWarning,
  FolderArchive,
  Layers,
  LayoutDashboard,
  Lock,
  MapPin,
  Maximize2,
  Mouse,
  Pause,
  Play,
  RefreshCw,
  Scale,
  ShieldCheck,
  Sparkles,
  Timer,
  Users,
  X,
} from 'lucide-react';
import {
  CUSTOM_FORMATS,
  CUSTOM_ROTATOR,
  CUSTOM_SCENARIOS,
  SOFTWARE_CATALOG,
  type CustomFormatOption,
  type CustomScenarioItem,
  type SoftwareChapterIconName,
  type SoftwareStation,
  type SoftwareStationId,
} from '../data/atlobData';
import {
  buildCustomScenarioWhatsAppUrl,
  buildStationWhatsAppUrl,
  findSoftwareStationIndex,
  resolveSwipeStationTransition,
  resolveWheelStationTransition,
} from '../utils/softwareLogic';
import { SoftwarePricingSection } from './SoftwarePricingSection';
import { OfficialWhatsAppIcon } from './SocialIcons';

interface SoftwareHubSectionProps {
  initialStationId?: SoftwareStationId;
  onRequestProjectQuote: () => void;
}

const CHAPTER_ICONS: Record<SoftwareChapterIconName, typeof LayoutDashboard> = {
  'layout-dashboard': LayoutDashboard,
  'file-warning': FileWarning,
  'folder-archive': FolderArchive,
  'refresh-cw': RefreshCw,
  'shield-check': ShieldCheck,
  calculator: Calculator,
  timer: Timer,
  'calendar-check': CalendarCheck,
  'bar-chart-3': BarChart3,
  users: Users,
  'file-spreadsheet': FileSpreadsheet,
  'check-circle-2': CheckCircle2,
  'building-2': Building2,
  'book-open-check': BookOpenCheck,
  scale: Scale,
};

const PLAYBACK_SPEEDS = [1, 1.25, 1.5] as const;

function formatVideoTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

function resolvePublicAssetUrl(relativePath?: string): string {
  if (!relativePath) return '';
  const rawBase =
    (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.BASE_URL) || '/';
  const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
  return `${base}${relativePath.replace(/^\/+/, '')}`;
}

export function SoftwareHubSection({
  initialStationId,
}: SoftwareHubSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number>(() =>
    findSoftwareStationIndex(initialStationId)
  );
  const [activeChapterIndex, setActiveChapterIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [videoProgressPct, setVideoProgressPct] = useState<number>(0);
  const [videoTimecode, setVideoTimecode] = useState<string>('0:00');
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);

  // Station 06 (Sistemas a Medida — Dark Institutional Card) state
  const [rotatorIdx, setRotatorIdx] = useState<number>(0);
  const [rotatorSwitching, setRotatorSwitching] = useState<boolean>(false);
  const [selectedScenarioId, setSelectedScenarioId] = useState<CustomScenarioItem['id']>(
    CUSTOM_SCENARIOS[0].id
  );
  const [selectedFormat, setSelectedFormat] = useState<CustomFormatOption>(CUSTOM_FORMATS[0]);

  const showcaseCardRef = useRef<HTMLElement | null>(null);
  const mainVideoRef = useRef<HTMLVideoElement | null>(null);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);
  const activeIndexRef = useRef<number>(activeIndex);
  const lastWheelTsRef = useRef<number>(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  // Sync when parent updates initialStationId (e.g., legacy /panel redirect)
  useEffect(() => {
    if (initialStationId) {
      const targetIdx = findSoftwareStationIndex(initialStationId);
      setActiveIndex(targetIdx);
      setActiveChapterIndex(0);
    }
  }, [initialStationId]);

  const activeStation: SoftwareStation = SOFTWARE_CATALOG[activeIndex] ?? SOFTWARE_CATALOG[0];
  const isCustomStation = activeStation.type === 'custom';
  const stepperProgressPct = (activeIndex / (SOFTWARE_CATALOG.length - 1)) * 100;

  const goToStation = useCallback((nextIdx: number) => {
    const clamped = Math.min(SOFTWARE_CATALOG.length - 1, Math.max(0, nextIdx));
    if (clamped === activeIndexRef.current) return;
    setActiveIndex(clamped);
    setActiveChapterIndex(0);
    setVideoProgressPct(0);
    setVideoTimecode('0:00');
    setIsPaused(false);
  }, []);

  // Load & play video whenever activeStation changes (for stations 01-05)
  useEffect(() => {
    const videoEl = mainVideoRef.current;
    if (!videoEl) return;

    if (isCustomStation) {
      videoEl.pause();
      return;
    }

    videoEl.playbackRate = playbackRate;
    videoEl.currentTime = 0;
    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Autoplay fallback in headless/restricted environments
      });
    }
    setIsPaused(false);
  }, [activeStation.id, isCustomStation, playbackRate]);

  // Dynamic rotating headline on Station 06 (every 4.5s)
  useEffect(() => {
    if (!isCustomStation) return;
    const interval = window.setInterval(() => {
      setRotatorSwitching(true);
      window.setTimeout(() => {
        setRotatorIdx((prev) => (prev + 1) % CUSTOM_ROTATOR.length);
        setRotatorSwitching(false);
      }, 300);
    }, 4500);
    return () => window.clearInterval(interval);
  }, [isCustomStation]);

  // Non-passive wheel listener over the central showcase card (releases scroll cleanly at 01 & 06)
  useEffect(() => {
    const cardEl = showcaseCardRef.current;
    if (!cardEl) return;

    const handleWheel = (event: WheelEvent) => {
      const now = Date.now();
      const elapsed = now - lastWheelTsRef.current;
      const result = resolveWheelStationTransition(
        activeIndexRef.current,
        SOFTWARE_CATALOG.length,
        event.deltaY,
        elapsed,
        550,
        24
      );

      if (result.shouldPreventScroll) {
        event.preventDefault();
      }

      if (result.changed) {
        lastWheelTsRef.current = now;
        setActiveIndex(result.nextIndex);
        setActiveChapterIndex(0);
        setVideoProgressPct(0);
        setVideoTimecode('0:00');
        setIsPaused(false);
      }
    };

    cardEl.addEventListener('wheel', handleWheel, { passive: false });
    return () => cardEl.removeEventListener('wheel', handleWheel);
  }, []);

  // Keyboard navigation (ArrowLeft / ArrowRight / Escape for modal)
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (lightboxOpen) {
        if (event.key === 'Escape') {
          setLightboxOpen(false);
        }
        return;
      }

      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (event.key === 'ArrowRight') {
        if (activeIndexRef.current < SOFTWARE_CATALOG.length - 1) {
          event.preventDefault();
          goToStation(activeIndexRef.current + 1);
        }
      } else if (event.key === 'ArrowLeft') {
        if (activeIndexRef.current > 0) {
          event.preventDefault();
          goToStation(activeIndexRef.current - 1);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToStation, lightboxOpen]);

  const handleTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    const start = touchStartRef.current;
    const touch = event.changedTouches[0];
    touchStartRef.current = null;
    if (!start || !touch) return;

    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;
    const result = resolveSwipeStationTransition(
      activeIndexRef.current,
      SOFTWARE_CATALOG.length,
      deltaX,
      deltaY
    );
    if (result.changed) {
      goToStation(result.nextIndex);
    }
  };

  const handleVideoTimeUpdate = () => {
    const videoEl = mainVideoRef.current;
    if (!videoEl || isCustomStation) return;

    const current = videoEl.currentTime || 0;
    const duration =
      Number.isFinite(videoEl.duration) && videoEl.duration > 1 ? videoEl.duration : 0;

    setVideoProgressPct(duration ? Math.min(100, (current / duration) * 100) : 0);
    setVideoTimecode(
      duration ? `${formatVideoTime(current)} / ${formatVideoTime(duration)}` : formatVideoTime(current)
    );

    const chapters = activeStation.chapters ?? [];
    let detectedIdx = 0;
    for (let i = 0; i < chapters.length; i++) {
      if (current >= chapters[i].time - 0.3) {
        detectedIdx = i;
      }
    }
    if (detectedIdx !== activeChapterIndex) {
      setActiveChapterIndex(detectedIdx);
    }
  };

  const handleSelectChapter = (chapterIndex: number, timeSec: number) => {
    setActiveChapterIndex(chapterIndex);
    const videoEl = mainVideoRef.current;
    if (!videoEl) return;
    try {
      if (videoEl.readyState >= 1) {
        videoEl.currentTime = timeSec;
      }
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
      setIsPaused(false);
    } catch {
      // Safe fallback if media metadata has not loaded yet
    }
  };

  const handleTogglePlayPause = () => {
    const videoEl = mainVideoRef.current;
    if (!videoEl) return;
    if (videoEl.paused) {
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
      setIsPaused(false);
    } else {
      videoEl.pause();
      setIsPaused(true);
    }
  };

  const handleCycleSpeed = () => {
    const currentPos = PLAYBACK_SPEEDS.indexOf(
      playbackRate as (typeof PLAYBACK_SPEEDS)[number]
    );
    const nextSpeed = PLAYBACK_SPEEDS[(currentPos + 1) % PLAYBACK_SPEEDS.length];
    setPlaybackRate(nextSpeed);
    if (mainVideoRef.current) {
      mainVideoRef.current.playbackRate = nextSpeed;
    }
    if (modalVideoRef.current) {
      modalVideoRef.current.playbackRate = nextSpeed;
    }
  };

  const handleOpenLightbox = () => {
    if (isCustomStation) return;
    setLightboxOpen(true);
  };

  const activeChapters = activeStation.chapters ?? [];
  const activeChapter = activeChapters[activeChapterIndex] ?? activeChapters[0];
  const videoSrc = resolvePublicAssetUrl(activeStation.videoFile);
  const posterSrc = resolvePublicAssetUrl(activeStation.posterFile);

  const activeScenario =
    CUSTOM_SCENARIOS.find((sc) => sc.id === selectedScenarioId) ?? CUSTOM_SCENARIOS[0];
  const activeRotator = CUSTOM_ROTATOR[rotatorIdx] ?? CUSTOM_ROTATOR[0];

  const activeWhatsAppUrl = useMemo(() => {
    if (isCustomStation) {
      return buildCustomScenarioWhatsAppUrl(activeScenario.label, selectedFormat);
    }
    return buildStationWhatsAppUrl(activeStation);
  }, [activeScenario.label, activeStation, isCustomStation, selectedFormat]);

  return (
    <div className="relative bg-gradient-to-b from-[#F5F9FD] via-white to-[#F2F7FB]/85 text-[#0B2B4C]">
      {/* UPPER 6-STATION BENTO SHOWCASE (PROPUESTA 3: VITRINA BENTO + CIERRE DARK INSTITUCIONAL) */}
      <section
        aria-labelledby="software-hub-heading"
        data-testid="software-hub-section"
        className="relative overflow-hidden pt-8 sm:pt-10 lg:pt-12 pb-12 sm:pb-16"
      >
        {/* Ambient radial background glows matching Propuesta 3 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden select-none"
          style={{
            background:
              'radial-gradient(circle at 8% 12%, rgba(202, 228, 248, 0.55) 0%, transparent 42%), radial-gradient(circle at 92% 72%, rgba(254, 240, 205, 0.65) 0%, transparent 44%)',
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Encabezado Editorial */}
          <header className="text-center max-w-3xl mx-auto mb-8 sm:mb-9">
            <div className="inline-flex items-center gap-3 text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#1E6B9E] mb-3.5">
              <span className="w-7 h-[1.5px] bg-[#E5A924] rounded-full" aria-hidden="true" />
              <span>ATLOB Software · Ecosistema Propio</span>
              <span className="w-7 h-[1.5px] bg-[#E5A924] rounded-full" aria-hidden="true" />
            </div>

            <h1
              id="software-hub-heading"
              className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B2B4C] leading-[1.12] mb-3.5"
            >
              Seis soluciones conectadas en un{' '}
              <span className="font-editorial text-[#1E6B9E]">flujo vivo</span>.
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Desde el monitoreo diario de Buzón SOL y sincronización SIRE hasta gestión del
              estudio, planillas, ERP contable y desarrollo de sistemas a medida.
            </p>
          </header>

          {/* Stepper Superior 01 - 06 */}
          <nav
            aria-label="Estaciones del ecosistema ATLOB"
            className="relative max-w-4xl mx-auto mb-7 sm:mb-8 px-1"
          >
            {/* Línea base conectora (desktop) */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute top-5 left-12 right-12 h-[1.5px] bg-slate-200/90"
            >
              <div
                className="h-full bg-gradient-to-r from-[#0B2B4C] to-[#E5A924] transition-all duration-500 ease-out"
                style={{ width: `${stepperProgressPct}%` }}
              />
            </div>

            <ol
              role="tablist"
              aria-label="Estaciones de ATLOB Software"
              className="relative z-10 grid grid-cols-3 sm:grid-cols-6 gap-y-4 gap-x-2"
            >
              {SOFTWARE_CATALOG.map((station, idx) => {
                const isActive = idx === activeIndex;
                const isPast = idx < activeIndex;
                const isCustom = station.type === 'custom';

                let circleClass =
                  'bg-white text-slate-400 border border-slate-200 hover:border-[#1E6B9E] hover:text-[#0B2B4C]';
                if (isActive) {
                  circleClass = isCustom
                    ? 'bg-[#E5A924] text-[#0B2B4C] border-2 border-[#0B2B4C] shadow-lg shadow-[#E5A924]/30 scale-105'
                    : 'bg-[#0B2B4C] text-white ring-4 ring-[#0B2B4C]/12 shadow-md scale-105';
                } else if (isPast) {
                  circleClass = 'bg-[#F2F7FB] text-[#0B2B4C] border border-[#1E6B9E]/40';
                }

                return (
                  <li key={station.id} className="flex flex-col items-center">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls="software-glass-stage"
                      data-testid={`software-station-btn-${station.id}`}
                      onClick={() => goToStation(idx)}
                      className="group flex flex-col items-center focus:outline-none cursor-pointer"
                    >
                      <span
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs font-bold tabular-nums transition-all duration-300 ${circleClass}`}
                      >
                        {station.step}
                      </span>
                      <span
                        className={`mt-2 text-[11px] sm:text-xs font-semibold transition-colors ${
                          isActive
                            ? 'text-[#0B2B4C]'
                            : 'text-slate-400 group-hover:text-slate-600'
                        }`}
                      >
                        {station.stageLabel}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </nav>

          {/* Tarjeta Principal Interactiva (Vitrina Bento + Cierre Dark Institucional) */}
          <section
            ref={showcaseCardRef}
            id="software-glass-stage"
            role="tabpanel"
            data-testid="software-glass-card"
            data-active-station={activeStation.id}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className={`rounded-[28px] p-5 sm:p-8 lg:p-9 relative overflow-hidden transition-all duration-500 border ${
              isCustomStation
                ? 'border-[#E5A924]/35 text-slate-50 shadow-[0_30px_70px_-18px_rgba(7,29,53,0.45)]'
                : 'bg-white/94 backdrop-blur-xl border-slate-200/85 text-[#0B2B4C] shadow-[0_24px_64px_-20px_rgba(11,43,76,0.11)]'
            }`}
            style={
              isCustomStation
                ? {
                    background:
                      'radial-gradient(circle at 88% 15%, rgba(30, 107, 158, 0.35) 0%, transparent 48%), radial-gradient(circle at 12% 88%, rgba(229, 169, 36, 0.16) 0%, transparent 44%), linear-gradient(145deg, #071D35 0%, #0B2B4C 55%, #0F355B 100%)',
                  }
                : undefined
            }
          >
            {/* Barra superior de estación */}
            <div
              className={`flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b text-[11px] sm:text-xs ${
                isCustomStation ? 'border-white/10' : 'border-slate-200/75'
              }`}
            >
              <div className="flex items-center gap-2 font-mono font-semibold tracking-[0.14em] uppercase tabular-nums">
                <span
                  data-testid="software-station-counter"
                  className={isCustomStation ? 'text-[#F7C95C]' : 'text-[#1E6B9E]'}
                >
                  ESTACIÓN {activeStation.step} / 06 · {activeStation.verb}
                </span>
              </div>

              <div
                className={`font-medium hidden md:flex items-center gap-1.5 ${
                  isCustomStation ? 'text-slate-300/70' : 'text-slate-400'
                }`}
              >
                <Mouse className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Haz scroll sobre el cuadro o usa ← → para cambiar de aplicativo</span>
              </div>
            </div>

            {/* ESTACIONES 01 A 05: VITRINA BENTO (70% VIDEO REAL + 30% CAPÍTULOS CLICABLES) */}
            {!isCustomStation && (
              <div data-testid={`bento-station-${activeStation.id}`}>
                {/* Identidad de la herramienta */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wider uppercase bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                        {activeStation.status}
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        {activeStation.meta}
                      </span>
                    </div>

                    <h2
                      data-testid="software-active-title"
                      className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B2B4C]"
                    >
                      {activeStation.name}
                    </h2>
                    <p className="text-sm text-slate-600 mt-1.5 max-w-2xl leading-relaxed">
                      {activeStation.summary}
                    </p>
                  </div>

                  {/* Indicador compacto de acceso */}
                  <div className="hidden lg:flex items-center gap-2 text-xs text-slate-500 bg-slate-50 border border-slate-200/80 px-3 py-1.5 rounded-full shrink-0">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#1E6B9E]" aria-hidden="true" />
                    <span className="font-mono text-[11px] text-slate-600">
                      {activeStation.accessDisplayLabel}
                    </span>
                  </div>
                </div>

                {/* Vitrina Bento: 70% Video Protagonista (8 cols) + 30% Tarjetas de Módulos (4 cols) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch mb-7">
                  {/* Marco de Ventana con Video Real (8 cols) */}
                  <div className="lg:col-span-8 flex flex-col rounded-2xl border border-slate-200/90 bg-slate-50/70 shadow-xs overflow-hidden">
                    {/* Chrome superior de ventana */}
                    <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-white border-b border-slate-200/80">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                          <span className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                          <span className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                          <span className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                        </div>
                        <span className="h-3.5 w-[1px] bg-slate-200" aria-hidden="true" />
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#0B2B4C] truncate">
                          <span
                            className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0"
                            aria-hidden="true"
                          />
                          <span data-testid="video-chapter-pill" className="truncate">
                            Demo real · {activeChapter?.title ?? activeStation.name}
                          </span>
                        </span>
                      </div>

                      {/* Controles limpios: Pausa, Velocidad (1x/1.25x/1.5x) y Ampliar */}
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={handleTogglePlayPause}
                          data-testid="video-play-pause-btn"
                          title="Pausar o reanudar"
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold text-slate-600 hover:text-[#0B2B4C] hover:bg-slate-100 transition cursor-pointer"
                        >
                          {isPaused ? (
                            <Play className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : (
                            <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                          <span className="hidden sm:inline">
                            {isPaused ? 'Reproducir' : 'Pausa'}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={handleCycleSpeed}
                          data-testid="video-speed-btn"
                          title="Cambiar velocidad"
                          className="px-2 py-1 rounded-lg font-mono text-[11px] font-bold text-[#1E6B9E] bg-[#F2F7FB] hover:bg-[#E2EFF9] transition cursor-pointer tabular-nums"
                        >
                          {playbackRate}x
                        </button>

                        <button
                          type="button"
                          onClick={handleOpenLightbox}
                          data-testid="video-fullscreen-btn"
                          title="Ampliar demo"
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold text-white bg-[#0B2B4C] hover:bg-[#133D66] transition cursor-pointer"
                        >
                          <Maximize2 className="w-3 h-3" aria-hidden="true" />
                          <span className="hidden sm:inline">Ampliar</span>
                        </button>
                      </div>
                    </div>

                    {/* Contenedor de Video */}
                    <div className="relative bg-slate-900/5 aspect-[16/10] w-full flex items-center justify-center overflow-hidden">
                      <video
                        ref={mainVideoRef}
                        key={activeStation.id}
                        src={videoSrc}
                        poster={posterSrc}
                        onTimeUpdate={handleVideoTimeUpdate}
                        data-testid="software-main-video"
                        className="w-full h-full object-contain bg-white"
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                      />

                      {/* Barra de progreso inferior del video */}
                      <div
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 right-0 h-1 bg-slate-200/80"
                      >
                        <div
                          className="h-full bg-gradient-to-r from-[#1E6B9E] to-[#E5A924] transition-all duration-150"
                          style={{ width: `${videoProgressPct}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Columna Bento de 3 Módulos Clave (4 cols) */}
                  <div className="lg:col-span-4 flex flex-col justify-between gap-3">
                    <div className="flex items-center justify-between px-1">
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                        Explora en el video
                      </span>
                      <span
                        data-testid="video-timecode"
                        className="text-[11px] font-mono text-slate-400 tabular-nums"
                      >
                        {videoTimecode}
                      </span>
                    </div>

                    <div className="flex flex-col gap-3 flex-1 justify-center">
                      {activeChapters.map((ch, idx) => {
                        const isChActive = idx === activeChapterIndex;
                        const ChapterIcon = CHAPTER_ICONS[ch.icon] ?? LayoutDashboard;
                        return (
                          <button
                            key={`${activeStation.id}-ch-${ch.tag}`}
                            type="button"
                            data-testid={`bento-chapter-${activeStation.id}-${idx}`}
                            onClick={() => handleSelectChapter(idx, ch.time)}
                            className={`text-left rounded-2xl border p-3.5 relative overflow-hidden transition-all duration-200 cursor-pointer ${
                              isChActive
                                ? 'border-[#0B2B4C] bg-gradient-to-br from-[#F4F9FD] to-white shadow-[0_10px_24px_-12px_rgba(11,43,76,0.22)]'
                                : 'border-slate-200/85 bg-white hover:-translate-y-0.5 hover:border-[#1E6B9E]/45 hover:bg-[#F8FBFE]'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2 mb-1">
                              <div className="flex items-center gap-2">
                                <span
                                  className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                                    isChActive
                                      ? 'bg-[#0B2B4C] text-[#E5A924]'
                                      : 'bg-[#F2F7FB] text-[#1E6B9E]'
                                  }`}
                                >
                                  <ChapterIcon className="w-3.5 h-3.5" aria-hidden="true" />
                                </span>
                                <span className="text-xs sm:text-[13px] font-bold text-[#0B2B4C] leading-tight">
                                  {ch.title}
                                </span>
                              </div>
                              <span
                                className={`text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded tabular-nums ${
                                  isChActive
                                    ? 'bg-[#E5A924]/20 text-[#0B2B4C]'
                                    : 'bg-slate-100 text-slate-500'
                                }`}
                              >
                                {ch.tag}
                              </span>
                            </div>

                            <p className="text-[11.5px] text-slate-600 leading-relaxed pl-9">
                              {ch.desc}
                            </p>

                            {isChActive && (
                              <span
                                aria-hidden="true"
                                className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#0B2B4C] to-[#E5A924]"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* CTAs de la herramienta */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
                  <a
                    href={activeStation.accessUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="software-primary-cta"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-[#0B2B4C] hover:bg-[#143D69] text-white text-sm font-semibold shadow-md shadow-[#0B2B4C]/15 transition"
                  >
                    <span>{activeStation.ctaLabel}</span>
                    <span
                      className="w-6 h-6 rounded-full bg-[#E5A924] text-[#0B2B4C] inline-flex items-center justify-center"
                      aria-hidden="true"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                    </span>
                  </a>

                  <a
                    href={activeWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="software-whatsapp-cta"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#22C55E] hover:bg-[#16A34A] text-white text-sm font-semibold shadow-md shadow-emerald-500/15 transition"
                  >
                    <OfficialWhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                    <span>Consultar por WhatsApp</span>
                  </a>
                </div>
              </div>
            )}

            {/* ESTACIÓN 06: SISTEMAS A MEDIDA (CONTRASTE INSTITUCIONAL DARK #0B2B4C) */}
            {isCustomStation && (
              <div data-testid="custom-dark-station">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-7">
                  {/* Izquierda (7 cols): Propuesta Dinámica + Escenarios Interactivos + Diagrama de Flujo */}
                  <div className="lg:col-span-7 flex flex-col justify-between">
                    <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E5A924]/15 border border-[#E5A924]/40 text-[#F7C95C] text-[11px] font-bold tracking-wider uppercase mb-3.5">
                        <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Ingeniería Contable &amp; Software a Medida</span>
                      </div>

                      {/* Titular rotativo dinámico */}
                      <div className="min-h-[82px] sm:min-h-[88px] mb-3">
                        <p
                          data-testid="custom-rotator-question"
                          className={`text-sm sm:text-base font-medium text-sky-200/90 mb-1 transition-all duration-300 ${
                            rotatorSwitching
                              ? 'opacity-0 translate-y-1.5'
                              : 'opacity-100 translate-y-0'
                          }`}
                        >
                          {activeRotator.q}
                        </p>
                        <h2
                          data-testid="software-active-title"
                          className={`text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight transition-all duration-300 ${
                            rotatorSwitching
                              ? 'opacity-0 translate-y-1.5'
                              : 'opacity-100 translate-y-0'
                          }`}
                        >
                          {activeRotator.a}
                        </h2>
                      </div>

                      <p className="text-sm text-slate-300 leading-relaxed mb-5 max-w-xl">
                        {activeStation.summary}
                      </p>

                      {/* Selector de 3 Escenarios Reales */}
                      <div className="mb-4">
                        <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400 mb-2.5">
                          Selecciona un caso para ver la arquitectura
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {CUSTOM_SCENARIOS.map((sc) => {
                            const active = sc.id === activeScenario.id;
                            return (
                              <button
                                key={sc.id}
                                type="button"
                                aria-pressed={active}
                                data-testid={`custom-scenario-${sc.id}`}
                                onClick={() => setSelectedScenarioId(sc.id)}
                                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                                  active
                                    ? 'bg-[#E5A924] text-[#0B2B4C] shadow-xs'
                                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
                                }`}
                              >
                                {sc.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Diagrama de Flujo Dinámico en Texto (3 pasos) */}
                      <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-4 sm:p-5">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-stretch">
                          <div className="rounded-xl bg-white/[0.05] border border-white/10 p-3">
                            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                              01 · Entrada actual
                            </div>
                            <div
                              data-testid="custom-flow-input"
                              className="text-xs sm:text-[13px] font-semibold text-white leading-snug"
                            >
                              {activeScenario.input}
                            </div>
                          </div>

                          <div className="rounded-xl bg-[#1E6B9E]/25 border border-[#38BDF8]/30 p-3">
                            <div className="text-[10px] font-bold uppercase tracking-wider text-sky-300 mb-1">
                              02 · Motor ATLOB
                            </div>
                            <div
                              data-testid="custom-flow-engine"
                              className="text-xs sm:text-[13px] font-semibold text-white leading-snug"
                            >
                              {activeScenario.engine}
                            </div>
                          </div>

                          <div className="rounded-xl bg-[#E5A924]/15 border border-[#E5A924]/40 p-3">
                            <div className="text-[10px] font-bold uppercase tracking-wider text-[#F7C95C] mb-1">
                              03 · Resultado
                            </div>
                            <div
                              data-testid="custom-flow-output"
                              className="text-xs sm:text-[13px] font-semibold text-white leading-snug"
                            >
                              {activeScenario.output}
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 mt-3.5 pt-3 border-t border-white/10 text-xs text-slate-300">
                          <span className="inline-flex items-center gap-1.5">
                            <Layers className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
                            <span>{activeScenario.deliverable}</span>
                          </span>
                          <span className="font-semibold text-[#F7C95C]">
                            {activeScenario.timeline}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Derecha (5 cols): Metodología 4 Fases + Configurador Rápido WhatsApp */}
                  <div className="lg:col-span-5 flex flex-col justify-between gap-4 rounded-2xl bg-white/[0.06] border border-white/10 p-5">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#F7C95C] mb-3">
                        Cómo lo construimos contigo
                      </div>
                      <ol className="space-y-2.5">
                        <li className="flex items-start gap-3">
                          <span className="w-6 h-6 rounded-full bg-white/10 text-[#F7C95C] text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                            1
                          </span>
                          <div>
                            <div className="text-xs font-bold text-white">Diagnóstico operativo</div>
                            <div className="text-[11px] text-slate-300">
                              Mapeamos tus archivos, cuellos de botella y reglas SUNAT.
                            </div>
                          </div>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="w-6 h-6 rounded-full bg-white/10 text-[#F7C95C] text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                            2
                          </span>
                          <div>
                            <div className="text-xs font-bold text-white">
                              Prototipo funcional rápido
                            </div>
                            <div className="text-[11px] text-slate-300">
                              Validas pantallas reales antes de pasar a producción.
                            </div>
                          </div>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="w-6 h-6 rounded-full bg-white/10 text-[#F7C95C] text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                            3
                          </span>
                          <div>
                            <div className="text-xs font-bold text-white">
                              Integración y despliegue
                            </div>
                            <div className="text-[11px] text-slate-300">
                              Conexión con Excel, ERP, SUNAT o nube con trazabilidad.
                            </div>
                          </div>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="w-6 h-6 rounded-full bg-white/10 text-[#F7C95C] text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                            4
                          </span>
                          <div>
                            <div className="text-xs font-bold text-white">
                              Acompañamiento directo
                            </div>
                            <div className="text-[11px] text-slate-300">
                              Capacitación a tu equipo y soporte en Huancayo o remoto.
                            </div>
                          </div>
                        </li>
                      </ol>
                    </div>

                    {/* Selector de plataforma deseada */}
                    <div className="pt-3 border-t border-white/10">
                      <div className="text-[11px] font-semibold text-slate-300 mb-2">
                        ¿Qué formato prefieres? (personaliza tu consulta)
                      </div>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {CUSTOM_FORMATS.map((fmt) => {
                          const active = fmt === selectedFormat;
                          return (
                            <button
                              key={fmt}
                              type="button"
                              aria-pressed={active}
                              data-testid={`custom-format-${fmt}`}
                              onClick={() => setSelectedFormat(fmt)}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition cursor-pointer ${
                                active
                                  ? 'bg-white text-[#0B2B4C] border-white'
                                  : 'bg-white/5 text-slate-300 border-white/15 hover:border-white/40'
                              }`}
                            >
                              {fmt}
                            </button>
                          );
                        })}
                      </div>

                      <a
                        href={activeWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid="software-custom-whatsapp-cta"
                        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#E5A924] hover:bg-[#F0B836] text-[#0B2B4C] text-sm font-bold shadow-lg shadow-black/20 transition"
                      >
                        <OfficialWhatsAppIcon className="w-4 h-4 text-[#0B2B4C] shrink-0" />
                        <span>Solicitar diagnóstico a medida</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Barra de Navegación Inferior: Anterior / Dots / Siguiente */}
            <footer
              className={`flex items-center justify-between pt-5 mt-2 border-t ${
                isCustomStation ? 'border-white/10' : 'border-slate-200/75'
              }`}
            >
              <button
                type="button"
                onClick={() => goToStation(activeIndex - 1)}
                disabled={activeIndex === 0}
                data-testid="software-prev-btn"
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full border text-xs sm:text-sm font-semibold transition cursor-pointer disabled:opacity-40 disabled:pointer-events-none ${
                  isCustomStation
                    ? 'border-white/20 text-white/80 hover:bg-white/10 hover:text-white'
                    : 'border-slate-200 text-slate-600 hover:border-[#0B2B4C] hover:text-[#0B2B4C]'
                }`}
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Anterior</span>
              </button>

              <div className="flex items-center gap-2">
                {SOFTWARE_CATALOG.map((st, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => goToStation(idx)}
                      aria-label={`Ir a estación ${st.step}`}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        active
                          ? 'w-7 bg-[#E5A924]'
                          : isCustomStation
                            ? 'w-2 bg-white/25 hover:bg-white/50'
                            : 'w-2 bg-slate-200 hover:bg-slate-400'
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => goToStation(activeIndex + 1)}
                disabled={activeIndex === SOFTWARE_CATALOG.length - 1}
                data-testid="software-next-btn"
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full border text-xs sm:text-sm font-semibold transition cursor-pointer disabled:opacity-40 disabled:pointer-events-none ${
                  isCustomStation
                    ? 'border-[#E5A924]/50 text-[#F7C95C] hover:bg-[#E5A924] hover:text-[#0B2B4C]'
                    : 'border-slate-200 text-[#0B2B4C] hover:bg-[#0B2B4C] hover:text-white hover:border-[#0B2B4C]'
                }`}
              >
                <span>Siguiente</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </footer>
          </section>

          {/* Barra de Confianza Inferior */}
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 mt-6 text-xs text-slate-500">
            <div className="inline-flex items-center gap-2">
              <Lock className="w-3.5 h-3.5 text-[#1E6B9E]" aria-hidden="true" />
              <span>Usuarios secundarios autorizados · Cero Clave SOL principal</span>
            </div>
            <div className="inline-flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#E5A924]" aria-hidden="true" />
              <span>Soporte directo en Huancayo y remoto en todo el Perú</span>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE SOFTWARE LICENSES & PACKS PRICING SECTION (PRESERVED BELOW) */}
      <SoftwarePricingSection />

      {/* MODAL LIGHTBOX DE PANTALLA COMPLETA PARA VIDEO ("Ampliar") */}
      {lightboxOpen && !isCustomStation && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeStation.name} · Vista ampliada`}
          data-testid="software-video-modal"
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071A2F]/85 backdrop-blur-xs p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl rounded-2xl bg-white overflow-hidden shadow-2xl border border-white/20"
          >
            <div className="flex items-center justify-between px-4 py-3 bg-[#0B2B4C] text-white">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E5A924]" aria-hidden="true" />
                <span className="text-sm font-bold">
                  {activeStation.name} · Vista ampliada
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                data-testid="close-video-modal-btn"
                className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold transition cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                <span>Cerrar</span>
              </button>
            </div>
            <div className="bg-black aspect-[16/10] w-full">
              <video
                ref={modalVideoRef}
                src={videoSrc}
                poster={posterSrc}
                className="w-full h-full object-contain"
                controls
                autoPlay
                muted
                loop
                playsInline
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
