import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  QUOTE_MODALITIES,
  QUOTE_NEEDS,
  QUOTE_PAYROLL_SIZES,
  QUOTE_REGIMES,
  QUOTE_VOLUMES,
  WHATSAPP_DISPLAY,
} from '../data/atlobData';
import { AtlobVerticalLogo } from './AtlobLogo';
import {
  buildQuoteSummaryLines,
  buildQuoteWhatsAppUrl,
  isQuoteComplete,
  validateQuoteStep,
  type QuoteFormState,
} from '../utils/atlobLogic';

interface QuickQuoteSectionProps {
  preselectedNeedId?: string;
  onOpenPrivacyPolicy: () => void;
}

export function QuickQuoteSection({
  preselectedNeedId,
  onOpenPrivacyPolicy,
}: QuickQuoteSectionProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [stepError, setStepError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const [formState, setFormState] = useState<QuoteFormState>({
    needId: preselectedNeedId || 'diagnostico',
    regimeId: 'rmt',
    volumeId: '51-200',
    payrollId: '1-5',
    modalityId: 'remota',
    contactName: '',
    city: '',
  });

  useEffect(() => {
    if (preselectedNeedId) {
      setFormState((prev) => ({ ...prev, needId: preselectedNeedId }));
      setStep(1);
      setStepError('');
    }
  }, [preselectedNeedId]);

  const handleNext = () => {
    if (!validateQuoteStep(step, formState)) {
      setStepError('Selecciona una opción para continuar al siguiente paso.');
      return;
    }
    setStepError('');
    setStep((prev) => (prev < 3 ? ((prev + 1) as 1 | 2 | 3) : prev));
  };

  const handleBack = () => {
    setStepError('');
    setStep((prev) => (prev > 1 ? ((prev - 1) as 1 | 2 | 3) : prev));
  };

  const summaryLines = buildQuoteSummaryLines(formState);
  const whatsappUrl = buildQuoteWhatsAppUrl(formState);
  const complete = isQuoteComplete(formState);

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryLines.join('\n'));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="pre-cotizador" className="py-16 sm:py-24 bg-[#F2F7FB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[2px] w-8 bg-[#E5A924]" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-[0.14em] text-[#1E6B9E] uppercase">
              Pre-Cotizador Rápido
            </p>
          </div>
          <h1 className="text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold leading-[1.14] tracking-[-0.02em] text-[#08243E]">
            Arma tu resumen en 3 pasos y coordina por WhatsApp.
          </h1>
          <p className="mt-4 text-base text-[#334155] leading-relaxed">
            Indícanos tu necesidad principal, régimen y volumen aproximado para preparar una orientación inicial gratuita con alcance realista.
          </p>
        </div>

        {/* 2-Column Configurator + Live Summary */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Columns: 3-Step Interactive Form */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-[#0B2B4C]/12 p-6 sm:p-8">
            {/* Step Progress Navigation */}
            <div className="grid grid-cols-3 gap-2 pb-6 border-b border-[#0B2B4C]/10">
              {[
                { num: 1 as const, label: '1. ¿Qué necesitas?' },
                { num: 2 as const, label: '2. Régimen / tamaño' },
                { num: 3 as const, label: '3. Volumen aprox.' },
              ].map((item) => {
                const isCurrent = step === item.num;
                const isPast = step > item.num;
                return (
                  <button
                    key={item.num}
                    type="button"
                    onClick={() => {
                      setStepError('');
                      setStep(item.num);
                    }}
                    className={`text-left px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      isCurrent
                        ? 'bg-[#0B2B4C] text-white'
                        : isPast
                          ? 'bg-[#F2F7FB] text-[#08243E] border border-[#1E6B9E]/35'
                          : 'bg-[#F2F7FB] text-[#475569] hover:text-[#08243E]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Step Body */}
            <div className="mt-6 min-h-[290px]">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <fieldset>
                      <legend className="text-base font-bold text-[#08243E]">
                        Paso 1: ¿Qué necesitas resolver o implementar?
                      </legend>
                      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {QUOTE_NEEDS.map((option) => {
                          const selected = formState.needId === option.id;
                          return (
                            <button
                              key={option.id}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => {
                                setFormState((prev) => ({ ...prev, needId: option.id }));
                                setStepError('');
                              }}
                              className={`text-left p-4 rounded-lg border text-sm font-medium transition-all cursor-pointer flex items-start justify-between gap-3 ${
                                selected
                                  ? 'border-[#1E6B9E] bg-[#F2F7FB] text-[#08243E] ring-1 ring-[#1E6B9E]'
                                  : 'border-[#0B2B4C]/12 bg-white text-[#334155] hover:border-[#1E6B9E]/50'
                              }`}
                            >
                              <span>{option.label}</span>
                              {selected && (
                                <Check className="w-4 h-4 text-[#1E6B9E] shrink-0 mt-0.5" aria-hidden="true" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <fieldset>
                      <legend className="text-base font-bold text-[#08243E]">
                        Paso 2: ¿En qué régimen tributario o etapa se encuentra tu negocio?
                      </legend>
                      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {QUOTE_REGIMES.map((option) => {
                          const selected = formState.regimeId === option.id;
                          return (
                            <button
                              key={option.id}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => {
                                setFormState((prev) => ({ ...prev, regimeId: option.id }));
                                setStepError('');
                              }}
                              className={`text-left p-4 rounded-lg border text-sm font-medium transition-all cursor-pointer flex items-start justify-between gap-3 ${
                                selected
                                  ? 'border-[#1E6B9E] bg-[#F2F7FB] text-[#08243E] ring-1 ring-[#1E6B9E]'
                                  : 'border-[#0B2B4C]/12 bg-white text-[#334155] hover:border-[#1E6B9E]/50'
                              }`}
                            >
                              <span>{option.label}</span>
                              {selected && (
                                <Check className="w-4 h-4 text-[#1E6B9E] shrink-0 mt-0.5" aria-hidden="true" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div>
                        <label
                          htmlFor="quote-contact-name"
                          className="block text-xs font-semibold text-[#08243E] mb-1.5"
                        >
                          Nombre o Empresa (opcional)
                        </label>
                        <input
                          id="quote-contact-name"
                          type="text"
                          value={formState.contactName}
                          onChange={(e) =>
                            setFormState((prev) => ({ ...prev, contactName: e.target.value }))
                          }
                          placeholder="Ej. Inversiones Mantaro SAC"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-[#0B2B4C]/20 text-sm text-[#08243E] placeholder:text-slate-400 focus:border-[#1E6B9E] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="quote-city"
                          className="block text-xs font-semibold text-[#08243E] mb-1.5"
                        >
                          Ciudad (opcional)
                        </label>
                        <input
                          id="quote-city"
                          type="text"
                          value={formState.city}
                          onChange={(e) =>
                            setFormState((prev) => ({ ...prev, city: e.target.value }))
                          }
                          placeholder="Ej. Huancayo, Lima, Arequipa"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-[#0B2B4C]/20 text-sm text-[#08243E] placeholder:text-slate-400 focus:border-[#1E6B9E] focus:outline-none"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <fieldset>
                      <legend className="text-base font-bold text-[#08243E]">
                        Paso 3: Volumen aproximado mensual
                      </legend>
                      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {QUOTE_VOLUMES.map((option) => {
                          const selected = formState.volumeId === option.id;
                          return (
                            <button
                              key={option.id}
                              type="button"
                              aria-pressed={selected}
                              onClick={() =>
                                setFormState((prev) => ({ ...prev, volumeId: option.id }))
                              }
                              className={`text-left px-4 py-3 rounded-lg border text-sm font-medium transition-all cursor-pointer flex items-center justify-between gap-2 ${
                                selected
                                  ? 'border-[#1E6B9E] bg-[#F2F7FB] text-[#08243E] ring-1 ring-[#1E6B9E]'
                                  : 'border-[#0B2B4C]/12 bg-white text-[#334155] hover:border-[#1E6B9E]/50'
                              }`}
                            >
                              <span>{option.label}</span>
                              {selected && (
                                <Check className="w-4 h-4 text-[#1E6B9E] shrink-0" aria-hidden="true" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    <fieldset>
                      <legend className="text-sm font-bold text-[#08243E]">
                        Trabajadores en planilla
                      </legend>
                      <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                        {QUOTE_PAYROLL_SIZES.map((option) => {
                          const selected = formState.payrollId === option.id;
                          return (
                            <button
                              key={option.id}
                              type="button"
                              aria-pressed={selected}
                              onClick={() =>
                                setFormState((prev) => ({ ...prev, payrollId: option.id }))
                              }
                              className={`text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                                selected
                                  ? 'border-[#1E6B9E] bg-[#F2F7FB] text-[#08243E] ring-1 ring-[#1E6B9E]'
                                  : 'border-[#0B2B4C]/12 bg-white text-[#334155] hover:border-[#1E6B9E]/50'
                              }`}
                            >
                              {option.label}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    <fieldset>
                      <legend className="text-sm font-bold text-[#08243E]">
                        Modalidad preferida
                      </legend>
                      <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {QUOTE_MODALITIES.map((option) => {
                          const selected = formState.modalityId === option.id;
                          return (
                            <button
                              key={option.id}
                              type="button"
                              aria-pressed={selected}
                              onClick={() =>
                                setFormState((prev) => ({ ...prev, modalityId: option.id }))
                              }
                              className={`text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                                selected
                                  ? 'border-[#1E6B9E] bg-[#F2F7FB] text-[#08243E] ring-1 ring-[#1E6B9E]'
                                  : 'border-[#0B2B4C]/12 bg-white text-[#334155] hover:border-[#1E6B9E]/50'
                              }`}
                            >
                              {option.label}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {stepError && (
              <p role="alert" className="mt-4 text-xs font-medium text-red-700">
                {stepError}
              </p>
            )}

            {/* Step Action Controls */}
            <div className="mt-6 pt-5 border-t border-[#0B2B4C]/10 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={handleBack}
                disabled={step === 1}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-[#334155] hover:text-[#08243E] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Anterior</span>
              </button>

              {step < 3 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B2B4C] text-white text-sm font-semibold hover:bg-[#123A5E] transition-colors cursor-pointer"
                >
                  <span>Siguiente paso</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              ) : (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-disabled={!complete}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#E5A924] text-[#08243E] text-sm font-bold hover:bg-[#F0BC44] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Enviar por WhatsApp</span>
                </a>
              )}
            </div>

            {/* Mandatory Legal Privacy Compliance Line (Ley N.° 29733 del Perú) */}
            <p className="mt-5 text-xs text-[#475569] leading-relaxed">
              Al enviar, aceptas nuestra{' '}
              <a
                href="/politica-de-privacidad"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenPrivacyPolicy();
                }}
                className="font-semibold text-[#1E6B9E] underline underline-offset-2 hover:text-[#08243E]"
              >
                Política de Privacidad
              </a>{' '}
              conforme a la Ley N.° 29733 de Protección de Datos Personales del Perú. Nunca te pediremos tu Clave SOL principal.
            </p>
          </div>

          {/* Right 5 Columns: Crisp Light Executive Summary Card with Vertical Logo */}
          <aside className="lg:col-span-5 bg-white text-[#08243E] rounded-xl overflow-hidden border border-[#0B2B4C]/12">
            <div className="bg-[#123A5E] px-6 sm:px-7 py-4 flex items-center justify-between gap-3">
              <p className="font-mono text-xs text-[#E5A924] uppercase tracking-wider font-semibold">
                Resumen para WhatsApp
              </p>
              <span className="font-mono text-xs text-slate-200 tabular-nums">
                {WHATSAPP_DISPLAY}
              </span>
            </div>

            <div className="p-6 sm:p-7">
              <div className="flex justify-center pb-5 mb-5 border-b border-[#0B2B4C]/10">
                <AtlobVerticalLogo className="h-20 w-auto" />
              </div>

              <div
                className="space-y-2.5 text-sm text-[#334155]"
                data-testid="quote-summary-preview"
              >
                {summaryLines.map((line) => (
                  <p key={line} className="leading-relaxed">
                    {line}
                  </p>
                ))}
              </div>

              <div className="mt-7 space-y-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="quote-whatsapp-submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#E5A924] text-[#08243E] font-bold text-sm hover:bg-[#F0BC44] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Enviar resumen por WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#0B2B4C]/20 text-[#0B2B4C] text-xs sm:text-sm font-semibold hover:bg-[#F2F7FB] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#1E6B9E]" aria-hidden="true" />
                      <span>Resumen copiado al portapapeles</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copiar texto del resumen</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-6 pt-5 border-t border-[#0B2B4C]/10 flex items-start gap-2.5 text-xs text-[#475569] leading-relaxed">
                <ShieldCheck className="w-4 h-4 text-[#1E6B9E] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Orientación inicial comercial sin costo. Te respondemos directamente desde Huancayo para atención presencial coordinada o remota en todo el Perú.
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
