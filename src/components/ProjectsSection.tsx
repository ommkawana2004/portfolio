import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Eye, ExternalLink, Github, Sparkles } from 'lucide-react';
import { FEATURED_PROJECTS, type ProjectItem } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';
import { ProjectThumbnail } from './ProjectThumbnail';
import { SectionHeader } from './SectionHeader';

export function ProjectsSection() {
  const shouldReduceMotion = useReducedMotion();
  const [activeTech, setActiveTech] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const [noticeId, setNoticeId] = useState<string | null>(null);

  const techFilters = useMemo(() => {
    const set = new Set<string>();
    FEATURED_PROJECTS.forEach((p) => p.technologies.forEach((t) => set.add(t)));
    return ['All', ...Array.from(set)];
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeTech === 'All') return FEATURED_PROJECTS;
    return FEATURED_PROJECTS.filter((p) =>
      p.technologies.includes(activeTech),
    );
  }, [activeTech]);

  const handleDemoClick = (project: ProjectItem) => {
    if (project.liveDemoUrl) {
      window.open(project.liveDemoUrl, '_blank', 'noopener,noreferrer');
    } else {
      setNoticeId(`${project.id}-demo`);
      setSelectedProject(project);
    }
  };

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Projects"
          title="5 Analytics & BI"
          highlight="Project Templates"
          description="Structured, editable project blueprints covering sales, RFM segmentation, financial reporting, data cleaning, and Power BI modeling—ready for real datasets and GitHub links."
        />

        {/* Technology Filter */}
        <div
          role="group"
          aria-label="Filter projects by technology"
          className="mb-10 flex flex-wrap items-center justify-center gap-2"
        >
          {techFilters.map((tech) => (
            <button
              key={tech}
              type="button"
              onClick={() => setActiveTech(tech)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                activeTech === tech
                  ? 'bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white shadow-md shadow-cyan-500/20'
                  : 'glass-card text-slate-700 hover:border-cyan-400/50 dark:text-slate-300'
              }`}
            >
              {tech}
            </button>
          ))}
        </div>

        {/* 5 Project Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={shouldReduceMotion ? undefined : { y: -6 }}
              className="glass-card group flex flex-col justify-between rounded-3xl p-5 transition hover:border-cyan-400/50 hover:shadow-xl hover:shadow-cyan-500/10"
            >
              <div>
                <ProjectThumbnail
                  variant={project.thumbnailVariant}
                  title={project.title}
                />

                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                    #{project.number} • {project.shortTag}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-purple-500/30 bg-purple-500/10 px-2 py-0.5 font-mono text-[10px] text-purple-600 dark:text-purple-300">
                    <Sparkles className="h-2.5 w-2.5" />
                    Editable
                  </span>
                </div>

                <h3 className="font-display mt-2 text-xl font-bold text-slate-900 dark:text-white">
                  {project.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.description}
                </p>

                {/* Key insight preview */}
                <ul className="mt-3.5 space-y-1.5 border-t border-slate-200/70 pt-3 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
                  {project.keyInsights.slice(0, 2).map((insight) => (
                    <li key={insight} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <span>{insight}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech badges */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono rounded-lg border border-slate-200/80 bg-white/60 px-2 py-0.5 text-[11px] text-slate-700 dark:border-slate-700/80 dark:bg-slate-900/60 dark:text-cyan-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-200/70 pt-4 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-3 py-2 text-xs font-semibold text-white transition hover:brightness-110 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Eye className="h-3.5 w-3.5" />
                  View Project
                </button>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} GitHub repository (editable placeholder)`}
                  title="Open GitHub repository (update YOUR_USERNAME in portfolioData.ts)"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition hover:-translate-y-0.5 hover:border-purple-400 hover:bg-slate-800 hover:text-purple-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>
                <button
                  type="button"
                  onClick={() => handleDemoClick(project)}
                  title={
                    project.liveDemoUrl
                      ? 'Open Live Demo'
                      : 'Template placeholder — preview details & sample charts'
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300/80 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-cyan-400 hover:text-cyan-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-slate-700 dark:text-slate-200 dark:hover:text-cyan-300"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Demo
                </button>
              </div>
              {noticeId?.startsWith(project.id) && (
                <p className="mt-2 font-mono text-[10px] text-amber-500">
                  Opened template preview (add real repo/demo links in portfolioData.ts)
                </p>
              )}
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
