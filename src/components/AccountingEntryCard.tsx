import { useState } from 'react';
import { Check, CheckCircle2, Copy, FileSpreadsheet } from 'lucide-react';
import type { AccountingEntry } from '../data/revistaData';
import {
  buildEntryExcelTsv,
  computeEntryTotals,
  formatAccountingAmount,
} from '../utils/revistaLogic';

interface AccountingEntryCardProps {
  entry: AccountingEntry;
}

export function AsientoContable({ entry }: AccountingEntryCardProps) {
  const [copied, setCopied] = useState(false);
  const { totalDebit, totalCredit, isBalanced } = computeEntryTotals(entry);

  const handleCopyForExcel = async () => {
    const tsv = buildEntryExcelTsv(entry);
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(tsv);
      } else {
        throw new Error('Clipboard API unavailable');
      }
    } catch {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = tsv;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        // Ignore fallback error in sandboxed contexts
      }
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      data-testid={`accounting-entry-${entry.number.toLowerCase().replace(/\s+/g, '-')}`}
      className="my-7 rounded-2xl bg-[#F2F7FB]/80 overflow-hidden shadow-[0_12px_34px_rgba(11,43,76,0.05)]"
    >
      {/* Header: Entry Number, Title, Period, Double-Entry Validation & Excel Copy */}
      <div className="px-5 sm:px-7 py-4 bg-white/90 border-b border-[#0B2B4C]/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="font-mono font-bold tracking-[0.12em] uppercase text-[#1E6B9E]">
              {entry.number}
            </span>
            <span className="text-[#0B2B4C]/30" aria-hidden="true">
              ·
            </span>
            <span className="font-mono text-[#475569] tabular-nums">{entry.dateLabel}</span>
            {isBalanced && (
              <>
                <span className="text-[#0B2B4C]/30" aria-hidden="true">
                  ·
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#0B2B4C]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#E5A924]" aria-hidden="true" />
                  <span>Partida doble cuadrada ✓</span>
                </span>
              </>
            )}
          </div>
          <h4 className="mt-1 text-sm sm:text-base font-bold text-[#08243E] leading-snug">
            {entry.title}
          </h4>
        </div>

        <button
          type="button"
          onClick={handleCopyForExcel}
          data-testid="copy-excel-btn"
          aria-label={`Copiar ${entry.number} para Excel`}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F2F7FB] hover:bg-[#0B2B4C] text-[#0B2B4C] hover:text-white px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-center"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#E5A924]" aria-hidden="true" />
              <span>¡Copiado para Excel!</span>
            </>
          ) : (
            <>
              <FileSpreadsheet className="w-3.5 h-3.5 text-[#1E6B9E] group-hover:text-white" aria-hidden="true" />
              <Copy className="w-3 h-3 opacity-70" aria-hidden="true" />
              <span>Copiar para Excel</span>
            </>
          )}
        </button>
      </div>

      {/* Tabular PCGE Accounting Table */}
      <div className="overflow-x-auto bg-white">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#0B2B4C]/10 bg-[#F2F7FB]/50 font-mono text-[11px] uppercase tracking-[0.12em] text-[#475569]">
              <th className="py-3 pl-5 sm:pl-7 pr-3 w-28 whitespace-nowrap">Código PCGE</th>
              <th className="py-3 px-3">Cuenta / Subcuenta</th>
              <th className="py-3 px-3 text-right w-32 whitespace-nowrap">Debe (S/)</th>
              <th className="py-3 pl-3 pr-5 sm:pr-7 text-right w-32 whitespace-nowrap">
                Haber (S/)
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#0B2B4C]/8 text-xs sm:text-sm">
            {entry.lines.map((line, idx) => {
              const isCredit = typeof line.credit === 'number' && line.credit > 0;
              return (
                <tr
                  key={`${line.code}-${idx}`}
                  className="hover:bg-[#F2F7FB]/40 transition-colors"
                >
                  <td className="py-3 pl-5 sm:pl-7 pr-3 font-mono font-semibold text-[#1E6B9E] tabular-nums whitespace-nowrap">
                    {line.code}
                  </td>
                  <td
                    className={`py-3 px-3 text-[#08243E] ${
                      isCredit ? 'pl-6 sm:pl-8 text-[#334155]' : 'font-medium'
                    }`}
                  >
                    {line.account}
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-[#08243E] whitespace-nowrap">
                    {formatAccountingAmount(line.debit)}
                  </td>
                  <td className="py-3 pl-3 pr-5 sm:pr-7 text-right font-mono tabular-nums text-[#08243E] whitespace-nowrap">
                    {formatAccountingAmount(line.credit)}
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="bg-[#0B2B4C] text-white font-mono text-xs sm:text-sm font-bold">
              <td className="py-3 pl-5 sm:pl-7 pr-3 uppercase tracking-wider text-[#E5A924]">
                TOTALES
              </td>
              <td className="py-3 px-3 text-xs font-normal text-slate-200">
                Sumas iguales del asiento
              </td>
              <td className="py-3 px-3 text-right tabular-nums whitespace-nowrap">
                S/ {formatAccountingAmount(totalDebit)}
              </td>
              <td className="py-3 pl-3 pr-5 sm:pr-7 text-right tabular-nums whitespace-nowrap">
                S/ {formatAccountingAmount(totalCredit)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Glosa Highlight Strip in Soft Warm Cream (#FEF8E7) */}
      <div className="bg-[#FEF8E7] px-5 sm:px-7 py-3.5 border-t border-[#E5A924]/25 space-y-1">
        <p className="text-xs sm:text-sm text-[#08243E] leading-relaxed">
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#0B2B4C] mr-2">
            Glosa:
          </span>
          {entry.glosa}
        </p>
        {entry.note && (
          <p className="text-xs text-[#475569] leading-relaxed">
            <span className="font-semibold text-[#1E6B9E]">Nota técnica:</span> {entry.note}
          </p>
        )}
      </div>
    </div>
  );
}
