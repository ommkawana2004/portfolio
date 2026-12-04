import { type FormEvent, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type SubmitStatus =
  | { type: 'idle' }
  | { type: 'submitting' }
  | { type: 'success'; text: string }
  | { type: 'error'; text: string }
  | { type: 'unconfigured'; text: string };

export function ContactSection() {
  const shouldReduceMotion = useReducedMotion();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<SubmitStatus>({ type: 'idle' });

  const web3FormsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as
    | string
    | undefined;
  const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT as
    | string
    | undefined;

  const isBackendConfigured = Boolean(
    (web3FormsKey && web3FormsKey.trim()) ||
      (formspreeEndpoint && formspreeEndpoint.trim()),
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_CONFIG.personal.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback copy method
      const input = document.createElement('input');
      input.value = PORTFOLIO_CONFIG.personal.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    }
  };

  const validate = (): boolean => {
    const next: Partial<FormState> = {};
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      next.subject = 'Please enter a subject (at least 3 characters).';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      form.subject.trim() || 'Portfolio Inquiry - Om Makwana',
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
    );
    return `mailto:${PORTFOLIO_CONFIG.personal.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    if (!isBackendConfigured) {
      setStatus({
        type: 'unconfigured',
        text: 'Live email API is not configured yet (no VITE_WEB3FORMS_ACCESS_KEY or VITE_FORMSPREE_ENDPOINT in .env). Click "Open in Default Email App" below to send directly to 826458om@gmail.com.',
      });
      return;
    }

    setStatus({ type: 'submitting' });

    try {
      if (web3FormsKey && web3FormsKey.trim()) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            access_key: web3FormsKey.trim(),
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
          }),
        });
        const data = (await res.json()) as { success?: boolean; message?: string };
        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Failed to deliver message via Web3Forms.');
        }
      } else if (formspreeEndpoint && formspreeEndpoint.trim()) {
        const res = await fetch(formspreeEndpoint.trim(), {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
          }),
        });
        if (!res.ok) {
          throw new Error('Failed to deliver message via Formspree.');
        }
      }

      setStatus({
        type: 'success',
        text: 'Your message has been delivered successfully. Thank you for reaching out!',
      });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus({
        type: 'error',
        text:
          err instanceof Error
            ? err.message
            : 'Unable to send message right now. Please try again or use direct email.',
      });
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let's Connect &"
          highlight="Build Something Amazing!"
          description="Reach out directly via WhatsApp, email, or GitHub—open to data analyst opportunities, internships, and analytical collaborations."
        />

        {/* Three Primary Contact Cards: WhatsApp, Email, GitHub */}
        <div className="mb-10 grid gap-5 md:grid-cols-3">
          {/* CARD 1 - WhatsApp */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={shouldReduceMotion ? undefined : { y: -5 }}
            className="glass-card flex flex-col justify-between rounded-3xl p-6 transition hover:border-[#25D366]/50 hover:shadow-lg hover:shadow-[#25D366]/10"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#25D366]/15 text-[#25D366]">
                  <WhatsAppIcon className="h-6 w-6" />
                </span>
                <span className="font-mono rounded-full border border-[#25D366]/30 bg-[#25D366]/10 px-2.5 py-0.5 text-[10px] font-semibold text-[#25D366]">
                  INSTANT CHAT
                </span>
              </div>
              <h3 className="font-display mt-4 text-lg font-bold text-slate-900 dark:text-white">
                WhatsApp
              </h3>
              <p className="mt-1 font-mono text-sm font-semibold text-slate-700 dark:text-slate-200">
                {PORTFOLIO_CONFIG.personal.phoneDisplay}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Quick conversation on mobile or desktop WhatsApp.
              </p>
            </div>

            <a
              href={PORTFOLIO_CONFIG.personal.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp with Om Makwana"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-xs font-bold text-slate-950 shadow-md shadow-[#25D366]/25 transition hover:brightness-110 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </motion.div>

          {/* CARD 2 - Email */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.05 }}
            whileHover={shouldReduceMotion ? undefined : { y: -5 }}
            className="glass-card flex flex-col justify-between rounded-3xl p-6 transition hover:border-cyan-400/50 hover:shadow-lg hover:shadow-cyan-500/10"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-500">
                  <Mail className="h-6 w-6" />
                </span>
                <span className="font-mono rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-cyan-600 dark:text-cyan-300">
                  DIRECT EMAIL
                </span>
              </div>
              <h3 className="font-display mt-4 text-lg font-bold text-slate-900 dark:text-white">
                Email
              </h3>
              <a
                href={PORTFOLIO_CONFIG.personal.mailtoUrl}
                className="mt-1 block truncate font-mono text-sm font-semibold text-cyan-600 underline-offset-4 hover:underline dark:text-cyan-300"
              >
                {PORTFOLIO_CONFIG.personal.email}
              </a>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Pre-fills subject &ldquo;Portfolio Inquiry - Om Makwana&rdquo;.
              </p>
            </div>

            <div className="mt-5 flex items-center gap-2">
              <a
                href={PORTFOLIO_CONFIG.personal.mailtoUrl}
                aria-label="Send Email to Om Makwana"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-3.5 py-2.5 text-xs font-semibold text-white shadow-md shadow-cyan-500/20 transition hover:brightness-110 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Mail className="h-4 w-4" />
                Send Email
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                title="Copy email address"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300/80 bg-white/70 px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-cyan-400 hover:text-cyan-600 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-500">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* CARD 3 - GitHub */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.1 }}
            whileHover={shouldReduceMotion ? undefined : { y: -5 }}
            className="glass-card flex flex-col justify-between rounded-3xl p-6 transition hover:border-purple-400/50 hover:shadow-lg hover:shadow-purple-500/10"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-500/15 text-purple-500 dark:text-purple-300">
                  <Github className="h-6 w-6" />
                </span>
                <span className="font-mono rounded-full border border-purple-500/30 bg-purple-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-purple-600 dark:text-purple-300">
                  CODE &amp; REPOS
                </span>
              </div>
              <h3 className="font-display mt-4 text-lg font-bold text-slate-900 dark:text-white">
                GitHub
              </h3>
              <p className="mt-1 text-sm font-semibold text-slate-700 dark:text-slate-200">
                Explore My Projects.
              </p>
              <p className="mt-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                Placeholder URL (update YOUR_USERNAME in portfolioData.ts)
              </p>
            </div>

            <a
              href={PORTFOLIO_CONFIG.personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View GitHub profile (editable placeholder)"
              title="GitHub Profile (editable placeholder in portfolioData.ts)"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-purple-500/40 bg-gradient-to-r from-slate-900 to-slate-800 px-4 py-2.5 text-xs font-semibold text-white shadow-md transition hover:border-purple-400 hover:brightness-110 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            >
              <Github className="h-4 w-4" />
              View GitHub
              <ExternalLink className="h-3.5 w-3.5 opacity-75" />
            </a>
          </motion.div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Details Summary Column */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-7">
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Contact Details
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Direct contact information for {PORTFOLIO_CONFIG.personal.name}. GitHub and LinkedIn placeholders can be updated in{' '}
                <code className="rounded bg-slate-200/70 px-1.5 py-0.5 text-xs dark:bg-slate-800">
                  src/data/portfolioData.ts
                </code>
                .
              </p>

              <div className="mt-6 space-y-3.5">
                {/* Phone + WhatsApp button beside phone number */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white/60 p-4 dark:border-slate-800 dark:bg-slate-900/55">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#25D366]">
                      <Phone className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-mono text-[11px] uppercase text-slate-500 dark:text-slate-400">
                        Phone / WhatsApp
                      </p>
                      <a
                        href="tel:+919426231338"
                        className="text-sm font-semibold text-slate-900 hover:text-cyan-500 dark:text-white"
                      >
                        {PORTFOLIO_CONFIG.personal.phoneDisplay}
                      </a>
                    </div>
                  </div>
                  <a
                    href={PORTFOLIO_CONFIG.personal.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Chat on WhatsApp"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#25D366]/15 px-3 py-2 text-xs font-semibold text-[#16a34a] transition hover:bg-[#25D366] hover:text-slate-950 dark:text-[#25D366] dark:hover:text-slate-950"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Chat on WhatsApp
                  </a>
                </div>

                {/* Email with copy button */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white/60 p-4 dark:border-slate-800 dark:bg-slate-900/55">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-500">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase text-slate-500 dark:text-slate-400">
                        Email
                      </p>
                      <a
                        href={PORTFOLIO_CONFIG.personal.mailtoUrl}
                        className="block truncate text-sm font-semibold text-slate-900 hover:text-cyan-500 dark:text-white"
                      >
                        {PORTFOLIO_CONFIG.personal.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300/80 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:border-cyan-400 dark:border-slate-700 dark:text-slate-200"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white/60 p-4 dark:border-slate-800 dark:bg-slate-900/55">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-500/15 text-purple-500">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase text-slate-500 dark:text-slate-400">
                      Location
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {PORTFOLIO_CONFIG.personal.location}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <a
                    href={PORTFOLIO_CONFIG.personal.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="LinkedIn Profile (editable placeholder)"
                    className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200/80 bg-white/60 px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-cyan-400/60 hover:text-cyan-600 dark:border-slate-800 dark:bg-slate-900/55 dark:text-slate-200 dark:hover:text-cyan-300"
                  >
                    <Linkedin className="h-4 w-4 text-blue-500" />
                    LinkedIn
                    <ExternalLink className="h-3 w-3 opacity-60" />
                  </a>
                  <a
                    href={PORTFOLIO_CONFIG.personal.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="GitHub Profile (editable placeholder)"
                    className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200/80 bg-white/60 px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-purple-400/60 hover:text-purple-600 dark:border-slate-800 dark:bg-slate-900/55 dark:text-slate-200 dark:hover:text-purple-300"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                    <ExternalLink className="h-3 w-3 opacity-60" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form Column */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.06 }}
            className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Send a Message
              </h3>
              <span
                className={`font-mono rounded-full px-3 py-1 text-[11px] font-medium ${
                  isBackendConfigured
                    ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                    : 'bg-amber-500/15 text-amber-600 dark:text-amber-300'
                }`}
              >
                {isBackendConfigured
                  ? 'Live Email Endpoint Active'
                  : 'Mailto Fallback (Configure .env for API)'}
              </span>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Recruiter or Collaborator Name"
                    className="w-full rounded-xl border border-slate-200 bg-white/80 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-cyan-400 focus:outline-none dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-100"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-500">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-slate-200 bg-white/80 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-cyan-400 focus:outline-none dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-100"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-500">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Portfolio Inquiry - Om Makwana"
                  className="w-full rounded-xl border border-slate-200 bg-white/80 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-cyan-400 focus:outline-none dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-100"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-rose-500">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share details about your analytics need, role, or dataset..."
                  className="w-full rounded-xl border border-slate-200 bg-white/80 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-cyan-400 focus:outline-none dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-100"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-rose-500">{errors.message}</p>
                )}
              </div>

              {/* Status Feedback */}
              {status.type === 'success' && (
                <div className="flex items-start gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3.5 text-xs text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{status.text}</span>
                </div>
              )}

              {status.type === 'error' && (
                <div className="flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-xs text-rose-700 dark:text-rose-300">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{status.text}</span>
                </div>
              )}

              {status.type === 'unconfigured' && (
                <div className="space-y-2 rounded-xl border border-amber-500/35 bg-amber-500/10 p-3.5 text-xs text-amber-800 dark:text-amber-200">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                    <span>{status.text}</span>
                  </div>
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500/20 px-3 py-1.5 font-semibold text-amber-900 hover:bg-amber-500/30 dark:text-amber-100"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Open in Default Email App
                  </a>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={status.type === 'submitting'}
                  className="glow-cyan inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Send className="h-4 w-4" />
                  {status.type === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
