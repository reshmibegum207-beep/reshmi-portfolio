import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { submitContactMessage } from '../lib/supabase';

const INPUT_CLASS =
  'w-full rounded-sm border border-charcoal-700 bg-charcoal-950/95 px-3.5 py-2.5 text-sm text-cream-50 placeholder-cream-400/60 transition-all focus:border-cyber-mint focus:outline-none focus:shadow-[0_0_20px_rgba(110,231,183,0.3)]';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: 'Recruiter / Engineering Inquiry',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in some embedded contexts
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    const result = await submitContactMessage(form);
    setStatus(result);
    setSubmitting(false);

    if (result.ok && result.mode !== 'offline-ready') {
      setForm({
        name: '',
        email: '',
        subject: 'Recruiter / Engineering Inquiry',
        message: '',
      });
    }
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    form.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Hi Reshmi,\n\n${form.message || ''}\n\nBest,\n${form.name || ''}`
  )}`;

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="hud-label neon-text-mint text-cyber-mint">
            04 // DIRECT TRANSMISSION
          </p>
          <h2 className="neon-text-cream mt-2 font-display text-3xl font-bold text-cream-50 sm:text-4xl">
            Get in{' '}
            <span className="neon-text-mint font-serif italic font-normal text-cyber-mint">
              Touch
            </span>
          </h2>
          <p className="mt-2 max-w-xl text-sm text-cream-300">
            Hiring for Software Engineering, Full-Stack Development, or Applied AI roles? Send a
            direct message or connect through any verified channel below.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Info Panel */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="space-y-4 lg:col-span-5"
          >
            <div className="hud-frame neon-card rounded-md border border-cyber-mint/35 bg-charcoal-900/90 p-6">
              <div className="relative z-10">
                <p className="hud-label neon-text-mint text-[10px] text-cyber-mint">
                  VERIFIED CHANNELS
                </p>

                <div className="mt-5 space-y-4">
                  <div className="flex items-center justify-between gap-2 rounded-sm border border-charcoal-700 bg-charcoal-950/90 p-3 transition-colors hover:border-cyber-mint/45">
                    <div className="flex min-w-0 items-center gap-3">
                      <Mail className="h-4 w-4 shrink-0 text-cyber-mint" />
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] text-sage-300">EMAIL</p>
                        <a
                          href={`mailto:${PROFILE.email}`}
                          className="block truncate text-sm font-medium text-cream-50 hover:text-cyber-mint"
                        >
                          {PROFILE.email}
                        </a>
                      </div>
                    </div>
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex shrink-0 items-center gap-1 rounded-sm border border-charcoal-700 bg-charcoal-900 px-2.5 py-1 font-mono text-[10px] text-cream-200 transition-colors hover:border-cyber-mint hover:text-cyber-mint"
                    >
                      {copied ? (
                        <Check className="h-3 w-3 text-cyber-mint" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                      {copied ? 'Copied' : 'Copy'}
                    </motion.button>
                  </div>

                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-3 rounded-sm border border-charcoal-700 bg-charcoal-950/90 p-3 transition-all hover:border-cyber-mint/55 hover:shadow-sage-glow"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-cyber-mint" />
                    <div>
                      <p className="font-mono text-[10px] text-sage-300">PHONE</p>
                      <p className="text-sm font-medium text-cream-50">{PROFILE.phone}</p>
                    </div>
                  </a>

                  <div className="flex items-center gap-3 rounded-sm border border-charcoal-700 bg-charcoal-950/90 p-3">
                    <MapPin className="h-4 w-4 shrink-0 text-cyber-mint" />
                    <div>
                      <p className="font-mono text-[10px] text-sage-300">BASE LOCATION</p>
                      <p className="text-sm font-medium text-cream-50">
                        {PROFILE.location} • {PROFILE.college}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-cyber-mint/20 pt-5">
                  <motion.a
                    whileTap={{ scale: 0.97 }}
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-cyber-ghost inline-flex items-center justify-center gap-2 rounded-sm border border-charcoal-700 bg-charcoal-950 px-3 py-2.5 font-mono text-xs text-cream-100 hover:border-cyber-mint hover:text-cyber-mint"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </motion.a>
                  <motion.a
                    whileTap={{ scale: 0.97 }}
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-cyber-ghost inline-flex items-center justify-center gap-2 rounded-sm border border-charcoal-700 bg-charcoal-950 px-3 py-2.5 font-mono text-xs text-cream-100 hover:border-cyber-mint hover:text-cyber-mint"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Form Panel */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="hud-frame neon-card rounded-md border border-cyber-mint/35 bg-charcoal-900/90 p-6 sm:p-7"
            >
              <div className="relative z-10">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="hud-label mb-1.5 block text-[10px] text-sage-200"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      minLength={2}
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Alex Rivera"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="hud-label mb-1.5 block text-[10px] text-sage-200"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="recruiter@company.com"
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-subject"
                    className="hud-label mb-1.5 block text-[10px] text-sage-200"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Full-Stack / Applied AI Opportunity"
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-message"
                    className="hud-label mb-1.5 block text-[10px] text-sage-200"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    minLength={5}
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share role details, project scope, or interview scheduling info..."
                    className={INPUT_CLASS}
                  />
                </div>

                {status && (
                  <div
                    className={`mt-4 rounded-sm border px-4 py-3 text-xs leading-relaxed ${
                      status.ok
                        ? 'border-cyber-mint/60 bg-sage-900/35 text-cream-100 shadow-sage-glow'
                        : 'border-red-400/50 bg-red-950/30 text-red-200'
                    }`}
                  >
                    <p>{status.message}</p>
                    {status.mode === 'offline-ready' && (
                      <a
                        href={mailtoHref}
                        className="mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-cyber-mint underline"
                      >
                        Open Email Client ({PROFILE.email})
                      </a>
                    )}
                  </div>
                )}

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-[11px] text-cream-400">
                    Backed by Express API + Supabase PostgreSQL
                  </span>
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    type="submit"
                    disabled={submitting}
                    className="btn-cyber inline-flex items-center gap-2 rounded-sm border border-cyber-mint bg-gradient-to-r from-cyber-mint via-sage-300 to-cream-glow px-5 py-2.5 font-display text-sm font-bold text-charcoal-950 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    {submitting ? 'Transmitting...' : 'Send Message'}
                  </motion.button>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
