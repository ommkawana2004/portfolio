import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  X,
} from 'lucide-react';
import { type ProjectItem } from '../data/portfolioData';
import { ProjectThumbnail } from './ProjectThumbnail';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose, project]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-cyan-500/30 bg-white p-6 shadow-2xl dark:bg-[#0B1120] sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:border-cyan-400 hover:text-cyan-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-slate-700 dark:text-slate-300"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="font-mono text-xs font-semibold text-cyan-600 dark:text-cyan-400">
              PROJECT {project.number} • {project.shortTag.toUpperCase()}
            </span>
            <h3
              id="project-modal-title"
              className="font-display mt-1.5 pr-10 text-2xl font-bold text-slate-900 dark:text-white"
            >
              {project.title}
            </h3>

            <div className="mt-4">
              <ProjectThumbnail
                variant={project.thumbnailVariant}
                title={project.title}
              />
            </div>

            <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-800 dark:text-amber-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
              <span>{project.statusNote}</span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {project.description}
            </p>

            {/* Technologies */}
            <div className="mt-5">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Technologies &amp; Stack
              </h4>
              <div className="mt-2 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-xs text-cyan-700 dark:text-cyan-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Key Insights */}
            <div className="mt-5">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Key Analytical Focus &amp; Insights
              </h4>
              <ul className="mt-2 space-y-2">
                {project.keyInsights.map((insight) => (
                  <li
                    key={insight}
                    className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-500" />
                    <span>{insight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Deliverables */}
            <div className="mt-5">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Planned Deliverables
              </h4>
              <div className="mt-2 grid gap-2 sm:grid-cols-3">
                {project.deliverables.map((del) => (
                  <div
                    key={del}
                    className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300"
                  >
                    <Layers className="mt-0.5 h-3.5 w-3.5 shrink-0 text-purple-400" />
                    <span>{del}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="GitHub repository (update YOUR_USERNAME in portfolioData.ts)"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:border-purple-400 hover:bg-slate-800"
                >
                  <Github className="h-4 w-4" />
                  View GitHub Repo
                  <ExternalLink className="h-3.5 w-3.5 opacity-75" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-xl border border-dashed border-slate-300 px-4 py-2 font-mono text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
                  <Github className="h-4 w-4" />
                  GitHub URL Pending (Add in portfolioData.ts)
                </span>
              )}

              {project.liveDemoUrl ? (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-xs font-semibold text-white"
                >
                  <ExternalLink className="h-4 w-4" />
                  Open Live Demo
                </a>
              ) : (
                <a
                  href="#analytics-lab"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
                >
                  <ExternalLink className="h-4 w-4" />
                  Preview Sample Charts in Analytics Lab
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
