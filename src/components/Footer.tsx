import { BarChart2, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioData';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Footer({ onNavigate404 }: { onNavigate404: () => void }) {
  return (
    <footer className="relative z-10 border-t border-slate-200/70 bg-white/75 backdrop-blur-xl dark:border-cyan-500/15 dark:bg-[#080B14]/85">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 text-white">
                <BarChart2 className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-base font-bold text-slate-900 dark:text-white">
                  {PORTFOLIO_CONFIG.personal.name}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {PORTFOLIO_CONFIG.personal.tagline} • {PORTFOLIO_CONFIG.personal.college}
                </p>
              </div>
            </div>

            {/* Real Contact Info in Footer */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pl-1 text-xs text-slate-600 dark:text-slate-300">
              <a
                href={PORTFOLIO_CONFIG.personal.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Chat on WhatsApp"
                className="inline-flex items-center gap-1.5 transition hover:text-[#25D366]"
              >
                <Phone className="h-3.5 w-3.5 text-[#25D366]" />
                <span>{PORTFOLIO_CONFIG.personal.phoneDisplay}</span>
              </a>
              <a
                href={PORTFOLIO_CONFIG.personal.mailtoUrl}
                title="Send Email"
                className="inline-flex items-center gap-1.5 transition hover:text-cyan-400"
              >
                <Mail className="h-3.5 w-3.5 text-cyan-400" />
                <span>{PORTFOLIO_CONFIG.personal.email}</span>
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600 dark:text-slate-300">
            <a href="#about" className="hover:text-cyan-500">
              About
            </a>
            <a href="#skills" className="hover:text-cyan-500">
              Skills
            </a>
            <a href="#projects" className="hover:text-cyan-500">
              Projects
            </a>
            <a href="#analytics-lab" className="hover:text-cyan-500">
              Analytics Lab
            </a>
            <a href="#contact" className="hover:text-cyan-500">
              Contact
            </a>
            <button
              type="button"
              onClick={onNavigate404}
              className="font-mono text-[11px] text-slate-500 hover:text-purple-400"
            >
              Preview 404 Page
            </button>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={PORTFOLIO_CONFIG.personal.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              title="Chat on WhatsApp (+91 9426231338)"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-[#25D366] transition hover:-translate-y-0.5 hover:border-[#25D366] hover:bg-[#25D366]/10 dark:border-slate-800"
            >
              <WhatsAppIcon className="h-4 w-4" />
            </a>
            <a
              href={PORTFOLIO_CONFIG.personal.mailtoUrl}
              aria-label="Send Email"
              title="Send Email (826458om@gmail.com)"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:-translate-y-0.5 hover:border-cyan-400 hover:text-cyan-400 dark:border-slate-800 dark:text-slate-300"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={PORTFOLIO_CONFIG.personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (editable placeholder)"
              title="GitHub (editable placeholder in portfolioData.ts)"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:-translate-y-0.5 hover:border-purple-400 hover:text-purple-400 dark:border-slate-800 dark:text-slate-300"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PORTFOLIO_CONFIG.personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (editable placeholder)"
              title="LinkedIn (editable placeholder in portfolioData.ts)"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:-translate-y-0.5 hover:border-cyan-400 hover:text-cyan-500 dark:border-slate-800 dark:text-slate-300"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-200/70 pt-6 text-center font-mono text-[11px] text-slate-500 dark:border-slate-800/80 dark:text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Om Makwana. Built with React, Vite, Tailwind CSS, Framer Motion &amp; Recharts.
          </p>
          <p>{PORTFOLIO_CONFIG.personal.location}</p>
        </div>
      </div>
    </footer>
  );
}
