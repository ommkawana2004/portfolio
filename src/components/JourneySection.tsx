import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, ChevronRight, Compass, Milestone } from 'lucide-react';
import { LEARNING_JOURNEY } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function JourneySection() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>(LEARNING_JOURNEY[0].id);

  return (
    <section id="journey" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="My Learning Journey"
          title="Structured Path From"
          highlight="Fundamentals to AI Analytics"
          description="Every milestone below is structured and editable in portfolioData.ts as I progress through new tools, datasets, and analytical challenges."
        />

        <div className="relative mx-auto max-w-5xl">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-5 w-0.5 bg-gradient-to-b from-cyan-400 via-blue-500 to-purple-500 md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-8">
            {LEARNING_JOURNEY.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              const isSelected = selectedId === item.id;

              return (
                <motion.div
                  key={item.id}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                  className={`relative flex items-start md:items-center ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  {/* Node Dot */}
                  <div className="absolute top-5 left-5 z-10 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full border-2 border-cyan-400 bg-[#080B14] text-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.5)] md:top-1/2 md:left-1/2 md:-translate-y-1/2">
                    <span className="h-2 w-2 rounded-full bg-cyan-400" />
                  </div>

                  {/* Milestone Card */}
                  <div
                    className={`ml-12 w-full md:ml-0 md:w-[45%] ${
                      isLeft ? 'md:pr-4' : 'md:pl-4'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      className={`glass-card w-full rounded-2xl p-5 text-left transition hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                        isSelected
                          ? 'border-cyan-400/60 shadow-lg shadow-cyan-500/10'
                          : 'hover:border-cyan-400/35'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                          <Milestone className="h-3.5 w-3.5" />
                          Stage {item.step}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                            item.status === 'Completed Foundation'
                              ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                              : item.status === 'Active Focus'
                                ? 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-300'
                                : 'bg-purple-500/15 text-purple-600 dark:text-purple-300'
                          }`}
                        >
                          {item.status === 'Completed Foundation' ? (
                            <CheckCircle2 className="h-3 w-3" />
                          ) : (
                            <Compass className="h-3 w-3" />
                          )}
                          {item.status}
                        </span>
                      </div>

                      <h3 className="font-display mt-2.5 flex items-center justify-between text-lg font-bold text-slate-900 dark:text-white">
                        <span>{item.title}</span>
                        <ChevronRight
                          className={`h-4 w-4 transition-transform ${
                            isSelected ? 'rotate-90 text-cyan-400' : 'text-slate-400'
                          }`}
                        />
                      </h3>

                      <p className="mt-1 text-xs font-medium text-blue-600 dark:text-blue-300">
                        {item.focusArea}
                      </p>

                      <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
                        {item.description}
                      </p>

                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {item.tools.map((tool) => (
                          <span
                            key={tool}
                            className="font-mono rounded-lg border border-slate-200/80 bg-white/60 px-2 py-0.5 text-[11px] text-slate-700 dark:border-slate-700/80 dark:bg-slate-900/60 dark:text-slate-300"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
