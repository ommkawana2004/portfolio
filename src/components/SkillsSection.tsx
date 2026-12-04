import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  BarChart3,
  ChevronDown,
  Code2,
  Database,
  Edit3,
  GitBranch,
  RotateCcw,
  Search,
  Sigma,
  Sparkles,
  Table2,
  Terminal,
  Workflow,
} from 'lucide-react';
import {
  DEV_TOOLS,
  INITIAL_SKILL_CATEGORIES,
  SKILL_LEVEL_META,
  type SkillCategory,
  type SkillLevel,
} from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const CATEGORY_ICONS = {
  Database,
  Code2,
  Table2,
  Sigma,
  BarChart3,
  Workflow,
  Sparkles,
};

const SKILL_LEVELS: SkillLevel[] = [
  'Core Focus',
  'Practicing',
  'Learning',
  'Exploring',
];

const STORAGE_KEY = 'om-portfolio-skill-levels-v1';

export function SkillsSection() {
  const shouldReduceMotion = useReducedMotion();
  const [searchQuery, setSearchQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<SkillLevel | 'All'>('All');
  const [editMode, setEditMode] = useState(false);
  const [expandedIds, setExpandedIds] = useState<string[]>(
    INITIAL_SKILL_CATEGORIES.map((c) => c.id),
  );
  const [customLevels, setCustomLevels] = useState<Record<string, SkillLevel>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setCustomLevels(JSON.parse(saved) as Record<string, SkillLevel>);
      }
    } catch {
      // ignore storage access issues
    }
  }, []);

  const updateSkillLevel = (skillId: string, newLevel: SkillLevel) => {
    setCustomLevels((prev) => {
      const next = { ...prev, [skillId]: newLevel };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage access issues
      }
      return next;
    });
  };

  const resetLevels = () => {
    setCustomLevels({});
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const categories: SkillCategory[] = useMemo(() => {
    return INITIAL_SKILL_CATEGORIES.map((cat) => ({
      ...cat,
      skills: cat.skills.map((skill) => ({
        ...skill,
        level: customLevels[skill.id] ?? skill.level,
      })),
    }));
  }, [customLevels]);

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return categories
      .map((cat) => ({
        ...cat,
        skills: cat.skills.filter((skill) => {
          const matchesQuery =
            !q ||
            skill.name.toLowerCase().includes(q) ||
            cat.title.toLowerCase().includes(q);
          const matchesLevel =
            levelFilter === 'All' || skill.level === levelFilter;
          return matchesQuery && matchesLevel;
        }),
      }))
      .filter((cat) => cat.skills.length > 0);
  }, [categories, levelFilter, searchQuery]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const expandAll = () => setExpandedIds(INITIAL_SKILL_CATEGORIES.map((c) => c.id));
  const collapseAll = () => setExpandedIds([]);

  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Skills Dashboard"
          title="Full-Stack Analytics"
          highlight="Skill Matrix"
          description="Expandable categories with editable focus stages—no fabricated percentages. Toggle Customize Levels to adjust any skill stage directly."
        />

        {/* Controls Bar */}
        <div className="glass-card mb-8 flex flex-col gap-4 rounded-2xl p-4 sm:p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            {/* Search */}
            <div className="relative flex-1 lg:max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search skills (e.g., DAX, Pandas, CTEs)..."
                aria-label="Search technical skills"
                className="w-full rounded-xl border border-slate-200 bg-white/80 py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder-slate-400 transition focus:border-cyan-400 focus:outline-none dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-100"
              />
            </div>

            {/* Level Filter + Controls */}
            <div className="flex flex-wrap items-center gap-2">
              {(['All', ...SKILL_LEVELS] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevelFilter(lvl)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    levelFilter === lvl
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-sm'
                      : 'border border-slate-200 bg-white/60 text-slate-600 hover:border-cyan-400/50 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 pt-3 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={expandAll}
                className="rounded-lg px-2.5 py-1 font-mono text-xs text-slate-600 hover:bg-slate-200/60 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Expand All
              </button>
              <button
                type="button"
                onClick={collapseAll}
                className="rounded-lg px-2.5 py-1 font-mono text-xs text-slate-600 hover:bg-slate-200/60 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Collapse All
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setEditMode((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                  editMode
                    ? 'border-purple-500/60 bg-purple-500/15 text-purple-600 dark:text-purple-300'
                    : 'border-slate-200 bg-white/70 text-slate-700 hover:border-cyan-400/50 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-200'
                }`}
              >
                <Edit3 className="h-3.5 w-3.5" />
                {editMode ? 'Done Editing Levels' : 'Customize Skill Levels'}
              </button>
              {Object.keys(customLevels).length > 0 && (
                <button
                  type="button"
                  onClick={resetLevels}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Expandable Skill Category Cards */}
        {filteredCategories.length === 0 ? (
          <div className="glass-card rounded-2xl p-10 text-center">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No skills match &ldquo;{searchQuery}&rdquo;. Try clearing the search or filter.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {filteredCategories.map((category, idx) => {
              const Icon = CATEGORY_ICONS[category.iconName];
              const isExpanded = expandedIds.includes(category.id);

              return (
                <motion.div
                  key={category.id}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                  className="glass-card overflow-hidden rounded-3xl transition hover:border-cyan-400/40"
                >
                  <button
                    type="button"
                    onClick={() => toggleExpand(category.id)}
                    aria-expanded={isExpanded}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left transition hover:bg-slate-100/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:hover:bg-slate-800/30 sm:p-6"
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/20 via-blue-500/20 to-purple-500/20 text-cyan-600 dark:text-cyan-300">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                            {category.title}
                          </h3>
                          <span className="font-mono rounded-full bg-slate-200/80 px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                            {category.skills.length}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                          {category.subtitle}
                        </p>
                      </div>
                    </div>

                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180 text-cyan-400' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden border-t border-slate-200/70 dark:border-slate-800/80"
                      >
                        <div className="space-y-3 p-5 sm:p-6">
                          {category.skills.map((skill) => {
                            const meta = SKILL_LEVEL_META[skill.level];
                            return (
                              <div
                                key={skill.id}
                                className="rounded-xl border border-slate-200/70 bg-white/55 px-3.5 py-2.5 transition hover:border-cyan-400/40 dark:border-slate-800/80 dark:bg-slate-900/50"
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <span className="text-sm font-medium text-slate-800 dark:text-slate-100">
                                    {skill.name}
                                  </span>

                                  <div className="flex items-center gap-2">
                                    {editMode ? (
                                      <select
                                        aria-label={`Select level for ${skill.name}`}
                                        value={skill.level}
                                        onChange={(e) =>
                                          updateSkillLevel(
                                            skill.id,
                                            e.target.value as SkillLevel,
                                          )
                                        }
                                        className="rounded-lg border border-purple-400/50 bg-slate-900 px-2 py-1 text-[11px] font-medium text-cyan-200 focus:outline-none"
                                      >
                                        {SKILL_LEVELS.map((lvl) => (
                                          <option key={lvl} value={lvl}>
                                            {lvl}
                                          </option>
                                        ))}
                                      </select>
                                    ) : (
                                      <span
                                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${meta.badgeClass}`}
                                      >
                                        {skill.level}
                                      </span>
                                    )}
                                  </div>
                                </div>

                                {/* Animated 4-segment indicator bar (non-percentage) */}
                                <div
                                  className="mt-2 grid grid-cols-4 gap-1.5"
                                  aria-hidden="true"
                                >
                                  {[1, 2, 3, 4].map((segment) => {
                                    const active = segment <= meta.bars;
                                    return (
                                      <motion.div
                                        key={segment}
                                        initial={
                                          shouldReduceMotion
                                            ? { scaleX: 1 }
                                            : { scaleX: 0 }
                                        }
                                        whileInView={{ scaleX: 1 }}
                                        viewport={{ once: true }}
                                        transition={{
                                          duration: 0.35,
                                          delay: segment * 0.05,
                                        }}
                                        style={{ transformOrigin: 'left' }}
                                        className={`h-1.5 rounded-full ${
                                          active
                                            ? `bg-gradient-to-r ${meta.barClass}`
                                            : 'bg-slate-200 dark:bg-slate-800'
                                        }`}
                                      />
                                    );
                                  })}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Developer Environment & Tools Strip */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="glass-card mt-8 rounded-3xl p-6 sm:p-7"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-500">
                <Terminal className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Development &amp; Notebook Ecosystem
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Daily environment tools for version control, notebooks, and coding
                </p>
              </div>
            </div>
            <span className="font-mono inline-flex items-center gap-1.5 text-xs text-cyan-600 dark:text-cyan-300">
              <GitBranch className="h-3.5 w-3.5" />
              Core Workflow Stack
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {DEV_TOOLS.map((tool) => (
              <div
                key={tool.name}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/70 bg-white/60 p-4 transition hover:-translate-y-0.5 hover:border-cyan-400/50 dark:border-slate-800 dark:bg-slate-900/55"
              >
                <span className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  {tool.name}
                </span>
                <span className="font-mono mt-1 text-[11px] text-slate-500 dark:text-cyan-300/80">
                  {tool.category}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
