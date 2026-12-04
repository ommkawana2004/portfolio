import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/generateResumePdf';
import { WhatsAppIcon } from './WhatsAppIcon';

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const titles = PORTFOLIO_CONFIG.typingTitles;
  const [titleIndex, setTitleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const current = titles[titleIndex];
    const delay = isDeleting ? 42 : charIndex === current.length ? 1650 : 75;

    const timer = setTimeout(() => {
      if (!isDeleting && charIndex < current.length) {
        setCharIndex((c) => c + 1);
      } else if (!isDeleting && charIndex === current.length) {
        setIsDeleting(true);
      } else if (isDeleting && charIndex > 0) {
        setCharIndex((c) => c - 1);
      } else {
        setIsDeleting(false);
        setTitleIndex((idx) => (idx + 1) % titles.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, shouldReduceMotion, titleIndex, titles]);

  const typedText = shouldReduceMotion
    ? titles[0]
    : titles[titleIndex].slice(0, charIndex);

  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Animated Data Visualization Backdrop */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 500"
        className="pointer-events-none absolute top-6 left-1/2 -z-0 w-[1150px] -translate-x-1/2 opacity-25 dark:opacity-35"
        fill="none"
      >
        <defs>
          <linearGradient id="heroChartGrad" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <motion.path
          d="M 20 390 Q 170 330 280 350 T 530 250 T 790 210 T 1010 120 T 1180 75"
          stroke="url(#heroChartGrad)"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, ease: 'easeOut' }}
        />
        <motion.path
          d="M 20 430 Q 190 410 340 370 T 620 315 T 890 265 T 1180 185"
          stroke="#22d3ee"
          strokeOpacity="0.25"
          strokeDasharray="6 6"
          strokeWidth="1.5"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 0.4 }}
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-medium text-cyan-700 dark:text-cyan-300">
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
              <span>{PORTFOLIO_CONFIG.personal.tagline}</span>
              <span className="hidden text-slate-400 sm:inline">•</span>
              <span className="hidden items-center gap-1 text-slate-600 dark:text-slate-300 sm:inline-flex">
                <MapPin className="h-3 w-3 text-purple-400" />
                {PORTFOLIO_CONFIG.personal.location}
              </span>
            </div>

            <h1 className="font-display mt-6 text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
              Hi, I&apos;m{' '}
              <span className="text-gradient-neon">Om Makwana.</span>
            </h1>

            <p className="font-display mt-3 text-lg font-semibold text-slate-800 dark:text-slate-200 sm:text-xl lg:text-2xl">
              {PORTFOLIO_CONFIG.personal.headlineRoleLine}
            </p>

            {/* Animated Typing Title */}
            <div
              className="mt-4 flex min-h-[2rem] items-center gap-2 font-mono text-sm font-medium text-cyan-600 dark:text-cyan-300 sm:text-base"
              aria-live="polite"
            >
              <span className="text-purple-500 dark:text-purple-400">&gt;</span>
              <span>{typedText}</span>
              <span className="inline-block h-5 w-0.5 animate-pulse bg-cyan-400" />
            </div>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {PORTFOLIO_CONFIG.personal.heroSubtitle}
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={downloadResumePdf}
                className="glow-cyan inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </button>

              <a
                href="#projects"
                className="glass-card inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-cyan-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:text-slate-100 dark:hover:text-cyan-300"
              >
                Explore My Projects
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300/80 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-purple-400/60 hover:text-purple-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 dark:border-slate-700 dark:text-slate-200 dark:hover:text-purple-300"
              >
                Contact Me
              </a>
            </div>

            {/* Social Media Links */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <span className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Connect:
              </span>
              <div className="flex items-center gap-2.5">
                <a
                  href={PORTFOLIO_CONFIG.personal.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat on WhatsApp"
                  title="Chat on WhatsApp (+91 9426231338)"
                  className="glass-card flex h-10 w-10 items-center justify-center rounded-xl text-[#25D366] transition hover:-translate-y-0.5 hover:border-[#25D366]/70 hover:bg-[#25D366]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                </a>
                <a
                  href={PORTFOLIO_CONFIG.personal.mailtoUrl}
                  aria-label="Send email to 826458om@gmail.com"
                  title={`Send Email (${PORTFOLIO_CONFIG.personal.email})`}
                  className="glass-card flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 transition hover:-translate-y-0.5 hover:border-cyan-400/60 hover:text-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:text-slate-300"
                >
                  <Mail className="h-4 w-4" />
                </a>
                <a
                  href={PORTFOLIO_CONFIG.personal.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile (editable placeholder)"
                  title="GitHub (update YOUR_USERNAME in portfolioData.ts)"
                  className="glass-card flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 transition hover:-translate-y-0.5 hover:border-purple-400/60 hover:text-purple-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 dark:text-slate-300"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PORTFOLIO_CONFIG.personal.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile (editable placeholder)"
                  title="LinkedIn (update handle in portfolioData.ts)"
                  className="glass-card flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 transition hover:-translate-y-0.5 hover:border-cyan-400/60 hover:text-cyan-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:text-slate-300"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
              {PORTFOLIO_CONFIG.personal.isSocialPlaceholder && (
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  (GitHub/LinkedIn placeholders editable in config)
                </span>
              )}
            </div>
          </motion.div>

          {/* Right Column: HD / 4K Portrait Frame */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="relative mx-auto w-full max-w-md lg:col-span-5"
          >
            <div className="relative">
              {/* Neon ambient aura */}
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-cyan-500/35 via-blue-500/25 to-purple-600/35 blur-2xl" />

              {/* Holographic Glass Frame */}
              <motion.div
                whileHover={shouldReduceMotion ? undefined : { y: -6, rotateX: 2, rotateY: -2 }}
                transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                className="glass-card relative overflow-hidden rounded-[2rem] p-3 shadow-2xl"
              >
                <div className="relative aspect-square overflow-hidden rounded-[1.5rem] border border-white/15 bg-slate-950">
                  <picture>
                    <source
                      srcSet={`${PORTFOLIO_CONFIG.personal.photo4k} 2160w, ${PORTFOLIO_CONFIG.personal.photoHd} 1080w`}
                      sizes="(max-width: 768px) 90vw, 440px"
                    />
                    <img
                      src={PORTFOLIO_CONFIG.personal.photo4k}
                      alt="Om Makwana — Data Analyst and Aspiring Data Scientist"
                      width={2160}
                      height={2160}
                      className="h-full w-full object-cover object-center transition duration-500 hover:scale-[1.03]"
                    />
                  </picture>

                  {/* Subtle bottom gradient overlay */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080B14]/90 via-[#080B14]/40 to-transparent" />

                  {/* Bottom identity strip */}
                  <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-[#080B14]/75 px-3.5 py-2.5 backdrop-blur-md">
                    <div>
                      <p className="font-display text-sm font-semibold text-white">
                        {PORTFOLIO_CONFIG.personal.name}
                      </p>
                      <p className="text-[11px] text-cyan-300">
                        {PORTFOLIO_CONFIG.personal.college}
                      </p>
                    </div>
                    <span className="font-mono rounded-lg border border-cyan-400/30 bg-cyan-500/15 px-2.5 py-1 text-[10px] font-semibold text-cyan-300">
                      AGE {PORTFOLIO_CONFIG.personal.age}
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Floating Data Stack Pill */}
              <motion.div
                animate={shouldReduceMotion ? undefined : { y: [0, -7, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="glass-card absolute -top-4 -right-2 hidden rounded-2xl px-3.5 py-2.5 shadow-xl sm:block"
              >
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Core Stack
                </p>
                <p className="mt-0.5 text-xs font-semibold text-slate-900 dark:text-cyan-300">
                  Python • SQL • Power BI
                </p>
              </motion.div>

              {/* Floating AI Pill */}
              <motion.div
                animate={shouldReduceMotion ? undefined : { y: [0, 7, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="glass-card absolute -bottom-4 -left-3 hidden rounded-2xl px-3.5 py-2.5 shadow-xl sm:block"
              >
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Focus
                </p>
                <p className="mt-0.5 text-xs font-semibold text-slate-900 dark:text-purple-300">
                  BI &amp; AI-Powered Insights
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll-down indicator */}
        <div className="mt-14 flex justify-center">
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="group inline-flex flex-col items-center gap-2 text-xs font-medium text-slate-500 transition hover:text-cyan-500 dark:text-slate-400 dark:hover:text-cyan-300"
          >
            <span className="font-mono text-[11px] uppercase tracking-widest">
              Scroll to Explore
            </span>
            <motion.span
              animate={shouldReduceMotion ? undefined : { y: [0, 6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 dark:border-cyan-500/30"
            >
              <ArrowDown className="h-4 w-4" />
            </motion.span>
          </a>
        </div>
      </div>
    </section>
  );
}
