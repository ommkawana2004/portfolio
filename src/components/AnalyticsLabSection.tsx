import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Area,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Activity, AlertTriangle, BarChart3, PieChart as PieIcon, TrendingUp } from 'lucide-react';
import {
  DEMO_CATEGORY_REVENUE,
  DEMO_CUSTOMER_SEGMENTS,
  DEMO_MONTHLY_PERFORMANCE,
} from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

type QuarterFilter = 'All' | 'Q1' | 'Q2' | 'Q3' | 'Q4';

const QUARTERS: QuarterFilter[] = ['All', 'Q1', 'Q2', 'Q3', 'Q4'];

export function AnalyticsLabSection() {
  const shouldReduceMotion = useReducedMotion();
  const [quarter, setQuarter] = useState<QuarterFilter>('All');

  const filteredMonthly = useMemo(() => {
    if (quarter === 'All') return DEMO_MONTHLY_PERFORMANCE;
    return DEMO_MONTHLY_PERFORMANCE.filter((d) => d.quarter === quarter);
  }, [quarter]);

  const kpis = useMemo(() => {
    const totalSales = filteredMonthly.reduce((s, d) => s + d.sales, 0);
    const totalProfit = filteredMonthly.reduce((s, d) => s + d.profit, 0);
    const totalOrders = filteredMonthly.reduce((s, d) => s + d.orders, 0);
    const margin = totalSales > 0 ? ((totalProfit / totalSales) * 100).toFixed(1) : '0.0';
    return { totalSales, totalProfit, totalOrders, margin };
  }, [filteredMonthly]);

  const formatCurrency = (val: number) =>
    `$${(val / 1000).toFixed(1)}k`;

  const tooltipStyle = {
    backgroundColor: 'rgba(11, 17, 32, 0.94)',
    border: '1px solid rgba(34, 211, 238, 0.35)',
    borderRadius: '12px',
    color: '#f1f5f9',
    fontSize: '12px',
  };

  return (
    <section id="analytics-lab" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Data Visualization Showcase"
          title="Interactive"
          highlight="Analytics Laboratory"
          description="Explore live interactive charts with hover tooltips, quarter slicing, and responsive animations."
        />

        {/* Clear Sample Data Banner */}
        <div className="mb-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-amber-500/35 bg-amber-500/10 px-5 py-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-300">
                Sample Demo Data — Demonstration Only
              </p>
              <p className="mt-0.5 text-xs text-slate-700 dark:text-slate-300">
                All figures below are simulated demonstration metrics created to showcase interactive Recharts dashboard capabilities, not real client results.
              </p>
            </div>
          </div>

          {/* Quarter Slicer */}
          <div
            role="group"
            aria-label="Filter demo charts by quarter"
            className="flex flex-wrap items-center gap-1.5"
          >
            {QUARTERS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => setQuarter(q)}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  quarter === q
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow'
                    : 'border border-slate-300/70 bg-white/70 text-slate-700 hover:border-cyan-400 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300'
                }`}
              >
                {q === 'All' ? 'Full Year' : q}
              </button>
            ))}
          </div>
        </div>

        {/* Demo KPI Strip */}
        <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            {
              label: 'Demo Sales Volume',
              value: `$${kpis.totalSales.toLocaleString()}`,
              tag: 'SAMPLE',
            },
            {
              label: 'Demo Net Profit',
              value: `$${kpis.totalProfit.toLocaleString()}`,
              tag: 'SAMPLE',
            },
            {
              label: 'Demo Profit Margin',
              value: `${kpis.margin}%`,
              tag: 'SAMPLE',
            },
            {
              label: 'Demo Order Count',
              value: kpis.totalOrders.toLocaleString(),
              tag: 'SAMPLE',
            },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="glass-card rounded-2xl p-4 sm:p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {kpi.label}
                </span>
                <span className="font-mono rounded bg-cyan-500/15 px-1.5 py-0.5 text-[10px] text-cyan-600 dark:text-cyan-300">
                  {kpi.tag}
                </span>
              </div>
              <p className="font-display mt-2 text-2xl font-bold text-slate-900 dark:text-white">
                {kpi.value}
              </p>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* 1. Sales Trend Line Chart */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            className="glass-card rounded-3xl p-5 sm:p-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-cyan-400" />
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    Sales Trend vs. Target
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Line Chart • Sample Monthly Trajectory
                  </p>
                </div>
              </div>
              <span className="font-mono rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 text-[10px] text-cyan-600 dark:text-cyan-300">
                DEMO DATA
              </span>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={filteredMonthly}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.16)" />
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickFormatter={formatCurrency} />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(value: number) => [`$${value.toLocaleString()}`, '']}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Line
                    type="monotone"
                    dataKey="sales"
                    name="Demo Sales"
                    stroke="#22d3ee"
                    strokeWidth={3}
                    dot={{ r: 4, fill: '#22d3ee' }}
                    activeDot={{ r: 6 }}
                    isAnimationActive={!shouldReduceMotion}
                  />
                  <Line
                    type="monotone"
                    dataKey="target"
                    name="Demo Target"
                    stroke="#a855f7"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={false}
                    isAnimationActive={!shouldReduceMotion}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* 2. Revenue Bar Chart */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            className="glass-card rounded-3xl p-5 sm:p-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-blue-400" />
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    Revenue by Service Line
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Bar Chart • Sample Category Breakdown
                  </p>
                </div>
              </div>
              <span className="font-mono rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 text-[10px] text-cyan-600 dark:text-cyan-300">
                DEMO DATA
              </span>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={DEMO_CATEGORY_REVENUE}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.16)" />
                  <XAxis dataKey="category" stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickFormatter={formatCurrency} />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(value: number) => [`$${value.toLocaleString()}`, '']}
                  />
                  <Bar
                    dataKey="revenue"
                    name="Demo Revenue"
                    radius={[10, 10, 0, 0]}
                    isAnimationActive={!shouldReduceMotion}
                  >
                    {DEMO_CATEGORY_REVENUE.map((_, index) => (
                      <Cell
                        key={index}
                        fill={['#22d3ee', '#3b82f6', '#6366f1', '#a855f7'][index % 4]}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* 3. Customer Segmentation Pie Chart */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            className="glass-card rounded-3xl p-5 sm:p-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <PieIcon className="h-5 w-5 text-purple-400" />
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    Customer Segmentation (RFM)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Pie Chart • Sample Cohort Distribution (%)
                  </p>
                </div>
              </div>
              <span className="font-mono rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 text-[10px] text-cyan-600 dark:text-cyan-300">
                DEMO DATA
              </span>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={DEMO_CUSTOMER_SEGMENTS}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={56}
                    outerRadius={92}
                    paddingAngle={4}
                    isAnimationActive={!shouldReduceMotion}
                  >
                    {DEMO_CUSTOMER_SEGMENTS.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(value: number) => [`${value}% (Demo)`, 'Share']}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* 4. Profit Comparison Chart */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            className="glass-card rounded-3xl p-5 sm:p-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-emerald-400" />
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    Profit vs. Operating Cost Comparison
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Grouped Bar Chart • Sample Category Margins
                  </p>
                </div>
              </div>
              <span className="font-mono rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 text-[10px] text-cyan-600 dark:text-cyan-300">
                DEMO DATA
              </span>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={DEMO_CATEGORY_REVENUE}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.16)" />
                  <XAxis dataKey="category" stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickFormatter={formatCurrency} />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(value: number) => [`$${value.toLocaleString()}`, '']}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar
                    dataKey="cost"
                    name="Demo Cost"
                    fill="#64748b"
                    radius={[6, 6, 0, 0]}
                    isAnimationActive={!shouldReduceMotion}
                  />
                  <Bar
                    dataKey="profit"
                    name="Demo Profit"
                    fill="#10b981"
                    radius={[6, 6, 0, 0]}
                    isAnimationActive={!shouldReduceMotion}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* 5. Monthly Performance Dashboard (Full-width Composed Chart) */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            className="glass-card rounded-3xl p-5 sm:p-6 lg:col-span-2"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Monthly Performance Dashboard (Sales, Profit &amp; Orders)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Combined Area + Bar + Line Telemetry • Filtered by {quarter === 'All' ? 'Full Year' : quarter}
                </p>
              </div>
              <span className="font-mono rounded-full border border-purple-500/35 bg-purple-500/15 px-3 py-1 text-[10px] font-semibold text-purple-600 dark:text-purple-300">
                INTERACTIVE SAMPLE DASHBOARD
              </span>
            </div>

            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={filteredMonthly}>
                  <defs>
                    <linearGradient id="areaSalesGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#22d3ee" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.16)" />
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                  <YAxis
                    yAxisId="left"
                    stroke="#94a3b8"
                    fontSize={12}
                    tickFormatter={formatCurrency}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    stroke="#a855f7"
                    fontSize={12}
                  />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Area
                    yAxisId="left"
                    type="monotone"
                    dataKey="sales"
                    name="Demo Sales ($)"
                    stroke="#22d3ee"
                    fill="url(#areaSalesGrad)"
                    strokeWidth={2.5}
                    isAnimationActive={!shouldReduceMotion}
                  />
                  <Bar
                    yAxisId="left"
                    dataKey="profit"
                    name="Demo Profit ($)"
                    barSize={20}
                    fill="#3b82f6"
                    radius={[6, 6, 0, 0]}
                    isAnimationActive={!shouldReduceMotion}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="orders"
                    name="Demo Orders"
                    stroke="#a855f7"
                    strokeWidth={2.5}
                    dot={{ r: 3.5 }}
                    isAnimationActive={!shouldReduceMotion}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
