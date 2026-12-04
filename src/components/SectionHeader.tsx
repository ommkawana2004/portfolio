import { motion, useReducedMotion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  highlight,
  description,
}: SectionHeaderProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45 }}
      className="mx-auto mb-12 max-w-3xl text-center"
    >
      <span className="font-mono inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-medium tracking-wider text-cyan-600 uppercase dark:text-cyan-300">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
        {eyebrow}
      </span>
      <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-[2.65rem]">
        {title}{' '}
        {highlight && <span className="text-gradient-neon">{highlight}</span>}
      </h2>
      {description && (
        <p className="mt-3.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
          {description}
        </p>
      )}
    </motion.div>
  );
}
