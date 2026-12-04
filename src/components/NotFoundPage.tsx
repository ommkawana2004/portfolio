import { motion } from 'framer-motion';
import { AlertTriangle, ArrowLeft, BarChart3 } from 'lucide-react';

export function NotFoundPage({
  pathname,
  onReturnHome,
}: {
  pathname: string;
  onReturnHome: () => void;
}) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      className="relative z-10 flex min-h-[75vh] items-center justify-center px-4 py-20"
    >
      <div className="glass-card max-w-lg rounded-3xl p-8 text-center shadow-2xl sm:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-purple-500/35 bg-purple-500/15 text-purple-400">
          <AlertTriangle className="h-8 w-8" />
        </div>

        <p className="font-mono mt-5 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-500 dark:text-cyan-400">
          Error 404 • Data Anomaly Detected
        </p>

        <h1 className="font-display mt-2 text-5xl font-bold text-gradient-neon">
          404
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          The route <code className="rounded bg-slate-200 px-1.5 py-0.5 text-xs dark:bg-slate-800">{pathname}</code> does not exist in this analytics workspace.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onReturnHome}
            className="glow-cyan inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5"
          >
            <ArrowLeft className="h-4 w-4" />
            Return to Portfolio
          </button>
          <a
            href="#analytics-lab"
            onClick={onReturnHome}
            className="glass-card inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100"
          >
            <BarChart3 className="h-4 w-4 text-cyan-400" />
            Analytics Lab
          </a>
        </div>
      </div>
    </motion.main>
  );
}
