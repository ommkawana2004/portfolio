import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart2,
  Download,
  Github,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/generateResumePdf';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  activeSection: string;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Analytics Lab', href: '#analytics-lab' },
  { label: 'Journey', href: '#journey' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ isDark, onToggleTheme, activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/75 backdrop-blur-xl transition-colors dark:border-cyan-500/15 dark:bg-[#080B14]/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#hero"
          className="group flex items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 text-white shadow-md shadow-cyan-500/20 transition-transform group-hover:scale-105">
            <BarChart2 className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <span className="font-display block text-sm font-bold tracking-tight text-slate-900 dark:text-white sm:text-base">
              Om Makwana
            </span>
            <span className="font-mono block text-[10px] tracking-wider text-cyan-600 dark:text-cyan-400">
              DATA ANALYST
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const id = link.href.slice(1);
            const isActive = activeSection === id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  isActive
                    ? 'text-cyan-600 dark:text-cyan-300'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <a
            href={PORTFOLIO_CONFIG.personal.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile (editable placeholder)"
            title="GitHub (editable placeholder in portfolioData.ts)"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 transition hover:-translate-y-0.5 hover:border-purple-400/60 hover:text-purple-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:text-purple-300"
          >
            <Github className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 transition hover:border-cyan-400/50 hover:text-cyan-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:text-cyan-300"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={downloadResumePdf}
            className="hidden items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 px-3.5 py-2 text-xs font-semibold text-white shadow-md shadow-cyan-500/20 transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            Resume PDF
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 transition hover:border-cyan-400/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-200 lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-slate-200/70 bg-white/95 px-4 py-4 backdrop-blur-xl dark:border-cyan-500/15 dark:bg-[#080B14]/95 lg:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-cyan-500/10 hover:text-cyan-600 dark:text-slate-200 dark:hover:text-cyan-300"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={PORTFOLIO_CONFIG.personal.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-purple-500/10 hover:text-purple-500 dark:text-slate-200"
              >
                <Github className="h-4 w-4" />
                GitHub Profile (Placeholder)
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  downloadResumePdf();
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 px-4 py-2.5 text-sm font-semibold text-white"
              >
                <Download className="h-4 w-4" />
                Download Resume PDF
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
