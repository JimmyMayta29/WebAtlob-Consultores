import {
  REVISTA_ARTICLES,
  type AccountingEntry,
  type JournalArticle,
  type JournalCategory,
} from '../data/revistaData';
import { buildWhatsAppUrl } from './atlobLogic';

export function computeEntryTotals(entry: AccountingEntry): {
  totalDebit: number;
  totalCredit: number;
  isBalanced: boolean;
} {
  const rawDebit = entry.lines.reduce((sum, line) => sum + (line.debit ?? 0), 0);
  const rawCredit = entry.lines.reduce((sum, line) => sum + (line.credit ?? 0), 0);
  const totalDebit = Number(rawDebit.toFixed(2));
  const totalCredit = Number(rawCredit.toFixed(2));
  return {
    totalDebit,
    totalCredit,
    isBalanced: Math.abs(totalDebit - totalCredit) < 0.005 && totalDebit > 0,
  };
}

export function formatAccountingAmount(amount?: number): string {
  if (typeof amount !== 'number' || amount === 0) {
    return '—';
  }
  return new Intl.NumberFormat('es-PE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function buildEntryExcelTsv(entry: AccountingEntry): string {
  const { totalDebit, totalCredit } = computeEntryTotals(entry);
  const header = ['Código PCGE', 'Cuenta / Subcuenta', 'Debe (S/)', 'Haber (S/)'].join('\t');
  const lineRows = entry.lines.map((line) =>
    [
      line.code,
      line.account,
      typeof line.debit === 'number' ? line.debit.toFixed(2) : '',
      typeof line.credit === 'number' ? line.credit.toFixed(2) : '',
    ].join('\t')
  );
  const totalRow = ['TOTALES', entry.title, totalDebit.toFixed(2), totalCredit.toFixed(2)].join('\t');
  const glosaRow = ['GLOSA', entry.glosa, '', ''].join('\t');

  return [header, ...lineRows, totalRow, glosaRow].join('\n');
}

export function filterJournalArticles(
  articles: JournalArticle[] = REVISTA_ARTICLES,
  category: 'Todas' | JournalCategory = 'Todas',
  searchQuery = ''
): JournalArticle[] {
  const query = searchQuery.trim().toLowerCase();

  return articles.filter((article) => {
    const matchesCategory = category === 'Todas' || article.category === category;
    if (!matchesCategory) return false;

    if (!query) return true;

    const haystack = [
      article.title,
      article.subtitle,
      article.category,
      article.legalBasis,
      ...article.tags,
      ...article.sections.map((s) => s.heading),
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(query);
  });
}

export function findArticleBySlug(
  slug: string,
  articles: JournalArticle[] = REVISTA_ARTICLES
): JournalArticle | undefined {
  const cleanSlug = slug.trim().toLowerCase();
  return articles.find((article) => article.slug.toLowerCase() === cleanSlug);
}

export function buildArticleWhatsAppConsultaUrl(article: JournalArticle): string {
  return buildWhatsAppUrl(
    `Hola ATLOB Consultores, acabo de leer su artículo "${article.title}" en la Revista ATLOB y deseo consultar con un especialista sobre ${article.whatsappTopic}.`
  );
}

export function buildArticleWhatsAppShareUrl(article: JournalArticle, articleUrl: string): string {
  const text = `${article.title} — Revista Técnica ATLOB Consultores (${article.legalBasis}): ${articleUrl}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
