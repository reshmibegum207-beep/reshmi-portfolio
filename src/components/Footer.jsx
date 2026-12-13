import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="relative bg-charcoal-950/95 py-8">
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-cyber-mint/60 to-transparent shadow-[0_0_12px_rgba(110,231,183,0.4)]" />
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-sm border border-cyber-mint/50 bg-charcoal-900 font-mono text-xs font-bold text-cyber-mint shadow-sage-glow">
            {PROFILE.monogram}
          </span>
          <div>
            <p className="font-display text-sm font-semibold text-cream-50">{PROFILE.name}</p>
            <p className="font-mono text-[11px] text-cream-400">
              {PROFILE.college} • {PROFILE.location}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-5 font-mono text-xs text-cream-300">
          <a href="#about" className="transition-colors hover:text-cyber-mint">
            About
          </a>
          <a href="#projects" className="transition-colors hover:text-cyber-mint">
            Projects
          </a>
          <a href="#credentials" className="transition-colors hover:text-cyber-mint">
            Credentials
          </a>
          <a href="#contact" className="transition-colors hover:text-cyber-mint">
            Contact
          </a>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-sm border border-charcoal-700 bg-charcoal-900 p-2 text-cream-200 transition-all hover:border-cyber-mint hover:text-cyber-mint hover:shadow-sage-glow"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="rounded-sm border border-charcoal-700 bg-charcoal-900 p-2 text-cream-200 transition-all hover:border-cyber-mint hover:text-cyber-mint hover:shadow-sage-glow"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="rounded-sm border border-charcoal-700 bg-charcoal-900 p-2 text-cream-200 transition-all hover:border-cyber-mint hover:text-cyber-mint hover:shadow-sage-glow"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
