import { motion, useReducedMotion } from 'framer-motion';
import {
  Bot,
  DatabaseZap,
  FileBarChart2,
  FileSpreadsheet,
  LineChart,
  PieChart,
  SearchCode,
  Sparkles,
} from 'lucide-react';
import { SERVICES_CAPABILITIES } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const SERVICE_ICONS = {
  Sparkles,
  SearchCode,
  FileSpreadsheet,
  DatabaseZap,
  PieChart,
  FileBarChart2,
  LineChart,
  Bot,
};

export function ServicesSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="services" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Capabilities & Services"
          title="What I Can"
          highlight="Deliver With Data"
          description="Core analytical capabilities I am equipped to perform for teams, academic research, and business decision-makers."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES_CAPABILITIES.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.iconName];
            return (
              <motion.div
                key={service.id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                whileHover={shouldReduceMotion ? undefined : { y: -5 }}
                className="glass-card group flex flex-col justify-between rounded-3xl p-6 transition hover:border-cyan-400/50 hover:shadow-lg hover:shadow-cyan-500/10"
              >
                <div>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/20 via-blue-500/20 to-purple-500/20 text-cyan-600 transition group-hover:scale-110 dark:text-cyan-300">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
                    {service.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-200/70 pt-3.5 dark:border-slate-800">
                  {service.tools.map((tool) => (
                    <span
                      key={tool}
                      className="font-mono rounded-lg bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-700 dark:bg-slate-900 dark:text-cyan-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
