import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Layers,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  DASHBOARD_MONTHLY_SERIES,
  POS_RECONCILIATION_ROWS,
  SUNAT_OBLIGATIONS,
  type PosReconciliationRow,
} from '../data/atlobData';
import { AtlobColorIsotipo } from './AtlobLogo';
import {
  computeReconciliationSummary,
  computeSalesExpenseMetrics,
  computeSunatComplianceSummary,
  formatPenCurrency,
} from '../utils/atlobLogic';

type DashboardView = 'ventas' | 'conciliacion' | 'sunat';

interface ExecutiveDashboardSectionProps {
  onRequestProjectQuote: () => void;
}

export function ExecutiveDashboardSection({
  onRequestProjectQuote,
}: ExecutiveDashboardSectionProps) {
  const [activeView, setActiveView] = useState<DashboardView>('ventas');
  const [selectedMonthIdx, setSelectedMonthIdx] = useState<number>(
    DASHBOARD_MONTHLY_SERIES.length - 1
  );
  const [reconFilter, setReconFilter] = useState<
    'Todos' | PosReconciliationRow['status']
  >('Todos');

  const salesMetrics = computeSalesExpenseMetrics(DASHBOARD_MONTHLY_SERIES);
  const selectedMonth = DASHBOARD_MONTHLY_SERIES[selectedMonthIdx];
  const reconSummary = computeReconciliationSummary(POS_RECONCILIATION_ROWS);
  const sunatSummary = computeSunatComplianceSummary(SUNAT_OBLIGATIONS);

  const filteredReconRows =
    reconFilter === 'Todos'
      ? POS_RECONCILIATION_ROWS
      : POS_RECONCILIATION_ROWS.filter((row) => row.status === reconFilter);

  const maxChartVal = 125000;

  // Donut chart geometry (Conciliación POS–Bancos) strictly using 3 brand colors
  const reconciledAmount = POS_RECONCILIATION_ROWS.filter(
    (r) => r.status === 'Conciliado'
  ).reduce((sum, r) => sum + r.posAmount, 0);
  const transitAmount = POS_RECONCILIATION_ROWS.filter(
    (r) => r.status === 'En tránsito'
  ).reduce((sum, r) => sum + r.posAmount, 0);
  const observedAmount = POS_RECONCILIATION_ROWS.filter(
    (r) => r.status === 'Observado'
  ).reduce((sum, r) => sum + r.posAmount, 0);

  const donutRadius = 64;
  const donutCircumference = 2 * Math.PI * donutRadius;
  const totalPosVal = reconSummary.totalPos || 1;
  const segConciliado = (reconciledAmount / totalPosVal) * donutCircumference;
  const segTransito = (transitAmount / totalPosVal) * donutCircumference;
  const segObservado = (observedAmount / totalPosVal) * donutCircumference;

  // Horizontal progress breakdown for SUNAT obligations (3 brand colors only)
  const sunatBars = [
    {
      label: 'Presentadas con constancia',
      count: sunatSummary.filedCount,
      pct: Math.round((sunatSummary.filedCount / sunatSummary.total) * 100),
      color: '#0B2B4C',
    },
    {
      label: 'En revisión preliminar',
      count: sunatSummary.reviewCount,
      pct: Math.round((sunatSummary.reviewCount / sunatSummary.total) * 100),
      color: '#1E6B9E',
    },
    {
      label: 'Programadas siguiente corte',
      count: sunatSummary.scheduledCount,
      pct: Math.round((sunatSummary.scheduledCount / sunatSummary.total) * 100),
      color: '#E5A924',
    },
  ];

  return (
    <section id="panel-ejecutivo" className="py-16 sm:py-24 bg-[#F2F7FB] text-[#08243E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Premise */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[2px] w-8 bg-[#E5A924]" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.14em] text-[#1E6B9E] uppercase">
                Panel Ejecutivo Interactivo
              </p>
            </div>
            <h1 className="text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold leading-[1.14] tracking-[-0.02em] text-[#08243E]">
              Visibilidad gerencial construida sobre datos contables reales.
            </h1>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[#0B2B4C]/12 bg-white px-5 py-4">
              <p className="text-sm text-[#334155] leading-relaxed">
                <strong className="text-[#0B2B4C] font-semibold">Premisa técnica:</strong>{' '}
                La tecnología es un servicio adicional por proyecto, no una promesa genérica.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Dashboard Shell on Clean Light Surfaces */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Main Interactive Dashboard Panel (9 cols) */}
          <div className="relative lg:col-span-9 min-w-0 rounded-xl border border-[#0B2B4C]/12 bg-white overflow-hidden flex flex-col">
            {/* Subtle Color Isotipo Watermark anchored in background */}
            <div
              className="pointer-events-none select-none absolute -right-10 -bottom-10 opacity-[0.055]"
              aria-hidden="true"
            >
              <AtlobColorIsotipo className="w-64 h-64" decorative />
            </div>

            {/* Dashboard Top Toolbar & View Switcher */}
            <div className="relative z-10 px-5 sm:px-6 py-4 border-b border-[#0B2B4C]/10 flex flex-col gap-3.5 bg-[#F2F7FB]/55">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <p className="text-xs font-mono font-semibold text-[#1E6B9E]">
                  DEMOSTRACIÓN DE TABLERO GERENCIAL · DATOS ILUSTRATIVOS
                </p>
                <p className="text-xs text-[#475569]">
                  Seguimiento financiero y tributario por proyecto
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Vistas del Dashboard Gerencial"
                className="flex items-center gap-1 p-1 rounded-lg bg-white border border-[#0B2B4C]/12 overflow-x-auto max-w-full self-start"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeView === 'ventas'}
                  onClick={() => setActiveView('ventas')}
                  className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeView === 'ventas'
                      ? 'bg-[#0B2B4C] text-white'
                      : 'text-[#334155] hover:text-[#08243E]'
                  }`}
                >
                  Ventas vs. Gastos
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeView === 'conciliacion'}
                  onClick={() => setActiveView('conciliacion')}
                  className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeView === 'conciliacion'
                      ? 'bg-[#0B2B4C] text-white'
                      : 'text-[#334155] hover:text-[#08243E]'
                  }`}
                >
                  Conciliación POS–Bancos
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeView === 'sunat'}
                  onClick={() => setActiveView('sunat')}
                  className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeView === 'sunat'
                      ? 'bg-[#0B2B4C] text-white'
                      : 'text-[#334155] hover:text-[#08243E]'
                  }`}
                >
                  Control de Obligaciones SUNAT
                </button>
              </div>
            </div>

            {/* Active Dashboard Body */}
            <div className="relative z-10 p-5 sm:p-6 flex-1">
              <AnimatePresence mode="wait">
                {/* VIEW 1: Combined Grouped Bars + Line Chart */}
                {activeView === 'ventas' && (
                  <motion.div
                    key="ventas"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24 }}
                    className="space-y-6"
                  >
                    {/* KPI Strip */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-5 border-b border-[#0B2B4C]/10">
                      <div>
                        <p className="text-xs text-[#475569]">Ventas acumuladas (6m)</p>
                        <p className="mt-1 font-mono text-lg sm:text-xl font-semibold text-[#08243E] tabular-nums">
                          {formatPenCurrency(salesMetrics.totalSales)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-[#475569]">Gastos operativos (6m)</p>
                        <p className="mt-1 font-mono text-lg sm:text-xl font-semibold text-[#1E6B9E] tabular-nums">
                          {formatPenCurrency(salesMetrics.totalExpenses)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-[#475569]">Resultado operativo</p>
                        <p className="mt-1 font-mono text-lg sm:text-xl font-semibold text-[#08243E] tabular-nums">
                          {formatPenCurrency(salesMetrics.netResult)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-[#475569]">Margen neto promedio</p>
                        <p className="mt-1 font-mono text-lg sm:text-xl font-semibold text-[#1E6B9E] tabular-nums">
                          {salesMetrics.marginPct}%
                        </p>
                      </div>
                    </div>

                    {/* Natural Flat Combined Bars + Line Chart (3 brand colors only, 9% gridlines) */}
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                        <div className="flex items-center gap-5 text-xs text-[#334155]">
                          <span className="inline-flex items-center gap-2">
                            <span className="w-3 h-3 rounded-xs bg-[#0B2B4C]" aria-hidden="true" />
                            Ventas facturadas
                          </span>
                          <span className="inline-flex items-center gap-2">
                            <span className="w-3 h-3 rounded-xs bg-[#1E6B9E]" aria-hidden="true" />
                            Gastos sustentados
                          </span>
                          <span className="inline-flex items-center gap-2">
                            <span className="w-4 h-0.5 bg-[#E5A924]" aria-hidden="true" />
                            Margen mensual
                          </span>
                        </div>
                        <div className="text-xs font-mono font-medium text-[#0B2B4C] tabular-nums">
                          Mes activo: {selectedMonth.month} · Ventas {formatPenCurrency(selectedMonth.sales)} · IGV est. {formatPenCurrency(selectedMonth.igvEstimate)}
                        </div>
                      </div>

                      <div className="w-full overflow-x-auto">
                        <svg
                          viewBox="0 0 640 232"
                          className="w-full min-w-[460px] h-auto"
                          role="img"
                          aria-label="Gráfico combinado de barras y línea: Ventas versus Gastos de abril a septiembre"
                        >
                          {/* Fine 9% opacity horizontal gridlines */}
                          {[0, 30000, 60000, 90000, 120000].map((val) => {
                            const y = 194 - (val / maxChartVal) * 164;
                            return (
                              <g key={val}>
                                <line
                                  x1="56"
                                  y1={y}
                                  x2="622"
                                  y2={y}
                                  stroke="rgba(11, 43, 76, 0.09)"
                                  strokeWidth="1"
                                />
                                <text
                                  x="48"
                                  y={y + 4}
                                  textAnchor="end"
                                  className="fill-[#475569] text-[10px] font-mono tabular-nums"
                                >
                                  {val === 0 ? 'S/ 0' : `S/ ${val / 1000}k`}
                                </text>
                              </g>
                            );
                          })}

                          {/* Flat brand-color grouped bars (no bar shadows, no neon gradients) */}
                          {DASHBOARD_MONTHLY_SERIES.map((point, idx) => {
                            const groupX = 76 + idx * 90;
                            const salesH = (point.sales / maxChartVal) * 164;
                            const expensesH = (point.expenses / maxChartVal) * 164;
                            const isActive = idx === selectedMonthIdx;

                            return (
                              <g
                                key={point.month}
                                onClick={() => setSelectedMonthIdx(idx)}
                                onMouseEnter={() => setSelectedMonthIdx(idx)}
                                className="cursor-pointer"
                              >
                                {isActive && (
                                  <rect
                                    x={groupX - 10}
                                    y="20"
                                    width="72"
                                    height="178"
                                    rx="6"
                                    fill="rgba(242, 247, 251, 0.9)"
                                    stroke="rgba(30, 107, 158, 0.25)"
                                    strokeWidth="1"
                                  />
                                )}
                                {/* Sales bar — Navy #0B2B4C */}
                                <rect
                                  x={groupX}
                                  y={194 - salesH}
                                  width="24"
                                  height={salesH}
                                  rx="2"
                                  fill="#0B2B4C"
                                  fillOpacity={isActive ? 1 : 0.88}
                                />
                                {/* Expenses bar — Corporate Steel Blue #1E6B9E */}
                                <rect
                                  x={groupX + 28}
                                  y={194 - expensesH}
                                  width="24"
                                  height={expensesH}
                                  rx="2"
                                  fill="#1E6B9E"
                                  fillOpacity={isActive ? 0.95 : 0.65}
                                />
                                <text
                                  x={groupX + 26}
                                  y="216"
                                  textAnchor="middle"
                                  className={`text-[11px] font-sans ${
                                    isActive ? 'fill-[#08243E] font-bold' : 'fill-[#475569]'
                                  }`}
                                >
                                  {point.month}
                                </text>
                              </g>
                            );
                          })}

                          {/* Net margin trend polyline — Gold #E5A924 (sole accent) */}
                          <polyline
                            fill="none"
                            stroke="#E5A924"
                            strokeWidth="2.2"
                            points={DASHBOARD_MONTHLY_SERIES.map((point, idx) => {
                              const cx = 76 + idx * 90 + 26;
                              const net = point.sales - point.expenses;
                              const cy = 194 - (net / maxChartVal) * 164;
                              return `${cx},${cy}`;
                            }).join(' ')}
                          />
                          {DASHBOARD_MONTHLY_SERIES.map((point, idx) => {
                            const cx = 76 + idx * 90 + 26;
                            const net = point.sales - point.expenses;
                            const cy = 194 - (net / maxChartVal) * 164;
                            return (
                              <circle
                                key={`dot-${point.month}`}
                                cx={cx}
                                cy={cy}
                                r={idx === selectedMonthIdx ? 5 : 3.5}
                                fill="#E5A924"
                                stroke="#FFFFFF"
                                strokeWidth="1.5"
                              />
                            );
                          })}
                        </svg>
                      </div>

                      {/* Accessible Month Selector Buttons */}
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        {DASHBOARD_MONTHLY_SERIES.map((point, idx) => (
                          <button
                            key={point.month}
                            type="button"
                            onClick={() => setSelectedMonthIdx(idx)}
                            aria-pressed={idx === selectedMonthIdx}
                            className={`px-2.5 py-1 rounded text-xs font-mono tabular-nums transition-colors cursor-pointer ${
                              idx === selectedMonthIdx
                                ? 'bg-[#0B2B4C] text-white font-semibold'
                                : 'bg-[#F2F7FB] text-[#334155] hover:text-[#08243E]'
                            }`}
                          >
                            {point.month}: {formatPenCurrency(point.sales - point.expenses)}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* VIEW 2: Precision Donut Chart + POS-Bank Reconciliation Table */}
                {activeView === 'conciliacion' && (
                  <motion.div
                    key="conciliacion"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24 }}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center pb-5 border-b border-[#0B2B4C]/10">
                      {/* Natural Precision Donut Chart (3 brand colors only) */}
                      <div className="md:col-span-5 flex items-center gap-5">
                        <svg
                          viewBox="0 0 160 160"
                          className="w-32 h-32 shrink-0"
                          role="img"
                          aria-label={`Gráfico de dona de conciliación POS versus bancos: ${reconSummary.reconciliationRate}% conciliado`}
                        >
                          <circle
                            cx="80"
                            cy="80"
                            r={donutRadius}
                            fill="none"
                            stroke="rgba(11, 43, 76, 0.08)"
                            strokeWidth="18"
                          />
                          {/* Conciliado — Navy #0B2B4C */}
                          <circle
                            cx="80"
                            cy="80"
                            r={donutRadius}
                            fill="none"
                            stroke="#0B2B4C"
                            strokeWidth="18"
                            strokeDasharray={`${segConciliado} ${donutCircumference}`}
                            transform="rotate(-90 80 80)"
                          />
                          {/* En tránsito — Steel Blue #1E6B9E */}
                          <circle
                            cx="80"
                            cy="80"
                            r={donutRadius}
                            fill="none"
                            stroke="#1E6B9E"
                            strokeWidth="18"
                            strokeDasharray={`${segTransito} ${donutCircumference}`}
                            strokeDashoffset={-segConciliado}
                            transform="rotate(-90 80 80)"
                          />
                          {/* Observado — Gold #E5A924 */}
                          <circle
                            cx="80"
                            cy="80"
                            r={donutRadius}
                            fill="none"
                            stroke="#E5A924"
                            strokeWidth="18"
                            strokeDasharray={`${segObservado} ${donutCircumference}`}
                            strokeDashoffset={-(segConciliado + segTransito)}
                            transform="rotate(-90 80 80)"
                          />
                          <text
                            x="80"
                            y="77"
                            textAnchor="middle"
                            className="fill-[#08243E] text-[18px] font-bold font-mono tabular-nums"
                          >
                            {reconSummary.reconciliationRate}%
                          </text>
                          <text
                            x="80"
                            y="95"
                            textAnchor="middle"
                            className="fill-[#475569] text-[10px] font-sans"
                          >
                            Abonado
                          </text>
                        </svg>

                        <div className="space-y-2 text-xs">
                          <p className="flex items-center gap-2 text-[#08243E]">
                            <span className="w-2.5 h-2.5 rounded-xs bg-[#0B2B4C] shrink-0" aria-hidden="true" />
                            <span>
                              Conciliado:{' '}
                              <strong className="font-mono tabular-nums">
                                {formatPenCurrency(reconciledAmount, true)}
                              </strong>
                            </span>
                          </p>
                          <p className="flex items-center gap-2 text-[#334155]">
                            <span className="w-2.5 h-2.5 rounded-xs bg-[#1E6B9E] shrink-0" aria-hidden="true" />
                            <span>
                              En tránsito:{' '}
                              <strong className="font-mono tabular-nums">
                                {formatPenCurrency(transitAmount, true)}
                              </strong>
                            </span>
                          </p>
                          <p className="flex items-center gap-2 text-[#334155]">
                            <span className="w-2.5 h-2.5 rounded-xs bg-[#E5A924] shrink-0" aria-hidden="true" />
                            <span>
                              Observado:{' '}
                              <strong className="font-mono tabular-nums">
                                {formatPenCurrency(observedAmount, true)}
                              </strong>
                            </span>
                          </p>
                        </div>
                      </div>

                      {/* Reconciliation KPIs */}
                      <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="rounded-lg bg-[#F2F7FB] p-3.5 border border-[#0B2B4C]/8">
                          <p className="text-xs text-[#475569]">Reportado POS</p>
                          <p className="mt-1 font-mono text-base font-semibold text-[#08243E] tabular-nums">
                            {formatPenCurrency(reconSummary.totalPos, true)}
                          </p>
                        </div>
                        <div className="rounded-lg bg-[#F2F7FB] p-3.5 border border-[#0B2B4C]/8">
                          <p className="text-xs text-[#475569]">Abono en Bancos</p>
                          <p className="mt-1 font-mono text-base font-semibold text-[#1E6B9E] tabular-nums">
                            {formatPenCurrency(reconSummary.totalBank, true)}
                          </p>
                        </div>
                        <div className="rounded-lg bg-[#FEF8E7] p-3.5 border border-[#E5A924]/45">
                          <p className="text-xs text-[#08243E]">Diferencia total</p>
                          <p className="mt-1 font-mono text-base font-semibold text-[#08243E] tabular-nums">
                            {formatPenCurrency(reconSummary.variance, true)}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Filter controls */}
                    <div className="flex flex-wrap items-center gap-2">
                      {(['Todos', 'Conciliado', 'En tránsito', 'Observado'] as const).map(
                        (status) => (
                          <button
                            key={status}
                            type="button"
                            onClick={() => setReconFilter(status)}
                            aria-pressed={reconFilter === status}
                            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                              reconFilter === status
                                ? 'bg-[#0B2B4C] text-white'
                                : 'bg-[#F2F7FB] text-[#334155] hover:text-[#08243E]'
                            }`}
                          >
                            {status}
                          </button>
                        )
                      )}
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs sm:text-sm">
                        <thead>
                          <tr className="border-b border-[#0B2B4C]/12 text-[#475569]">
                            <th className="py-2.5 pr-4 font-semibold">Canal POS / Recaudación</th>
                            <th className="py-2.5 px-3 font-semibold">Cuenta destino</th>
                            <th className="py-2.5 px-3 font-semibold text-right">Venta POS</th>
                            <th className="py-2.5 px-3 font-semibold text-right">Abono Banco</th>
                            <th className="py-2.5 px-3 font-semibold text-right">Diferencia</th>
                            <th className="py-2.5 pl-3 font-semibold">Estado</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#0B2B4C]/8">
                          {filteredReconRows.map((row) => {
                            const diff = Number((row.posAmount - row.bankDeposit).toFixed(2));
                            return (
                              <tr key={row.id} className="hover:bg-[#F2F7FB]/70">
                                <td className="py-3 pr-4 font-medium text-[#08243E]">
                                  {row.channel}
                                  <span className="block text-[11px] text-[#475569] font-mono">
                                    {row.date}
                                  </span>
                                </td>
                                <td className="py-3 px-3 text-[#334155]">{row.bank}</td>
                                <td className="py-3 px-3 text-right font-mono tabular-nums text-[#08243E]">
                                  {formatPenCurrency(row.posAmount, true)}
                                </td>
                                <td className="py-3 px-3 text-right font-mono tabular-nums text-[#334155]">
                                  {formatPenCurrency(row.bankDeposit, true)}
                                </td>
                                <td className="py-3 px-3 text-right font-mono font-semibold tabular-nums text-[#0B2B4C]">
                                  {diff === 0 ? 'S/ 0.00' : formatPenCurrency(diff, true)}
                                </td>
                                <td className="py-3 pl-3 whitespace-nowrap">
                                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#08243E]">
                                    {row.status === 'Conciliado' && (
                                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0B2B4C] shrink-0" aria-hidden="true" />
                                    )}
                                    {row.status === 'En tránsito' && (
                                      <Clock className="w-3.5 h-3.5 text-[#1E6B9E] shrink-0" aria-hidden="true" />
                                    )}
                                    {row.status === 'Observado' && (
                                      <AlertTriangle className="w-3.5 h-3.5 text-[#E5A924] shrink-0" aria-hidden="true" />
                                    )}
                                    {row.status}
                                  </span>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </motion.div>
                )}

                {/* VIEW 3: Horizontal Stacked Compliance Progress Chart + SUNAT Ledger */}
                {activeView === 'sunat' && (
                  <motion.div
                    key="sunat"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24 }}
                    className="space-y-6"
                  >
                    {/* Horizontal Progress Bars Chart (distinct visual type from bars+line and donut) */}
                    <div className="pb-5 border-b border-[#0B2B4C]/10">
                      <div className="flex items-center justify-between gap-4 mb-3">
                        <p className="text-xs font-semibold text-[#08243E]">
                          Avance del ciclo de obligaciones SUNAT / Laborales
                        </p>
                        <p className="font-mono text-xs font-semibold text-[#1E6B9E] tabular-nums">
                          {sunatSummary.filedCount} de {sunatSummary.total} presentadas ({sunatSummary.compliancePct}%)
                        </p>
                      </div>

                      <div className="space-y-3" role="img" aria-label="Barras horizontales de avance de obligaciones SUNAT">
                        {sunatBars.map((bar) => (
                          <div key={bar.label} className="grid grid-cols-12 items-center gap-3 text-xs">
                            <span className="col-span-5 sm:col-span-4 text-[#334155] font-medium truncate">
                              {bar.label}
                            </span>
                            <div className="col-span-5 sm:col-span-6 h-2.5 rounded-full bg-[#0B2B4C]/[0.08] overflow-hidden">
                              <div
                                className="h-full rounded-full transition-all duration-300"
                                style={{ width: `${bar.pct}%`, backgroundColor: bar.color }}
                              />
                            </div>
                            <span className="col-span-2 text-right font-mono font-semibold text-[#08243E] tabular-nums">
                              {bar.count} ({bar.pct}%)
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs sm:text-sm">
                        <thead>
                          <tr className="border-b border-[#0B2B4C]/12 text-[#475569]">
                            <th className="py-2.5 pr-4 font-semibold">Obligación</th>
                            <th className="py-2.5 px-3 font-semibold">Periodo</th>
                            <th className="py-2.5 px-3 font-semibold">Vencimiento</th>
                            <th className="py-2.5 px-3 font-semibold">Constancia</th>
                            <th className="py-2.5 pl-3 font-semibold">Estado verificable</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#0B2B4C]/8">
                          {SUNAT_OBLIGATIONS.map((item) => (
                            <tr key={item.id} className="hover:bg-[#F2F7FB]/70">
                              <td className="py-3 pr-4">
                                <span className="font-medium text-[#08243E] block">{item.obligation}</span>
                                <span className="text-[11px] text-[#475569]">{item.channel}</span>
                              </td>
                              <td className="py-3 px-3 font-mono tabular-nums text-[#334155]">
                                {item.period}
                              </td>
                              <td className="py-3 px-3 font-mono tabular-nums text-[#334155]">
                                {item.dueDate}
                              </td>
                              <td className="py-3 px-3 font-mono font-semibold tabular-nums text-[#1E6B9E]">
                                {item.receiptCode}
                              </td>
                              <td className="py-3 pl-3 whitespace-nowrap">
                                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#08243E]">
                                  {item.status === 'Presentado con constancia' ? (
                                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0B2B4C] shrink-0" aria-hidden="true" />
                                  ) : item.status === 'En revisión preliminar' ? (
                                    <Clock className="w-3.5 h-3.5 text-[#1E6B9E] shrink-0" aria-hidden="true" />
                                  ) : (
                                    <Clock className="w-3.5 h-3.5 text-[#E5A924] shrink-0" aria-hidden="true" />
                                  )}
                                  {item.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Complementary Card: Sistema de Facturación ATLOB (3 cols, light surface) */}
          <aside className="lg:col-span-3 rounded-xl border border-[#0B2B4C]/12 bg-white p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <Layers className="w-5 h-5 text-[#1E6B9E]" aria-hidden="true" />
                <span className="inline-block px-2.5 py-1 rounded text-[11px] font-bold tracking-wide bg-[#E5A924] text-[#08243E] whitespace-nowrap">
                  En desarrollo
                </span>
              </div>

              <h2 className="mt-5 text-xl font-bold tracking-tight text-[#08243E]">
                Sistema de Facturación ATLOB
              </h2>

              <p className="mt-2 text-xs font-mono font-semibold text-[#1E6B9E]">
                Sujeto a validación y disponibilidad
              </p>

              <p className="mt-4 text-sm text-[#334155] leading-relaxed">
                Iniciativa tecnológica orientada a integrar la emisión de comprobantes electrónicos con el control contable mensual, sin comprometer la independencia de tu operación actual.
              </p>

              <div className="mt-6 pt-5 border-t border-[#0B2B4C]/10 space-y-2.5 text-xs text-[#475569]">
                <p>· Diseño modular sobre flujos SUNAT</p>
                <p>· Implementación sujeta a proyecto y validación técnica</p>
                <p>· Disponible progresivamente para clientes con diagnóstico previo</p>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-[#0B2B4C]/10">
              <button
                type="button"
                onClick={onRequestProjectQuote}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#0B2B4C] text-white text-xs sm:text-sm font-semibold hover:bg-[#123A5E] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Consultar proyecto de tablero</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
