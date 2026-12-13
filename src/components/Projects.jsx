import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Github, Sparkles, Star, Terminal } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

const FILTERS = [
  { id: 'all', label: 'All Projects', count: PROJECTS.length },
  {
    id: 'flagship',
    label: 'Flagship',
    count: PROJECTS.filter((p) => p.flagship).length,
  },
];

export default function Projects() {
  const [filter, setFilter] = useState('all');

  const visibleProjects =
    filter === 'flagship' ? PROJECTS.filter((project) => project.flagship) : PROJECTS;

  return (
    <section id="projects" className="border-b border-cyber-mint/15 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Controls */}
        <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="hud-label neon-text-mint text-cyber-mint">
              02 // DEPLOYED SYSTEMS &amp; BUILDS
            </p>
            <h2 className="neon-text-cream mt-2 font-display text-3xl font-bold text-cream-50 sm:text-4xl">
              Featured{' '}
              <span className="neon-text-mint font-serif italic font-normal text-cyber-mint">
                Projects
              </span>
            </h2>
            <p className="mt-2 max-w-xl text-sm text-cream-300">
              Six live applications spanning child safety, fraud network graphs, civic AI legal
              access, social scam detection, Formula 1 telemetry, and placement automation.
            </p>
          </div>

          <div
            className="inline-flex self-start rounded-sm border border-cyber-mint/35 bg-charcoal-900/90 p-1 shadow-sage-glow"
            role="tablist"
            aria-label="Project Filter"
          >
            {FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`relative rounded-sm px-4 py-2 font-mono text-xs transition-colors ${
                    active ? 'text-charcoal-950' : 'text-cream-200 hover:text-cyber-mint'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-sm bg-gradient-to-r from-cyber-mint via-sage-300 to-cream-glow shadow-[0_0_16px_rgba(110,231,183,0.45)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5 font-semibold">
                    {tab.label}
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] ${
                        active
                          ? 'bg-charcoal-950/20 text-charcoal-950'
                          : 'bg-charcoal-800 text-cyber-mint'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.28 }}
                className={`neon-card group flex flex-col justify-between rounded-md border bg-charcoal-900/90 ${
                  project.flagship
                    ? 'border-cyber-mint/55 hover:border-cyber-mint'
                    : 'border-charcoal-700 hover:border-cyber-mint/60'
                }`}
              >
                {/* Holographic Top-Edge Neon Accent Strip */}
                <div
                  className={`h-[2px] w-full ${
                    project.flagship
                      ? 'bg-gradient-to-r from-cyber-mint via-cream-glow to-cyber-teal shadow-[0_0_12px_rgba(110,231,183,0.75)]'
                      : 'bg-gradient-to-r from-transparent via-sage-400/70 to-transparent group-hover:via-cyber-mint'
                  }`}
                />

                <div className="relative z-10 flex flex-1 flex-col justify-between p-5">
                  <div>
                    {/* Top HUD Row */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-cyber-mint/90">
                        <Terminal className="h-3 w-3" />
                        {project.code}
                      </span>
                      {project.flagship ? (
                        <span className="inline-flex items-center gap-1 rounded-sm border border-cyber-mint/65 bg-cyber-mint/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-cyber-mint shadow-[0_0_14px_rgba(110,231,183,0.35)]">
                          <Sparkles className="h-2.5 w-2.5 animate-pulse text-cream-glow" />
                          Flagship
                          <Star className="h-2.5 w-2.5 fill-cyber-mint" />
                        </span>
                      ) : (
                        <span className="rounded-sm border border-charcoal-700 bg-charcoal-950 px-2 py-0.5 font-mono text-[10px] text-cream-300">
                          Live Build
                        </span>
                      )}
                    </div>

                    {/* Category & Title */}
                    <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-sage-300">
                      {project.category}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-cream-50 transition-colors group-hover:neon-text-mint group-hover:text-cyber-mint">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="mt-2.5 text-sm leading-relaxed text-cream-200/95">
                      {project.description}
                    </p>

                    {/* Luminous Stack Chips */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-sm border border-charcoal-700 bg-charcoal-950/90 px-2 py-0.5 font-mono text-[10px] text-cream-200 transition-colors group-hover:border-cyber-mint/35 group-hover:text-cream-glow"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Footer */}
                  <div className="mt-6 flex items-center gap-2.5 border-t border-cyber-mint/15 pt-4">
                    <motion.a
                      whileTap={{ scale: 0.97 }}
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-cyber inline-flex flex-1 items-center justify-center gap-1.5 rounded-sm border border-cyber-mint/65 bg-cyber-mint/15 px-3 py-2 font-mono text-xs font-semibold text-cyber-mint hover:bg-cyber-mint hover:text-charcoal-950"
                    >
                      Live Demo
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </motion.a>
                    <motion.a
                      whileTap={{ scale: 0.97 }}
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} GitHub Profile`}
                      className="btn-cyber-ghost inline-flex items-center justify-center gap-1.5 rounded-sm border border-charcoal-700 bg-charcoal-950 px-3 py-2 font-mono text-xs text-cream-200 hover:border-cyber-mint/60 hover:text-cyber-mint"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                    </motion.a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
