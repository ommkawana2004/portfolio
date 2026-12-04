import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const BAR_HEIGHTS = [38, 68, 52, 92, 74, 100, 62];

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const shouldReduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) {
      onComplete();
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 65);

    const timeout = setTimeout(onComplete, 850);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [onComplete, shouldReduceMotion]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.4, ease: 'easeOut' } }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#080B14] px-6 text-slate-100"
      aria-label="Loading portfolio"
    >
      <div className="bg-data-grid absolute inset-0 opacity-60" />

      <div className="relative z-10 flex flex-col items-center gap-6 text-center">
        <div className="flex h-20 items-end gap-2 rounded-2xl border border-cyan-500/20 bg-slate-900/70 px-6 py-4 backdrop-blur-xl">
          {BAR_HEIGHTS.map((height, idx) => (
            <motion.span
              key={idx}
              initial={{ height: '18%' }}
              animate={{ height: [`22%`, `${height}%`, `32%`, `${height}%`] }}
              transition={{
                duration: 0.9,
                repeat: Infinity,
                delay: idx * 0.08,
                ease: 'easeInOut',
              }}
              className="w-2.5 rounded-t-full bg-gradient-to-t from-blue-500 via-cyan-400 to-purple-400 shadow-[0_0_12px_rgba(34,211,238,0.5)]"
            />
          ))}
        </div>

        <div className="space-y-1.5">
          <p className="font-mono text-xs tracking-[0.25em] text-cyan-400 uppercase">
            Initializing Analytics Workspace
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-white">
            Om Makwana
          </h2>
          <p className="text-xs text-slate-400">
            Turning Raw Data into Smart Decisions.
          </p>
        </div>

        <div className="w-56 overflow-hidden rounded-full bg-slate-800/80 p-0.5">
          <motion.div
            className="h-1.5 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>

        <button
          type="button"
          onClick={onComplete}
          className="font-mono text-[11px] text-slate-400 underline-offset-4 hover:text-cyan-300 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded px-2 py-1"
        >
          Skip Intro →
        </button>
      </div>
    </motion.div>
  );
}
