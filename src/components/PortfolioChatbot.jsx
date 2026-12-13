import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Send, Sparkles, X } from 'lucide-react';
import { CHATBOT_QUICK_PROMPTS } from '../data/portfolioData';
import { sendChatMessage } from '../lib/supabase';

const INITIAL_MESSAGE = {
  id: 'welcome',
  role: 'assistant',
  content:
    "Hi! I'm ReshmiAI. Ask me about Reshmi Begum's 6 live projects, full-stack & AI stack, TKREC hackathon wins, 8 certifications, or contact details.",
  provider: 'system',
};

function renderFormattedLine(line) {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const parts = line.split(urlRegex);
  return parts.map((part, idx) => {
    if (part.match(/^https?:\/\//)) {
      return (
        <a
          key={idx}
          href={part}
          target="_blank"
          rel="noreferrer"
          className="text-cyber-mint underline decoration-cyber-mint/60 underline-offset-2 hover:text-cream-glow"
        >
          {part}
        </a>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export default function PortfolioChatbot({ isOpen, setIsOpen }) {
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId] = useState(
    () => `session-${Math.random().toString(36).slice(2, 10)}`
  );
  const endRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSend = async (rawText) => {
    const trimmed = String(rawText ?? input).trim();
    if (!trimmed || loading) return;

    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    const { reply, provider } = await sendChatMessage({
      message: trimmed,
      history: nextHistory.map(({ role, content }) => ({ role, content })),
      sessionId,
    });

    setMessages((prev) => [
      ...prev,
      {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: reply,
        provider,
      },
    ]);
    setLoading(false);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {/* Floating Launcher Button with Pulsing Holographic Ring */}
      <AnimatePresence>
        {!isOpen && (
          <div className="relative">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1 animate-pulse rounded-sm bg-gradient-to-r from-cyber-mint/45 via-cream-glow/30 to-cyber-teal/45 blur-md"
            />
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.85, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 10 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setIsOpen(true)}
              aria-label="Open ReshmiAI Assistant"
              className="btn-cyber group relative flex items-center gap-2.5 rounded-sm border border-cyber-mint/80 bg-charcoal-900/95 px-4 py-3 font-mono text-xs font-semibold text-cream-50 backdrop-blur-md hover:bg-cyber-mint hover:text-charcoal-950"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyber-mint opacity-80" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyber-green shadow-[0_0_8px_#4ade80] group-hover:bg-charcoal-950" />
              </span>
              <Bot className="h-4 w-4 text-cyber-mint group-hover:text-charcoal-950" />
              <span>Ask ReshmiAI</span>
            </motion.button>
          </div>
        )}
      </AnimatePresence>

      {/* Interactive Chatbot Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="hud-frame flex h-[515px] w-[calc(100vw-2.5rem)] max-w-[395px] flex-col overflow-hidden rounded-md border border-cyber-mint/60 bg-charcoal-900/95 shadow-neon-intense backdrop-blur-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-cyber-mint/30 bg-charcoal-950 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-sm border border-cyber-mint/60 bg-cyber-mint/15 text-cyber-mint shadow-sage-glow">
                  <Sparkles className="h-4 w-4 text-cream-glow" />
                </span>
                <div>
                  <p className="neon-text-mint font-mono text-xs font-bold tracking-wider text-cream-50">
                    RESHMI.AI
                  </p>
                  <p className="font-mono text-[10px] text-cyber-mint/85">
                    PORTFOLIO &amp; RECRUITER AGENT
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close ReshmiAI"
                className="rounded-sm border border-charcoal-700 p-1.5 text-cream-300 transition-colors hover:border-cyber-mint hover:text-cyber-mint"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Quick Prompt Chips */}
            <div className="flex gap-1.5 overflow-x-auto border-b border-cyber-mint/20 bg-charcoal-950/75 px-3 py-2">
              {CHATBOT_QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleSend(prompt)}
                  className="shrink-0 rounded-sm border border-cyber-mint/35 bg-charcoal-900 px-2.5 py-1 font-mono text-[10px] text-sage-200 transition-all hover:border-cyber-mint hover:text-cyber-mint hover:shadow-[0_0_10px_rgba(110,231,183,0.25)]"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Message Thread */}
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-sm border px-3.5 py-2.5 text-xs leading-relaxed ${
                      msg.role === 'user'
                        ? 'border-cyber-mint/60 bg-gradient-to-br from-cyber-mint/20 to-sage-900/45 text-cream-50 shadow-[0_0_16px_rgba(110,231,183,0.2)]'
                        : 'border-cyber-mint/25 bg-charcoal-950/95 text-cream-100 shadow-[0_0_14px_rgba(143,169,139,0.12)]'
                    }`}
                  >
                    {msg.content.split('\n').map((line, i) => (
                      <p key={i} className={i > 0 ? 'mt-1.5' : ''}>
                        {renderFormattedLine(line)}
                      </p>
                    ))}
                  </div>
                  {msg.role === 'assistant' && msg.provider && msg.provider !== 'system' && (
                    <span className="mt-1 font-mono text-[9px] uppercase tracking-wider text-cyber-mint/70">
                      via {msg.provider}
                    </span>
                  )}
                </div>
              ))}

              {loading && (
                <div className="flex items-start">
                  <div className="rounded-sm border border-cyber-mint/40 bg-charcoal-950/95 px-3.5 py-2.5 font-mono text-xs text-cyber-mint shadow-sage-glow">
                    Synthesizing response...
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2 border-t border-cyber-mint/25 bg-charcoal-950 p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills, certs..."
                className="flex-1 rounded-sm border border-charcoal-700 bg-charcoal-900 px-3 py-2 text-xs text-cream-50 placeholder-cream-400/60 transition-all focus:border-cyber-mint focus:outline-none focus:shadow-[0_0_20px_rgba(110,231,183,0.3)]"
              />
              <motion.button
                whileTap={{ scale: 0.97 }}
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send Message"
                className="btn-cyber inline-flex h-8 w-8 items-center justify-center rounded-sm border border-cyber-mint bg-gradient-to-br from-cyber-mint to-sage-300 text-charcoal-950 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="h-3.5 w-3.5" />
              </motion.button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
