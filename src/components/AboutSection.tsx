import { motion, useReducedMotion } from 'framer-motion';
import {
  Compass,
  GraduationCap,
  MapPin,
  Target,
  UserCheck,
} from 'lucide-react';
import {
  FEATURED_PROJECTS,
  INITIAL_SKILL_CATEGORIES,
  LEARNING_JOURNEY,
  PORTFOLIO_CONFIG,
} from '../data/portfolioData';
import { AnimatedCounter } from './AnimatedCounter';
import { SectionHeader } from './SectionHeader';

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  const totalSkillsCount = INITIAL_SKILL_CATEGORIES.reduce(
    (sum, cat) => sum + cat.skills.length,
    0,
  );

  // Strictly factual counts derived from portfolio configuration — no fabricated stats
  const portfolioStats = [
    {
      label: 'Skill Domains Covered',
      value: INITIAL_SKILL_CATEGORIES.length,
      suffix: '',
      note: 'SQL, Python, Excel, Stats, BI, DE & AI',
    },
    {
      label: 'Tools & Analytical Topics',
      value: totalSkillsCount,
      suffix: '+',
      note: 'Tracked in interactive skills matrix',
    },
    {
      label: 'Project Templates',
      value: FEATURED_PROJECTS.length,
      suffix: '',
      note: 'Core Data & BI case study templates',
    },
    {
      label: 'Learning Milestones',
      value: LEARNING_JOURNEY.length,
      suffix: '',
      note: 'Structured analytics growth roadmap',
    },
  ];

  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Analytical Mindset,"
          highlight="Data-Driven Purpose"
          description="Focused on turning complex datasets into clear narratives, clean models, and smarter decisions."
        />

        {/* Factual Animated Counters */}
        <div className="mb-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {portfolioStats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="glass-card rounded-2xl p-5 transition hover:-translate-y-1 hover:border-cyan-400/40"
            >
              <div className="font-display text-3xl font-bold text-gradient-neon sm:text-4xl">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-white">
                {stat.label}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {stat.note}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Narrative + Education */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col gap-6 lg:col-span-7"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-8">
              <div className="mb-4 flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-500">
                  <UserCheck className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    Who I Am
                  </h3>
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {PORTFOLIO_CONFIG.personal.role} • Age {PORTFOLIO_CONFIG.personal.age}
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                {PORTFOLIO_CONFIG.about.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200/70 pt-5 dark:border-slate-700/60">
                <a
                  href="#journey"
                  className="inline-flex items-center gap-2 rounded-xl bg-cyan-500/10 px-4 py-2 text-xs font-semibold text-cyan-700 transition hover:bg-cyan-500/20 dark:text-cyan-300"
                >
                  Explore Interactive Learning Timeline →
                </a>
                <a
                  href="#analytics-lab"
                  className="inline-flex items-center gap-2 rounded-xl bg-purple-500/10 px-4 py-2 text-xs font-semibold text-purple-700 transition hover:bg-purple-500/20 dark:text-purple-300"
                >
                  Open Analytics Lab →
                </a>
              </div>
            </div>

            {/* Education Card */}
            <div className="glass-card rounded-3xl p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-blue-500 dark:text-cyan-300">
                    <GraduationCap className="h-6 w-6" />
                  </span>
                  <div>
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                      Education
                    </span>
                    <h3 className="font-display mt-0.5 text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
                      {PORTFOLIO_CONFIG.about.education.institution}
                    </h3>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <MapPin className="h-3.5 w-3.5 text-purple-400" />
                      {PORTFOLIO_CONFIG.about.education.location}
                    </p>
                  </div>
                </div>
                <span className="font-mono rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-[11px] text-blue-600 dark:text-blue-300">
                  Student &amp; Learner
                </span>
              </div>
              <p className="mt-4 rounded-xl border border-dashed border-slate-300/80 bg-slate-100/60 px-4 py-2.5 font-mono text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-400">
                Program / Graduation Year: {PORTFOLIO_CONFIG.about.education.degreePlaceholder}
              </p>
            </div>
          </motion.div>

          {/* Right: Interests & Career Goals */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            {/* Professional Interests */}
            <div className="glass-card rounded-3xl p-6 sm:p-7">
              <div className="mb-4 flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-500">
                  <Compass className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Professional Interests
                </h3>
              </div>
              <ul className="space-y-2.5">
                {PORTFOLIO_CONFIG.about.interests.map((interest) => (
                  <li
                    key={interest}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-200/70 bg-white/50 px-3.5 py-2.5 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-900/45 dark:text-slate-300"
                  >
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-cyan-400" />
                    <span>{interest}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Career Goals */}
            <div className="glass-card rounded-3xl p-6 sm:p-7">
              <div className="mb-4 flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/15 text-purple-500">
                  <Target className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Career Goals
                </h3>
              </div>
              <ul className="space-y-3">
                {PORTFOLIO_CONFIG.about.careerGoals.map((goal, idx) => (
                  <li
                    key={goal}
                    className="flex items-start gap-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                  >
                    <span className="font-mono mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-purple-500/15 text-xs font-semibold text-purple-500 dark:text-purple-300">
                      0{idx + 1}
                    </span>
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
