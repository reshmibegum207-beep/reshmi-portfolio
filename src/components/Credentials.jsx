import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, BadgeCheck, Calendar, Sparkles, Trophy } from 'lucide-react';
import { CERTIFICATIONS, HACKATHONS_EVENTS } from '../data/portfolioData';

export default function Credentials() {
  const [activeSection, setActiveSection] = useState('all');

  return (
    <section id="credentials" className="border-b border-cyber-mint/15 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="hud-label neon-text-mint text-cyber-mint">
              03 // VERIFIED TRACK RECORD
            </p>
            <h2 className="neon-text-cream mt-2 font-display text-3xl font-bold text-cream-50 sm:text-4xl">
              Hackathons, Events &amp;{' '}
              <span className="neon-text-mint font-serif italic font-normal text-cyber-mint">
                Certifications
              </span>
            </h2>
          </div>

          <div className="inline-flex self-start rounded-sm border border-cyber-mint/35 bg-charcoal-900/90 p-1 shadow-sage-glow">
            {[
              { id: 'all', label: 'Show All' },
              { id: 'events', label: `Hackathons (${HACKATHONS_EVENTS.length})` },
              { id: 'certs', label: `Certifications (${CERTIFICATIONS.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveSection(tab.id)}
                className={`rounded-sm px-3 py-1.5 font-mono text-xs transition-all ${
                  activeSection === tab.id
                    ? 'bg-gradient-to-r from-cyber-mint via-sage-300 to-cream-glow font-semibold text-charcoal-950 shadow-[0_0_14px_rgba(110,231,183,0.4)]'
                    : 'text-cream-200 hover:text-cyber-mint'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-12">
          {/* Hackathons, Competitions & Tech Events with Glowing Timeline Connector Nodes */}
          <AnimatePresence>
            {(activeSection === 'all' || activeSection === 'events') && (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="mb-6 flex items-center gap-2.5">
                  <Trophy className="h-5 w-5 text-cyber-mint drop-shadow-[0_0_8px_rgba(110,231,183,0.65)]" />
                  <h3 className="font-display text-xl font-semibold text-cream-50">
                    Hackathons, Competitions &amp; Tech Events
                  </h3>
                  <span className="rounded-sm border border-cyber-mint/45 bg-charcoal-900 px-2 py-0.5 font-mono text-[11px] text-cyber-mint shadow-sage-glow">
                    09
                  </span>
                </div>

                {/* Glowing Timeline Connector Rail */}
                <div className="relative pl-6 sm:pl-8">
                  <div
                    aria-hidden="true"
                    className="absolute bottom-2 left-2 top-2 w-[2px] bg-gradient-to-b from-cyber-mint via-sage-400/55 to-cyber-teal/20 shadow-[0_0_10px_rgba(110,231,183,0.45)] sm:left-3"
                  />

                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {HACKATHONS_EVENTS.map((ev, idx) => (
                      <motion.div
                        key={ev.id}
                        whileHover={{ y: -3 }}
                        className={`neon-card relative rounded-md border p-4 ${
                          ev.featured
                            ? 'border-cyber-mint/60 bg-sage-900/25'
                            : 'border-charcoal-700 bg-charcoal-900/85 hover:border-cyber-mint/50'
                        }`}
                      >
                        {/* Timeline Connector Beacon Node */}
                        <span
                          aria-hidden="true"
                          className={`absolute -left-[22px] top-5 flex h-3.5 w-3.5 items-center justify-center rounded-full sm:-left-[26px] ${
                            ev.featured ? 'bg-cyber-mint/25' : 'bg-charcoal-900'
                          }`}
                        >
                          {ev.featured && (
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyber-mint opacity-75" />
                          )}
                          <span
                            className={`h-2 w-2 rounded-full ${
                              ev.featured
                                ? 'bg-cream-glow shadow-[0_0_10px_#6ee7b7]'
                                : 'bg-sage-400 shadow-[0_0_6px_rgba(143,169,139,0.7)]'
                            }`}
                          />
                        </span>

                        <div className="relative z-10 flex items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center gap-1 rounded-sm px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider ${
                              ev.featured
                                ? 'border border-cyber-mint/65 bg-cyber-mint/15 text-cyber-mint shadow-[0_0_12px_rgba(110,231,183,0.3)]'
                                : 'border border-charcoal-700 bg-charcoal-950 text-sage-200'
                            }`}
                          >
                            {ev.featured && (
                              <Sparkles className="h-2.5 w-2.5 text-cream-glow" />
                            )}
                            {ev.badge}
                          </span>
                          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-cream-300">
                            <Calendar className="h-3 w-3 text-sage-400" />
                            {ev.date}
                          </span>
                        </div>

                        <div className="relative z-10">
                          <div className="mt-3 flex items-baseline justify-between gap-2">
                            <h4 className="font-display text-base font-semibold leading-snug text-cream-50">
                              {ev.title}
                            </h4>
                            <span className="font-mono text-[10px] text-sage-400/70">
                              #{String(idx + 1).padStart(2, '0')}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-cream-300">
                            {ev.organizer}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Certifications with Illuminated HUD Ticks */}
          <AnimatePresence>
            {(activeSection === 'all' || activeSection === 'certs') && (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="mb-5 flex items-center gap-2.5">
                  <Award className="h-5 w-5 text-cream-glow drop-shadow-[0_0_8px_rgba(254,243,199,0.5)]" />
                  <h3 className="font-display text-xl font-semibold text-cream-50">
                    Verified Industry Certifications
                  </h3>
                  <span className="rounded-sm border border-cyber-mint/45 bg-charcoal-900 px-2 py-0.5 font-mono text-[11px] text-cyber-mint shadow-sage-glow">
                    08
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {CERTIFICATIONS.map((cert) => (
                    <motion.div
                      key={cert.id}
                      whileHover={{ y: -4 }}
                      className="hud-frame neon-card group flex flex-col justify-between rounded-md border border-charcoal-700 bg-charcoal-900/85 p-4 hover:border-cyber-mint/65"
                    >
                      <div className="relative z-10">
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-sm border border-cyber-mint/40 bg-cyber-mint/10 px-2 py-0.5 font-mono text-[10px] font-medium text-cyber-mint">
                            {cert.tag}
                          </span>
                          <BadgeCheck className="h-4 w-4 text-cyber-mint drop-shadow-[0_0_6px_rgba(110,231,183,0.6)] transition-transform group-hover:scale-110" />
                        </div>
                        <h4 className="mt-3 font-display text-sm font-semibold leading-snug text-cream-50 group-hover:text-cream-glow">
                          {cert.title}
                        </h4>
                      </div>

                      <div className="relative z-10 mt-4 border-t border-cyber-mint/15 pt-3">
                        <p className="text-xs font-medium text-sage-200">{cert.issuer}</p>
                        <p className="mt-0.5 font-mono text-[10px] text-cream-400">{cert.date}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
