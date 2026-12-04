import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  Link2,
  MessageCircle,
  Scale,
} from 'lucide-react';
import { motion, useScroll } from 'motion/react';
import { REVISTA_ARTICLES, type JournalArticle } from '../data/revistaData';
import { WHATSAPP_DISPLAY } from '../data/atlobData';
import {
  buildArticleWhatsAppConsultaUrl,
  buildArticleWhatsAppShareUrl,
} from '../utils/revistaLogic';
import { buildRevistaArticlePath, buildRouteHref, type AtlobRoute } from '../utils/routes';
import { AsientoContable } from './AccountingEntryCard';
import { EditorialImage } from './EditorialImage';

interface RevistaArticleViewProps {
  article: JournalArticle;
  onNavigate: (route: AtlobRoute) => void;
}

export function RevistaArticleView({ article, onNavigate }: RevistaArticleViewProps) {
  const { scrollYProgress } = useScroll();
  const [copiedLink, setCopiedLink] = useState(false);
  const [currentUrl, setCurrentUrl] = useState(
    `https://atlobconsultores.com/revista/${article.slug}`
  );

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setCurrentUrl(window.location.href);
    }
  }, [article.slug]);

  const whatsappConsultaUrl = buildArticleWhatsAppConsultaUrl(article);
  const whatsappShareUrl = buildArticleWhatsAppShareUrl(article, currentUrl);

  const relatedArticles = REVISTA_ARTICLES.filter((item) => item.slug !== article.slug);

  const handleCopyLink = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(currentUrl);
      }
    } catch {
      // Fallback for restricted clipboard contexts
    }
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 2200);
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <article className="bg-white pb-20">
      {/* Ultra-thin 3px fixed gold reading progress bar right below Navbar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="fixed top-[72px] left-0 right-0 h-[3px] bg-[#E5A924] origin-left z-40"
      />

      {/* Article Header */}
      <header className="pt-10 sm:pt-14 pb-10 bg-[#F2F7FB]/65 border-b border-[#0B2B4C]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <a
            href={buildRouteHref('/revista')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/revista');
            }}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1E6B9E] hover:text-[#08243E] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Volver a Revista</span>
          </a>

          <div className="mt-6 max-w-4xl">
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#475569]">
              <span className="font-bold uppercase tracking-[0.12em] text-[#1E6B9E]">
                {article.category}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[#08243E] font-medium">{article.legalBasis}</span>
            </div>

            <h1 className="mt-3 text-[clamp(1.85rem,3.4vw,2.95rem)] font-bold text-[#08243E] leading-[1.13] tracking-[-0.024em]">
              {article.title}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#334155] leading-relaxed">
              {article.subtitle}
            </p>

            {/* Metadata + Quick Share Actions */}
            <div className="mt-6 pt-5 border-t border-[#0B2B4C]/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569]">
                <span className="font-semibold text-[#08243E]">{article.author}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{article.publishedAt}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{article.readMinutes} min de lectura</span>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-[#0B2B4C] text-[#08243E] hover:text-white px-4 py-2 text-xs font-semibold shadow-xs transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#E5A924]" aria-hidden="true" />
                      <span>Enlace copiado</span>
                    </>
                  ) : (
                    <>
                      <Link2 className="w-3.5 h-3.5 text-[#1E6B9E]" aria-hidden="true" />
                      <span>Copiar enlace</span>
                    </>
                  )}
                </button>

                <a
                  href={whatsappShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-[#0B2B4C] text-[#08243E] hover:text-white px-4 py-2 text-xs font-semibold shadow-xs transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" aria-hidden="true" />
                  <span>Compartir por WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Cover Image */}
          <div className="mt-8 rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(11,43,76,0.1)] aspect-[21/9] max-h-[420px]">
            <EditorialImage
              src={article.coverImage}
              alt={article.title}
              className="w-full h-full"
              overlayClassName="bg-gradient-to-t from-[#08243E]/35 via-transparent to-transparent"
            />
          </div>
        </div>
      </header>

      {/* 2-Column Technical Reading Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Technical Content Column (8 cols) */}
          <div className="lg:col-span-8 space-y-12">
            {article.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 space-y-4"
              >
                <h2 className="text-xl sm:text-2xl font-bold text-[#08243E] tracking-tight">
                  {section.heading}
                </h2>

                {section.paragraphs.map((paragraph, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-base text-[#334155] leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}

                {/* Legal Basis Callout in Soft Cream (#FEF8E7) */}
                {section.legalCallout && (
                  <div className="my-6 rounded-2xl bg-[#FEF8E7] p-6 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.12em] text-[#0B2B4C]">
                      <Scale className="w-4 h-4 text-[#E5A924]" aria-hidden="true" />
                      <span>{section.legalCallout.title}</span>
                    </div>
                    <p className="text-sm sm:text-base text-[#08243E] leading-relaxed">
                      {section.legalCallout.body}
                    </p>
                  </div>
                )}

                {/* Numeric Calculation Table */}
                {section.calcTable && (
                  <div className="my-6 rounded-2xl overflow-hidden bg-[#F2F7FB]/70 shadow-[0_8px_24px_rgba(11,43,76,0.04)]">
                    <div className="overflow-x-auto bg-white">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-[#0B2B4C] text-white font-mono text-[11px] uppercase tracking-[0.12em]">
                            {section.calcTable.headers.map((header, hIdx) => (
                              <th
                                key={hIdx}
                                className={`py-3.5 px-4 sm:px-5 ${
                                  hIdx === 1 || hIdx === 2 ? 'text-right' : ''
                                }`}
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#0B2B4C]/10 text-xs sm:text-sm">
                          {section.calcTable.rows.map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              className="hover:bg-[#F2F7FB]/50 transition-colors"
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`py-3 px-4 sm:px-5 ${
                                    cIdx === 0
                                      ? 'font-semibold text-[#08243E]'
                                      : cIdx === 1 || cIdx === 2
                                        ? 'text-right font-mono tabular-nums text-[#08243E]'
                                        : 'text-[#475569]'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Interactive PCGE Accounting Entries */}
                {section.entries?.map((entry) => (
                  <AsientoContable key={entry.number} entry={entry} />
                ))}

                {/* Technical Bullets */}
                {section.bullets && (
                  <ul className="space-y-3 pt-2">
                    {section.bullets.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-3 text-sm sm:text-base text-[#334155] leading-relaxed"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#1E6B9E] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Practical Conclusions Block */}
            <section
              id="conclusiones-practicas"
              className="rounded-3xl bg-[#F2F7FB] p-7 sm:p-9 space-y-4"
            >
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-5 h-5 text-[#1E6B9E]" aria-hidden="true" />
                <h2 className="text-lg sm:text-xl font-bold text-[#08243E]">
                  Conclusiones y recomendaciones prácticas ATLOB
                </h2>
              </div>
              <ul className="space-y-3">
                {article.conclusions.map((conclusion, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm sm:text-base text-[#334155] leading-relaxed"
                  >
                    <span className="font-mono text-xs font-bold text-[#1E6B9E] mt-1 tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{conclusion}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Sticky Right Column (4 cols): Table of Contents + Contextual Advisory Card */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-7">
            {/* 1. Interactive Table of Contents */}
            <nav
              aria-label="Índice del artículo"
              className="rounded-2xl bg-[#F2F7FB]/80 p-6 space-y-4"
            >
              <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#1E6B9E]">
                Contenido del análisis
              </p>
              <ul className="space-y-2.5 text-sm">
                {article.sections.map((sec) => (
                  <li key={sec.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(sec.id)}
                      className="text-left text-[#334155] hover:text-[#08243E] font-medium transition-colors cursor-pointer leading-snug"
                    >
                      {sec.heading}
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('conclusiones-practicas')}
                    className="text-left text-[#1E6B9E] hover:text-[#08243E] font-semibold transition-colors cursor-pointer"
                  >
                    Conclusiones prácticas
                  </button>
                </li>
              </ul>
            </nav>

            {/* 2. Contextual ATLOB Advisory Card */}
            <div className="rounded-3xl bg-[#0B2B4C] text-white p-7 space-y-5 shadow-[0_20px_50px_rgba(11,43,76,0.16)]">
              <div className="flex items-center gap-2.5">
                <span className="h-[2px] w-6 bg-[#E5A924]" aria-hidden="true" />
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E5A924]">
                  Asesoría Especializada
                </p>
              </div>

              <h3 className="text-xl font-bold leading-snug">
                ¿Necesitas aplicar este criterio en tu empresa?
              </h3>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                Revisamos tus registros SIRE/PLE, activos o planilla PLAME con trazabilidad
                documental y sin solicitar tu Clave SOL principal.
              </p>

              <div className="space-y-3 pt-1">
                <a
                  href={whatsappConsultaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="article-whatsapp-advisory-cta"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#E5A924] text-[#08243E] hover:bg-[#F0BC44] transition-colors px-5 py-3 text-xs sm:text-sm font-bold whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Consultar caso por WhatsApp</span>
                </a>

                <a
                  href={buildRouteHref('/diagnosticos')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/diagnosticos');
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/18 text-white transition-colors px-5 py-2.5 text-xs font-semibold whitespace-nowrap"
                >
                  <span>Ver Diagnósticos (desde S/ 35)</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#E5A924]" aria-hidden="true" />
                </a>
              </div>

              <p className="font-mono text-[11px] text-slate-300 text-center tabular-nums">
                Atención directa: {WHATSAPP_DISPLAY}
              </p>
            </div>
          </aside>
        </div>

        {/* Keep Reading Block */}
        <section className="mt-16 pt-12 border-t border-[#0B2B4C]/10">
          <div className="flex items-center justify-between gap-4 mb-8">
            <h2 className="text-xl sm:text-2xl font-bold text-[#08243E]">
              Seguir leyendo en Revista ATLOB
            </h2>
            <a
              href={buildRouteHref('/revista')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/revista');
              }}
              className="text-xs sm:text-sm font-semibold text-[#1E6B9E] hover:text-[#08243E] inline-flex items-center gap-1"
            >
              <span>Ver todas las publicaciones</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedArticles.map((rel) => (
              <a
                key={rel.slug}
                href={buildRouteHref(buildRevistaArticlePath(rel.slug))}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(buildRevistaArticlePath(rel.slug));
                }}
                className="group rounded-2xl bg-[#F2F7FB]/70 hover:bg-[#F2F7FB] p-6 flex flex-col justify-between transition-all duration-250 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#475569]">
                    <span className="font-semibold text-[#1E6B9E]">{rel.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{rel.readMinutes} min</span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-[#08243E] group-hover:text-[#1E6B9E] transition-colors">
                    {rel.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#334155] line-clamp-2">
                    {rel.subtitle}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#0B2B4C]/8 flex items-center justify-between text-xs font-semibold text-[#0B2B4C]">
                  <span className="font-mono text-[11px] text-[#475569]">{rel.legalBasis}</span>
                  <span className="inline-flex items-center gap-1 group-hover:text-[#1E6B9E]">
                    Leer artículo
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#E5A924]" aria-hidden="true" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
