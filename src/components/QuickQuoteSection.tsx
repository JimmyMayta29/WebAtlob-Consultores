import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  DIRECT_CONTACT_TOPICS,
  SOCIAL_LINKS,
  WHATSAPP_DISPLAY,
} from '../data/atlobData';
import {
  buildDirectContactWhatsAppUrl,
  resolveDirectContactTopicId,
} from '../utils/atlobLogic';
import { buildRouteHref } from '../utils/routes';
import { SocialBrandIcon } from './SocialIcons';

import {
  getRemainingCooldownSeconds,
  isCooldownActive,
  sanitizeText,
} from '../utils/security';

interface QuickQuoteSectionProps {
  preselectedNeedId?: string;
  onOpenPrivacyPolicy: () => void;
}

export function QuickQuoteSection({
  preselectedNeedId,
  onOpenPrivacyPolicy,
}: QuickQuoteSectionProps) {
  const [selectedTopicId, setSelectedTopicId] = useState<string>(() =>
    resolveDirectContactTopicId(preselectedNeedId)
  );
  const [contactName, setContactName] = useState('');
  const [briefMessage, setBriefMessage] = useState('');
  const [honeypotField, setHoneypotField] = useState('');
  const [lastSentMs, setLastSentMs] = useState<number | null>(null);
  const [cooldownNotice, setCooldownNotice] = useState<string | null>(null);
  const [copiedPhone, setCopiedPhone] = useState(false);

  useEffect(() => {
    if (preselectedNeedId) {
      setSelectedTopicId(resolveDirectContactTopicId(preselectedNeedId));
    }
  }, [preselectedNeedId]);

  const whatsappUrl = buildDirectContactWhatsAppUrl({
    topicId: selectedTopicId,
    contactName: sanitizeText(contactName, 120),
    briefMessage: sanitizeText(briefMessage, 260),
  });

  const handleWhatsAppClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Silently block if invisible honeypot was filled by a bot
    if (honeypotField.trim().length > 0) {
      e.preventDefault();
      return;
    }
    if (isCooldownActive(lastSentMs)) {
      e.preventDefault();
      const remaining = getRemainingCooldownSeconds(lastSentMs);
      setCooldownNotice(
        `Por protección anti-spam, espera ${remaining} segundos antes de enviar una nueva solicitud.`
      );
      return;
    }
    setCooldownNotice(null);
    setLastSentMs(Date.now());
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(WHATSAPP_DISPLAY);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2400);
    } catch {
      setCopiedPhone(false);
    }
  };

  return (
    <section id="contacto-directo" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column (7 cols): Zero-Friction 1-Step WhatsApp Contact */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-9"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="h-[2px] w-8 bg-[#E5A924]" aria-hidden="true" />
                <p className="text-xs font-semibold tracking-[0.16em] text-[#1E6B9E] uppercase">
                  Contacto Directo · 1 Paso
                </p>
              </div>
              <h1 className="text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.1] tracking-[-0.028em] text-[#08243E]">
                Conversa directo con un{' '}
                <span className="font-editorial text-[#1E6B9E] text-[1.1em]">especialista.</span>
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#334155] leading-relaxed max-w-xl">
                Elige el frente que deseas atender y abre WhatsApp con tu consulta lista.
                Orientación inicial comercial sin costo.
              </p>
            </div>

            {/* 1-Click Topic Selector Chips (Borderless) */}
            <fieldset>
              <legend className="text-xs font-semibold uppercase tracking-[0.14em] text-[#475569] mb-4">
                ¿Sobre qué tema deseas conversar?
              </legend>
              <div
                data-testid="direct-contact-topics"
                className="flex flex-wrap gap-2.5"
              >
                {DIRECT_CONTACT_TOPICS.map((topic) => {
                  const isActive = selectedTopicId === topic.id;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelectedTopicId(topic.id)}
                      className={`inline-flex items-center gap-2 rounded-full px-4 sm:px-5 py-2.5 text-sm font-semibold transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'bg-[#0B2B4C] text-white shadow-[0_10px_26px_rgba(11,43,76,0.16)]'
                          : 'bg-[#F2F7FB] text-[#334155] hover:bg-[#E7F0F7] hover:text-[#08243E]'
                      }`}
                    >
                      {isActive && (
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#E5A924] shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <span>{topic.label}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Max 2 Lightweight Bottom-Border Optional Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-1">
              <div>
                <label
                  htmlFor="direct-contact-name"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#475569]"
                >
                  Tu nombre o empresa
                </label>
                <input
                  id="direct-contact-name"
                  type="text"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Ej. Inversiones Mantaro SAC"
                  className="mt-2 w-full bg-transparent border-0 border-b border-[#0B2B4C]/20 pb-3 text-base text-[#08243E] placeholder:text-slate-400 focus:border-[#1E6B9E] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="direct-contact-note"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#475569]"
                >
                  Mensaje breve (opcional)
                </label>
                <input
                  id="direct-contact-note"
                  type="text"
                  value={briefMessage}
                  onChange={(e) => setBriefMessage(e.target.value)}
                  placeholder="Ej. Régimen MYPE, 120 comprobantes/mes"
                  className="mt-2 w-full bg-transparent border-0 border-b border-[#0B2B4C]/20 pb-3 text-base text-[#08243E] placeholder:text-slate-400 focus:border-[#1E6B9E] focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Invisible AntiBot Honeypot */}
            <div
              aria-hidden="true"
              className="absolute -left-[9999px] top-auto w-px h-px overflow-hidden"
            >
              <label htmlFor="direct-contact-fax-hp">Fax corporativo</label>
              <input
                id="direct-contact-fax-hp"
                type="text"
                name="fax_hp"
                tabIndex={-1}
                autoComplete="off"
                value={honeypotField}
                onChange={(e) => setHoneypotField(e.target.value)}
              />
            </div>

            {/* Single Vibrant Direct WhatsApp CTA + Privacy & Clave SOL Guarantee */}
            <div className="space-y-5 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppClick}
                data-testid="direct-whatsapp-cta"
                className="inline-flex items-center justify-center gap-3.5 rounded-full bg-[#0B2B4C] text-white hover:bg-[#1E6B9E] hover:shadow-[0_18px_40px_rgba(11,43,76,0.2)] transition-all duration-250 pl-7 pr-2.5 py-2.5 text-sm sm:text-base font-semibold whitespace-nowrap"
              >
                <span>Iniciar conversación por WhatsApp</span>
                <span
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#E5A924] text-[#08243E] shrink-0"
                  aria-hidden="true"
                >
                  <MessageCircle className="w-4 h-4" />
                </span>
              </a>

              {cooldownNotice && (
                <p role="status" className="text-xs font-medium text-[#1E6B9E]">
                  {cooldownNotice}
                </p>
              )}

              <div className="flex items-start gap-2.5 text-xs text-[#475569] leading-relaxed max-w-xl">
                <ShieldCheck className="w-4 h-4 text-[#1E6B9E] shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  Tratamiento confidencial conforme a nuestra{' '}
                  <a
                    href={buildRouteHref('/politica-de-privacidad')}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenPrivacyPolicy();
                    }}
                    className="font-semibold text-[#1E6B9E] underline underline-offset-2 hover:text-[#08243E]"
                  >
                    Política de Privacidad (Ley N.° 29733 y D.S. N.° 016-2024-JUS)
                  </a>
                  . Nunca solicitamos tu Clave SOL principal; operamos únicamente con usuarios
                  secundarios autorizados.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column (5 cols): Direct Channels & Official Social Community */}
          <motion.aside
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 rounded-3xl bg-[#F2F7FB] p-7 sm:p-9 space-y-8"
          >
            {/* Direct Attention Block */}
            <div className="space-y-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1E6B9E]">
                Atención Directa
              </p>

              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs text-[#475569]">WhatsApp Corporativo</p>
                  <p className="mt-0.5 font-mono text-xl sm:text-2xl font-bold text-[#08243E] tabular-nums">
                    {WHATSAPP_DISPLAY}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  aria-label="Copiar número de WhatsApp de ATLOB Consultores"
                  data-testid="copy-whatsapp-btn"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white text-[#0B2B4C] hover:bg-[#0B2B4C] hover:text-white px-3.5 py-2 text-xs font-semibold shadow-[0_6px_18px_rgba(11,43,76,0.06)] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#E5A924]" aria-hidden="true" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>

              <div className="space-y-2.5 pt-2 text-sm text-[#334155]">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#1E6B9E] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Lun–Vie 9:00–18:00 · Sáb 9:00–13:00</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#1E6B9E] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Huancayo presencial coordinado · Remoto a todo el Perú</span>
                </div>
              </div>
            </div>

            <div className="border-t border-[#0B2B4C]/10" aria-hidden="true" />

            {/* Official Social Channels Block (Facebook, TikTok, YouTube) */}
            <div className="space-y-4">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1E6B9E]">
                  Comunidad ATLOB
                </p>
                <h2 className="mt-1 text-lg font-bold text-[#08243E]">
                  Redes Sociales Oficiales
                </h2>
              </div>

              <div data-testid="social-channels-list" className="space-y-2.5">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 rounded-2xl bg-white/80 hover:bg-white hover:shadow-[0_14px_34px_rgba(11,43,76,0.08)] hover:-translate-y-0.5 p-4 transition-all duration-250"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#F2F7FB] text-[#0B2B4C] group-hover:bg-[#0B2B4C] group-hover:text-[#E5A924] transition-colors shrink-0"
                        aria-hidden="true"
                      >
                        <SocialBrandIcon network={social.id} className="w-5 h-5" />
                      </span>
                      <div className="min-w-0">
                        <span className="block text-sm font-bold text-[#08243E] leading-snug">
                          {social.name}
                        </span>
                        <span className="block text-xs text-[#475569] leading-snug mt-0.5">
                          {social.description}
                        </span>
                      </div>
                    </div>

                    <ArrowUpRight
                      className="w-4 h-4 text-[#1E6B9E] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
