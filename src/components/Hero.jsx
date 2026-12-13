import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowDownRight,
  Bot,
  Cpu,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { HERO_TELEMETRY, PROFILE } from '../data/portfolioData';

const HUD_TABS = [
  { id: 'status', label: 'SYS_STATUS' },
  { id: 'stack', label: 'CORE_STACK' },
  { id: 'wins', label: 'HIGHLIGHTS' },
];

const TELEMETRY_BARS = [
  { height: '55%', delay: '0s' },
  { height: '90%', delay: '0.15s' },
  { height: '65%', delay: '0.3s' },
  { height: '100%', delay: '0.45s' },
  { height: '72%', delay: '0.6s' },
  { height: '84%', delay: '0.75s' },
  { height: '48%', delay: '0.9s' },
  { height: '95%', delay: '1.05s' },
];

export default function Hero({ onOpenChat }) {
  const [activeTab, setActiveTab] = useState('status');

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-cyber-mint/15 py-16 sm:py-24 lg:py-28"
    >
      {/* Animated Neon Aura Behind Headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-10 h-72 w-72 rounded-full bg-gradient-to-tr from-cyber-mint/15 via-sage-400/15 to-cream-glow/10 blur-3xl sm:left-16 sm:h-96 sm:w-96"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Editorial Identity & Primary CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="relative lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2.5 rounded-sm border border-cyber-mint/45 bg-charcoal-900/90 px-3.5 py-1.5 shadow-sage-glow backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyber-mint opacity-80" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyber-green shadow-[0_0_8px_#4ade80]" />
            </span>
            <span className="hud-label neon-text-mint text-cyber-mint">
              {PROFILE.audience}
            </span>
          </div>

          <h1 className="neon-text-cream font-display text-4xl font-bold tracking-tight text-cream-50 sm:text-5xl lg:text-6xl">
            {PROFILE.name}
            <span className="neon-text-mint mt-2 block bg-gradient-to-r from-sage-200 via-cyber-mint to-cream-glow bg-clip-text font-serif text-3xl font-normal italic text-transparent sm:text-4xl lg:text-[2.85rem]">
              {PROFILE.role}
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-cream-200/95 sm:text-lg">
            {PROFILE.tagline}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-cream-300">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-cyber-mint" />
              {PROFILE.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Cpu className="h-3.5 w-3.5 text-cyber-mint" />
              {PROFILE.college}
            </span>
          </div>

          {/* Primary Actions with Sparkle Sweep & Tactile Press */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <motion.a
              whileTap={{ scale: 0.97 }}
              href="#projects"
              className="btn-cyber inline-flex items-center gap-2 rounded-sm border border-cyber-mint bg-gradient-to-r from-cyber-mint via-sage-300 to-cream-glow px-5 py-3 font-display text-sm font-bold text-charcoal-950"
            >
              Explore 6 Live Builds
              <ArrowDownRight className="h-4 w-4" />
            </motion.a>

            <motion.a
              whileTap={{ scale: 0.97 }}
              href={PROFILE.resumeUrl}
              download="Reshmi_Begum_Resume.pdf"
              className="btn-cyber-ghost inline-flex items-center gap-2 rounded-sm border border-cream-50/25 bg-charcoal-900/90 px-5 py-3 font-mono text-xs font-medium uppercase tracking-wider text-cream-50 hover:border-cyber-mint hover:text-cyber-mint"
            >
              <Download className="h-4 w-4 text-cyber-mint" />
              Download Resume
            </motion.a>

            <motion.button
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={onOpenChat}
              className="btn-cyber-ghost inline-flex items-center gap-2 rounded-sm border border-cyber-mint/50 bg-sage-900/35 px-4 py-3 font-mono text-xs font-medium uppercase tracking-wider text-cyber-mint hover:border-cyber-mint hover:bg-cyber-mint/15 hover:text-cream-glow"
            >
              <Bot className="h-4 w-4 text-cyber-mint" />
              Ask ReshmiAI
            </motion.button>
          </div>

          {/* Social & Direct Channels */}
          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-cyber-mint/20 pt-6">
            <span className="hud-label mr-1 text-cyber-mint/80">CONNECT //</span>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-sm border border-charcoal-700 bg-charcoal-900/85 px-3 py-1.5 text-xs text-cream-200 transition-all hover:border-cyber-mint/70 hover:text-cyber-mint hover:shadow-sage-glow"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-sm border border-charcoal-700 bg-charcoal-900/85 px-3 py-1.5 text-xs text-cream-200 transition-all hover:border-cyber-mint/70 hover:text-cyber-mint hover:shadow-sage-glow"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 rounded-sm border border-charcoal-700 bg-charcoal-900/85 px-3 py-1.5 text-xs text-cream-200 transition-all hover:border-cyber-mint/70 hover:text-cyber-mint hover:shadow-sage-glow"
            >
              <Mail className="h-3.5 w-3.5" />
              {PROFILE.email}
            </a>
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 rounded-sm border border-charcoal-700 bg-charcoal-900/85 px-3 py-1.5 text-xs text-cream-200 transition-all hover:border-cyber-mint/70 hover:text-cyber-mint hover:shadow-sage-glow"
            >
              <Phone className="h-3.5 w-3.5" />
              {PROFILE.phone}
            </a>
          </div>
        </motion.div>

        {/* Right Column: Interactive Cyberpunk Terminal / Live System HUD Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: 'easeOut' }}
          className="relative lg:col-span-5"
        >
          {/* Outer Neon Plasma Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1 rounded-md bg-gradient-to-br from-cyber-mint/25 via-sage-400/10 to-cream-glow/20 opacity-75 blur-lg"
          />

          <div className="hud-frame neon-card relative rounded-md border border-cyber-mint/45 bg-charcoal-900/95">
            {/* Corner Targeting Ticks (Top-Right & Bottom-Left complement hud-frame) */}
            <span className="pointer-events-none absolute right-2 top-2 z-20 h-2 w-2 border-r border-t border-cream-glow/60" />
            <span className="pointer-events-none absolute bottom-2 left-2 z-20 h-2 w-2 border-b border-l border-cream-glow/60" />

            {/* Animated Cyber-Mint Scan Beam */}
            <div
              aria-hidden="true"
              className="animate-scan-beam pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-gradient-to-b from-transparent via-cyber-mint/15 to-transparent"
            />

            {/* Terminal Chrome Header */}
            <div className="relative z-20 flex items-center justify-between border-b border-cyber-mint/25 bg-charcoal-950/95 px-4 py-3">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-cyber-mint" />
                <span className="neon-text-mint font-mono text-[11px] font-semibold tracking-wider text-cream-50">
                  RESHMI.SYS // LIVE_HUD
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                {/* Animated Telemetry Equalizer Waveform */}
                <div className="flex h-4 items-end gap-0.5" aria-hidden="true">
                  {TELEMETRY_BARS.map((bar, idx) => (
                    <span
                      key={idx}
                      style={{
                        height: bar.height,
                        animationDelay: bar.delay,
                      }}
                      className="animate-wave-bar w-0.5 origin-bottom rounded-full bg-cyber-mint/80"
                    />
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 rounded-sm border border-cyber-mint/60 bg-cyber-mint/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-cyber-mint shadow-[0_0_12px_rgba(110,231,183,0.3)]">
                  <Sparkles className="h-2.5 w-2.5 animate-pulse text-cream-glow" />
                  ONLINE
                </span>
              </div>
            </div>

            {/* Interactive HUD Mode Switcher */}
            <div className="relative z-20 grid grid-cols-3 border-b border-cyber-mint/20 bg-charcoal-950/60">
              {HUD_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-2.5 font-mono text-[10px] tracking-widest transition-all ${
                      isActive
                        ? 'neon-text-mint border-b-2 border-cyber-mint bg-cyber-mint/10 text-cyber-mint'
                        : 'text-cream-400 hover:bg-charcoal-800/50 hover:text-cream-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* HUD Body */}
            <div className="relative z-20 space-y-4 p-5">
              {activeTab === 'status' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between rounded-sm border border-cyber-mint/30 bg-charcoal-950/80 p-3 shadow-[inset_0_0_14px_rgba(110,231,183,0.08)]">
                    <div>
                      <p className="hud-label flex items-center gap-1.5 text-[10px] text-cyber-mint">
                        <Activity className="h-3 w-3" />
                        NODE OPERATOR
                      </p>
                      <p className="neon-text-cream mt-0.5 font-display text-base font-semibold text-cream-50">
                        {PROFILE.name}
                      </p>
                    </div>
                    {/* Avatar / Monogram Slot (ready for future portrait swap) */}
                    <span className="flex h-11 w-11 items-center justify-center rounded-sm border border-cyber-mint/60 bg-gradient-to-br from-cyber-mint/20 to-sage-900/60 font-mono text-sm font-bold text-cyber-mint shadow-sage-glow">
                      RB
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {HERO_TELEMETRY.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-sm border border-charcoal-700 bg-charcoal-950/75 px-3 py-2.5 transition-colors hover:border-cyber-mint/45"
                      >
                        <p className="hud-label text-[9px] text-sage-300">{item.label}</p>
                        <p className="mt-1 font-mono text-xs font-medium text-cream-50">
                          {item.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'stack' && (
                <div className="space-y-3 font-mono text-xs">
                  <div className="rounded-sm border border-cyber-mint/25 bg-charcoal-950/80 p-3">
                    <p className="neon-text-mint text-[10px] uppercase tracking-widest text-cyber-mint">
                      &gt; FULL-STACK MATRIX
                    </p>
                    <p className="mt-1.5 leading-relaxed text-cream-100">
                      React • Vite • Tailwind CSS • Node.js • Express • Supabase / PostgreSQL •
                      REST APIs • Vercel &amp; Render
                    </p>
                  </div>
                  <div className="rounded-sm border border-sage-400/30 bg-charcoal-950/80 p-3">
                    <p className="text-[10px] uppercase tracking-widest text-cream-glow">
                      &gt; APPLIED AI &amp; DATA
                    </p>
                    <p className="mt-1.5 leading-relaxed text-cream-100">
                      Generative AI • LLM Workflows • Prompt Engineering • Fraud &amp; Network
                      Pattern Detection • AI Agents • UiPath Automation
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'wins' && (
                <div className="space-y-2.5 font-mono text-xs">
                  <div className="rounded-sm border border-cyber-mint/50 bg-sage-900/30 p-3 shadow-sage-glow">
                    <span className="neon-text-mint text-[10px] font-semibold text-cyber-mint">
                      [1ST PLACE]
                    </span>
                    <p className="mt-0.5 font-semibold text-cream-50">
                      SKHYKR 2K26 (Hidden Truth)
                    </p>
                    <p className="text-[11px] text-cream-300">
                      TKR College of Engineering &amp; Technology • Feb 2026
                    </p>
                  </div>
                  <div className="rounded-sm border border-sage-400/35 bg-charcoal-950/80 p-3">
                    <span className="text-[10px] font-semibold text-cream-glow">
                      [WINNER &amp; COORDINATOR]
                    </span>
                    <p className="mt-0.5 font-semibold text-cream-50">
                      Six-Day Workshop on Generative AI
                    </p>
                    <p className="text-[11px] text-cream-300">
                      TKREC CSE Dept &amp; GenAI Pioneer • Sept 2026
                    </p>
                  </div>
                  <div className="rounded-sm border border-charcoal-700 bg-charcoal-950/75 p-3">
                    <span className="text-[10px] text-cyber-teal">[36H NATIONAL HACKATHON]</span>
                    <p className="mt-0.5 font-semibold text-cream-100">
                      VISTERA 2026 + QuantumArena + FABRIX INSIDE 2.0
                    </p>
                  </div>
                </div>
              )}

              {/* Quick-Launch Telemetry Bar */}
              <div className="grid grid-cols-2 gap-2.5 border-t border-cyber-mint/20 pt-4">
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={onOpenChat}
                  className="btn-cyber inline-flex items-center justify-center gap-1.5 rounded-sm border border-cyber-mint/70 bg-cyber-mint/20 px-3 py-2 font-mono text-[11px] font-semibold text-cyber-mint hover:text-cream-glow"
                >
                  <Sparkles className="h-3.5 w-3.5 text-cream-glow" />
                  Launch ReshmiAI
                </motion.button>
                <motion.a
                  whileTap={{ scale: 0.97 }}
                  href={PROFILE.resumeUrl}
                  download="Reshmi_Begum_Resume.pdf"
                  className="btn-cyber-ghost inline-flex items-center justify-center gap-1.5 rounded-sm border border-cream-50/20 bg-charcoal-950 px-3 py-2 font-mono text-[11px] font-medium text-cream-100 hover:border-cyber-mint/60 hover:text-cyber-mint"
                >
                  <Download className="h-3.5 w-3.5" />
                  Get Resume PDF
                </motion.a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
