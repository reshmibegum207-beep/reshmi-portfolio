import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Download, Menu, Sparkles, Terminal, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'About', href: '#about', code: '01' },
  { label: 'Projects', href: '#projects', code: '02' },
  { label: 'Credentials', href: '#credentials', code: '03' },
  { label: 'Contact', href: '#contact', code: '04' },
];

export default function Navbar({ onOpenChat }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-charcoal-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Monogram */}
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Reshmi Begum Home"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-sm border border-cyber-mint/50 bg-charcoal-900 font-mono text-sm font-semibold text-cream-50 shadow-sage-glow transition-all group-hover:border-cyber-mint group-hover:text-cyber-mint group-hover:shadow-neon-intense">
            {PROFILE.monogram}
            <span className="absolute -right-1 -top-1 flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyber-mint opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyber-green shadow-[0_0_8px_#4ade80]" />
            </span>
          </span>
          <div className="hidden sm:block">
            <p className="font-display text-sm font-semibold tracking-wide text-cream-50 transition-colors group-hover:text-cream-glow">
              {PROFILE.name}
            </p>
            <p className="hud-label text-[10px] text-cyber-mint/85">
              TKREC • FULL-STACK &amp; AI
            </p>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative flex items-center gap-1.5 py-1 text-sm font-medium text-cream-200 transition-all hover:text-cyber-mint"
            >
              <span className="font-mono text-[10px] text-sage-400/90 transition-colors group-hover:text-cyber-mint">
                {item.code}.
              </span>
              <span className="group-hover:neon-text-mint">{item.label}</span>
              <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-gradient-to-r from-cyber-mint via-cream-glow to-cyber-teal transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 md:flex">
          <motion.a
            whileTap={{ scale: 0.97 }}
            href={PROFILE.resumeUrl}
            download="Reshmi_Begum_Resume.pdf"
            className="btn-cyber-ghost inline-flex items-center gap-1.5 rounded-sm border border-cream-50/20 bg-charcoal-900/90 px-3 py-1.5 font-mono text-xs text-cream-100 hover:border-cyber-mint/60 hover:text-cyber-mint"
          >
            <Download className="h-3.5 w-3.5" />
            Resume
          </motion.a>
          <motion.button
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={onOpenChat}
            className="btn-cyber inline-flex items-center gap-1.5 rounded-sm border border-cyber-mint/70 bg-gradient-to-r from-sage-500/30 via-cyber-mint/20 to-cyber-teal/25 px-3.5 py-1.5 font-mono text-xs font-semibold text-cyber-mint hover:text-cream-glow"
          >
            <Sparkles className="h-3.5 w-3.5 text-cream-glow" />
            Ask ReshmiAI
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-sm border border-cyber-mint/35 bg-charcoal-900 p-2 text-cream-50 shadow-sage-glow md:hidden"
          aria-label="Toggle Menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Glowing Bottom Neon Hairline */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyber-mint/65 to-transparent shadow-[0_0_12px_rgba(110,231,183,0.45)]" />

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-b border-cyber-mint/25 bg-charcoal-900/95 backdrop-blur-xl md:hidden"
          >
            <div className="space-y-2 px-4 py-4">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-sm border border-transparent px-3 py-2 text-sm text-cream-100 hover:border-cyber-mint/35 hover:bg-charcoal-800 hover:text-cyber-mint"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-sage-300">//{item.code}</span>
                </a>
              ))}
              <div className="grid grid-cols-2 gap-2 pt-2">
                <a
                  href={PROFILE.resumeUrl}
                  download="Reshmi_Begum_Resume.pdf"
                  onClick={() => setMobileOpen(false)}
                  className="btn-cyber-ghost inline-flex items-center justify-center gap-1.5 rounded-sm border border-cream-50/20 bg-charcoal-950 px-3 py-2 font-mono text-xs text-cream-100"
                >
                  <Download className="h-3.5 w-3.5" />
                  Resume PDF
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenChat();
                  }}
                  className="btn-cyber inline-flex items-center justify-center gap-1.5 rounded-sm border border-cyber-mint/60 bg-cyber-mint/15 px-3 py-2 font-mono text-xs text-cyber-mint"
                >
                  <Terminal className="h-3.5 w-3.5" />
                  ReshmiAI
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
