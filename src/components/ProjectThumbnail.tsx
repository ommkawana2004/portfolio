import { type ProjectItem } from '../data/portfolioData';

export function ProjectThumbnail({
  variant,
  title,
}: {
  variant: ProjectItem['thumbnailVariant'];
  title: string;
}) {
  return (
    <div
      aria-label={`${title} visual preview`}
      className="relative h-44 w-full overflow-hidden rounded-2xl border border-cyan-500/20 bg-[#0B1120] p-4"
    >
      <div className="bg-data-grid absolute inset-0 opacity-40" />

      {variant === 'sales' && (
        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-mono text-cyan-300">
            <span>SALES_TREND.PY</span>
            <span className="rounded bg-cyan-500/20 px-1.5 py-0.5">TEMPLATE</span>
          </div>
          <svg viewBox="0 0 260 90" className="h-24 w-full" fill="none">
            <path
              d="M10 74 L48 56 L86 62 L124 38 L162 44 L200 22 L248 12"
              stroke="#22d3ee"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M10 74 L48 56 L86 62 L124 38 L162 44 L200 22 L248 12 L248 86 L10 86 Z"
              fill="url(#salesFill)"
            />
            <defs>
              <linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="90" gradientUnits="userSpaceOnUse">
                <stop stopColor="#22d3ee" stopOpacity="0.35" />
                <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
          <div className="flex gap-2">
            <span className="h-1.5 w-14 rounded-full bg-cyan-400/70" />
            <span className="h-1.5 w-10 rounded-full bg-blue-500/50" />
          </div>
        </div>
      )}

      {variant === 'segmentation' && (
        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-mono text-purple-300">
            <span>RFM_CLUSTERS.IPYNB</span>
            <span className="rounded bg-purple-500/20 px-1.5 py-0.5">TEMPLATE</span>
          </div>
          <div className="flex items-center justify-around py-2">
            <svg viewBox="0 0 110 90" className="h-24 w-28">
              <circle cx="32" cy="54" r="14" fill="#22d3ee" fillOpacity="0.45" stroke="#22d3ee" strokeWidth="1.5" />
              <circle cx="62" cy="34" r="19" fill="#a855f7" fillOpacity="0.45" stroke="#a855f7" strokeWidth="1.5" />
              <circle cx="84" cy="60" r="11" fill="#3b82f6" fillOpacity="0.5" stroke="#3b82f6" strokeWidth="1.5" />
            </svg>
            <div className="space-y-2 text-[10px] font-mono text-slate-300">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-purple-400" />
                Champions
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-cyan-400" />
                Loyal
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-blue-400" />
                At-Risk
              </div>
            </div>
          </div>
        </div>
      )}

      {variant === 'financial' && (
        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-mono text-emerald-300">
            <span>FINANCE_KPI.PBIX</span>
            <span className="rounded bg-emerald-500/20 px-1.5 py-0.5">TEMPLATE</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {['INFLOW', 'OUTFLOW', 'SAVINGS'].map((lbl, idx) => (
              <div
                key={lbl}
                className="rounded-lg border border-slate-700/80 bg-slate-900/80 p-2"
              >
                <p className="font-mono text-[9px] text-slate-400">{lbl}</p>
                <div
                  className={`mt-1.5 h-2 rounded-full ${
                    idx === 0
                      ? 'w-11/12 bg-emerald-400'
                      : idx === 1
                        ? 'w-7/12 bg-amber-400'
                        : 'w-9/12 bg-cyan-400'
                  }`}
                />
              </div>
            ))}
          </div>
          <div className="flex h-12 items-end gap-2">
            {[45, 70, 58, 86, 64, 92, 78, 96].map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className={`flex-1 rounded-t ${
                  i % 2 === 0 ? 'bg-emerald-400/75' : 'bg-cyan-400/60'
                }`}
              />
            ))}
          </div>
        </div>
      )}

      {variant === 'cleaning' && (
        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-mono text-amber-300">
            <span>DATA_AUDIT.PY</span>
            <span className="rounded bg-amber-500/20 px-1.5 py-0.5">TEMPLATE</span>
          </div>
          <div className="grid grid-cols-2 gap-3 my-auto">
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-2.5">
              <p className="font-mono text-[9px] text-rose-300">BEFORE (RAW)</p>
              <div className="mt-2 space-y-1.5">
                <div className="h-1.5 w-full rounded bg-rose-400/40" />
                <div className="h-1.5 w-2/3 rounded bg-rose-400/60" />
                <div className="h-1.5 w-4/5 rounded bg-rose-400/30" />
              </div>
            </div>
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-2.5">
              <p className="font-mono text-[9px] text-emerald-300">AFTER (CLEAN)</p>
              <div className="mt-2 space-y-1.5">
                <div className="h-1.5 w-full rounded bg-emerald-400/80" />
                <div className="h-1.5 w-full rounded bg-emerald-400/80" />
                <div className="h-1.5 w-full rounded bg-emerald-400/80" />
              </div>
            </div>
          </div>
          <span className="font-mono text-[10px] text-slate-400">
            Nulls • Duplicates • Outliers • Types
          </span>
        </div>
      )}

      {variant === 'bi' && (
        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-mono text-blue-300">
            <span>STAR_SCHEMA.SQL</span>
            <span className="rounded bg-blue-500/20 px-1.5 py-0.5">TEMPLATE</span>
          </div>
          <div className="flex items-center justify-between gap-2 my-auto">
            <div className="space-y-1.5">
              <div className="rounded border border-cyan-500/40 bg-cyan-500/15 px-2 py-1 font-mono text-[9px] text-cyan-200">
                Dim_Date
              </div>
              <div className="rounded border border-cyan-500/40 bg-cyan-500/15 px-2 py-1 font-mono text-[9px] text-cyan-200">
                Dim_Product
              </div>
            </div>
            <div className="h-0.5 flex-1 bg-gradient-to-r from-cyan-400 to-purple-400" />
            <div className="rounded-lg border border-purple-400/60 bg-purple-500/20 px-3 py-2 font-mono text-[10px] font-semibold text-purple-200">
              Fact_Sales
            </div>
            <div className="h-0.5 flex-1 bg-gradient-to-r from-purple-400 to-blue-400" />
            <div className="rounded border border-blue-500/40 bg-blue-500/15 px-2 py-1 font-mono text-[9px] text-blue-200">
              DAX KPIs
            </div>
          </div>
          <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
            <span>1:* Relationships</span>
            <span>Power BI Model</span>
          </div>
        </div>
      )}
    </div>
  );
}
