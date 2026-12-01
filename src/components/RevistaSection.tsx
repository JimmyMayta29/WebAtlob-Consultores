import { useState } from 'react';
import { ArrowUpRight, BookOpen, RotateCcw, Search } from 'lucide-react';
import { motion } from 'motion/react';
import {
  JOURNAL_CATEGORIES,
  REVISTA_ARTICLES,
  type JournalArticle,
  type JournalCategory,
} from '../data/revistaData';
import { filterJournalArticles } from '../utils/revistaLogic';
import { buildRevistaArticlePath, buildRouteHref, type AtlobRoute } from '../utils/routes';
import { EditorialImage } from './EditorialImage';

interface RevistaSectionProps {
  onNavigate: (route: AtlobRoute) => void;
}

export function RevistaSection({ onNavigate }: RevistaSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'Todas' | JournalCategory>('Todas');
  const [searchQuery, setSearchQuery] = useState('');

  const featuredArticle =
    REVISTA_ARTICLES.find((article) => article.featured) ?? REVISTA_ARTICLES[0];

  const filteredArticles = filterJournalArticles(
    REVISTA_ARTICLES,
    selectedCategory,
    searchQuery
  );

  const openArticle = (article: JournalArticle) => {
    onNavigate(buildRevistaArticlePath(article.slug));
  };

  return (
    <section id="revista-atlob" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[2px] w-8 bg-[#E5A924]" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-[0.16em] text-[#1E6B9E] uppercase">
              REVISTA TÉCNICA ATLOB
            </p>
          </div>
          <h1 className="text-[clamp(2.1rem,3.8vw,3.35rem)] font-bold leading-[1.1] tracking-[-0.028em] text-[#08243E]">
            Análisis contable, tributario y{' '}
            <span className="font-editorial text-[#1E6B9E] text-[1.1em]">normativo.</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#334155] leading-relaxed">
            Publicaciones abiertas con base legal peruana, casos prácticos numéricos y dinámica
            contable PCGE listos para consulta y aplicación empresarial.
          </p>
        </div>

        {/* Featured Editorial Hero Article */}
        <motion.article
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="mt-11 rounded-3xl bg-[#F2F7FB]/70 overflow-hidden shadow-[0_18px_50px_rgba(11,43,76,0.06)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <a
              href={buildRouteHref(buildRevistaArticlePath(featuredArticle.slug))}
              onClick={(e) => {
                e.preventDefault();
                openArticle(featuredArticle);
              }}
              aria-label={`Leer artículo destacado: ${featuredArticle.title}`}
              className="lg:col-span-6 group relative block min-h-[260px] sm:min-h-[340px] overflow-hidden"
            >
              <EditorialImage
                src={featuredArticle.coverImage}
                alt={featuredArticle.title}
                className="w-full h-full"
                imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                overlayClassName="bg-gradient-to-t from-[#08243E]/65 via-[#0B2B4C]/15 to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs font-mono text-white/95">
                <span>EDICIÓN DESTACADA · PERÚ 2026</span>
                <span className="tabular-nums">{featuredArticle.readMinutes} min lectura</span>
              </div>
            </a>

            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569]">
                  <span className="font-semibold text-[#1E6B9E]">{featuredArticle.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-[11px] text-[#08243E] tabular-nums">
                    {featuredArticle.legalBasis}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{featuredArticle.publishedAt}</span>
                </div>

                <h2 className="mt-4 text-2xl sm:text-3xl font-bold text-[#08243E] leading-snug tracking-tight">
                  <a
                    href={buildRouteHref(buildRevistaArticlePath(featuredArticle.slug))}
                    onClick={(e) => {
                      e.preventDefault();
                      openArticle(featuredArticle);
                    }}
                    className="hover:text-[#1E6B9E] transition-colors"
                  >
                    {featuredArticle.title}
                  </a>
                </h2>

                <p className="mt-3.5 text-sm sm:text-base text-[#334155] leading-relaxed">
                  {featuredArticle.subtitle}
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-[#0B2B4C]/10 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-[#475569]">{featuredArticle.author}</span>

                <a
                  href={buildRouteHref(buildRevistaArticlePath(featuredArticle.slug))}
                  onClick={(e) => {
                    e.preventDefault();
                    openArticle(featuredArticle);
                  }}
                  data-testid="featured-article-cta"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#0B2B4C] text-white hover:bg-[#1E6B9E] transition-colors px-6 py-3 text-xs sm:text-sm font-semibold whitespace-nowrap"
                >
                  <span>Leer artículo completo</span>
                  <ArrowUpRight className="w-4 h-4 text-[#E5A924]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </motion.article>

        {/* Real-Time Search & Animated Category Filter Bar */}
        <div className="mt-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 pb-6 border-b border-[#0B2B4C]/10">
          {/* Category Pills with layoutId */}
          <div
            role="tablist"
            aria-label="Filtrar artículos por especialidad"
            className="flex flex-wrap items-center gap-1.5 bg-[#F2F7FB] p-1.5 rounded-full self-start"
          >
            {JOURNAL_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    isActive ? 'text-white' : 'text-[#334155] hover:text-[#08243E]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="revista-category-pill"
                      className="absolute inset-0 rounded-full bg-[#0B2B4C]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <label htmlFor="revista-search-input" className="sr-only">
              Buscar por norma, código PCGE o palabra clave
            </label>
            <Search
              className="w-4 h-4 text-[#1E6B9E] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="revista-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar NIIF 15, SUNAT, PCGE, PLAME..."
              className="w-full rounded-full bg-[#F2F7FB] pl-10 pr-4 py-2.5 text-sm text-[#08243E] placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-[#1E6B9E]/30 focus:outline-none transition-all"
            />
          </div>
        </div>

        {/* Articles Grid or Friendly Empty State */}
        {filteredArticles.length > 0 ? (
          <div
            data-testid="revista-articles-grid"
            className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredArticles.map((article, index) => (
              <motion.article
                key={article.slug}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col justify-between bg-white rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(11,43,76,0.05)] hover:shadow-[0_22px_55px_rgba(11,43,76,0.09)] hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  <a
                    href={buildRouteHref(buildRevistaArticlePath(article.slug))}
                    onClick={(e) => {
                      e.preventDefault();
                      openArticle(article);
                    }}
                    className="block aspect-[16/10] overflow-hidden"
                  >
                    <EditorialImage
                      src={article.coverImage}
                      alt={article.title}
                      className="w-full h-full"
                      imgClassName="transition-transform duration-500 ease-out group-hover:scale-105"
                      overlayClassName="bg-gradient-to-t from-[#08243E]/45 via-transparent to-transparent"
                    />
                  </a>

                  <div className="p-6 sm:p-7">
                    {/* Unboxed Metadata Row */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569]">
                      <span className="font-semibold text-[#1E6B9E]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{article.publishedAt}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{article.readMinutes} min</span>
                    </div>

                    <p className="mt-2 font-mono text-[11px] font-medium text-[#0B2B4C]/80">
                      {article.legalBasis}
                    </p>

                    <h3 className="mt-3 text-lg sm:text-xl font-bold text-[#08243E] leading-snug group-hover:text-[#1E6B9E] transition-colors">
                      <a
                        href={buildRouteHref(buildRevistaArticlePath(article.slug))}
                        onClick={(e) => {
                          e.preventDefault();
                          openArticle(article);
                        }}
                      >
                        {article.title}
                      </a>
                    </h3>

                    <p className="mt-2.5 text-sm text-[#334155] leading-relaxed line-clamp-3">
                      {article.subtitle}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6 pt-3 border-t border-[#0B2B4C]/8 flex items-center justify-between">
                  <span className="font-mono text-xs text-[#475569]">
                    {article.tags.slice(0, 3).join(' · ')}
                  </span>
                  <a
                    href={buildRouteHref(buildRevistaArticlePath(article.slug))}
                    onClick={(e) => {
                      e.preventDefault();
                      openArticle(article);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0B2B4C] group-hover:text-[#1E6B9E] transition-colors whitespace-nowrap"
                  >
                    <span>Leer análisis</span>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#E5A924] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div
            data-testid="revista-empty-state"
            className="mt-10 rounded-3xl bg-[#F2F7FB] p-10 text-center max-w-xl mx-auto space-y-4"
          >
            <BookOpen className="w-8 h-8 text-[#1E6B9E] mx-auto" aria-hidden="true" />
            <h3 className="text-lg font-bold text-[#08243E]">
              No encontramos artículos con esos criterios
            </h3>
            <p className="text-sm text-[#334155]">
              Prueba buscando otra norma (ej. NIIF 15, LIR, PLAME, NIC 16) o restablece los filtros
              de categoría.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Todas');
                setSearchQuery('');
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#0B2B4C] text-white hover:bg-[#1E6B9E] px-5 py-2.5 text-xs font-semibold transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#E5A924]" aria-hidden="true" />
              <span>Limpiar filtros</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
