import { motion } from 'framer-motion';
import { Code2, Cpu, GraduationCap, Layers } from 'lucide-react';
import { PROFILE, SKILL_TRACKS } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="border-b border-cyber-mint/15 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="hud-label neon-text-mint text-cyber-mint">
              01 // SYSTEM PROFILE &amp; CAPABILITIES
            </p>
            <h2 className="neon-text-cream mt-2 font-display text-3xl font-bold text-cream-50 sm:text-4xl">
              Engineering{' '}
              <span className="neon-text-mint font-serif italic font-normal text-cyber-mint">
                Full-Stack
              </span>{' '}
              &amp; Applied AI
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 rounded-sm border border-cyber-mint/35 bg-charcoal-900/90 px-3.5 py-2 font-mono text-xs text-cream-100 shadow-sage-glow">
            <GraduationCap className="h-4 w-4 text-cyber-mint" />
            <span>{PROFILE.degree} • TKREC</span>
          </div>
        </motion.div>

        {/* Editorial Summary Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="hud-frame neon-card mb-8 rounded-md border border-cyber-mint/30 bg-charcoal-900/80 p-6 sm:p-7"
        >
          <div className="relative z-10 grid gap-6 md:grid-cols-12 md:items-center">
            <div className="md:col-span-8">
              <p className="text-base leading-relaxed text-cream-100">
                I&apos;m{' '}
                <strong className="neon-text-mint font-semibold text-cyber-mint">
                  {PROFILE.name}
                </strong>
                , a Computer Science &amp; Engineering student at{' '}
                <span className="text-cream-50 underline decoration-cyber-mint/60 underline-offset-4">
                  {PROFILE.college}
                </span>{' '}
                in Hyderabad. I build end-to-end web products that pair reliable full-stack
                engineering with practical AI workflows—solving real problems across child safety,
                financial fraud pattern detection, citizen legal/RTI access, and placement guidance.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2.5 md:col-span-4">
              <div className="rounded-sm border border-cyber-mint/35 bg-charcoal-950/90 p-3 text-center shadow-[inset_0_0_12px_rgba(110,231,183,0.1)]">
                <p className="neon-text-mint font-display text-2xl font-bold text-cyber-mint">06</p>
                <p className="hud-label mt-1 text-[9px] text-cream-200">LIVE PROJECTS</p>
              </div>
              <div className="rounded-sm border border-sage-400/35 bg-charcoal-950/90 p-3 text-center">
                <p className="neon-text-cream font-display text-2xl font-bold text-cream-glow">
                  09
                </p>
                <p className="hud-label mt-1 text-[9px] text-cream-200">HACKATHONS</p>
              </div>
              <div className="rounded-sm border border-cyber-teal/35 bg-charcoal-950/90 p-3 text-center">
                <p className="font-display text-2xl font-bold text-cyber-teal">08</p>
                <p className="hud-label mt-1 text-[9px] text-cream-200">CERTS</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Two Core Skill Pillars */}
        <div className="grid gap-6 lg:grid-cols-2">
          {SKILL_TRACKS.map((track, idx) => {
            const Icon = idx === 0 ? Layers : Cpu;
            return (
              <motion.div
                key={track.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="neon-card group rounded-md border border-cyber-mint/30 bg-charcoal-900/85 p-6 hover:border-cyber-mint/70"
              >
                <div className="relative z-10 flex items-start justify-between gap-4">
                  <div>
                    <span className="hud-label neon-text-mint text-[10px] text-cyber-mint">
                      {track.code}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-semibold text-cream-50 group-hover:text-cream-glow">
                      {track.title}
                    </h3>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-cyber-mint/45 bg-charcoal-950 text-cyber-mint shadow-sage-glow transition-transform group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                <p className="relative z-10 mt-3 text-sm leading-relaxed text-cream-300">
                  {track.summary}
                </p>

                <div className="relative z-10 mt-5 flex flex-wrap gap-2">
                  {track.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-charcoal-700 bg-charcoal-950/90 px-2.5 py-1 font-mono text-xs text-cream-100 transition-all group-hover:border-cyber-mint/40 hover:!border-cyber-mint hover:text-cyber-mint hover:shadow-[0_0_12px_rgba(110,231,183,0.22)]"
                    >
                      <Code2 className="h-3 w-3 text-cyber-mint" />
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
