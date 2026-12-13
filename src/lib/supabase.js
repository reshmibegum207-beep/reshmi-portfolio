import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');

export const supabase =
  SUPABASE_URL &&
  SUPABASE_ANON_KEY &&
  !SUPABASE_URL.includes('your-project-ref')
    ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

/**
 * Local deterministic ReshmiAI brain so the portfolio assistant remains
 * fully interactive even when the Express server or Gemini API is offline.
 */
export function getLocalReshmiAIReply(rawQuery) {
  const q = String(rawQuery || '').toLowerCase();

  if (
    q.includes('contact') ||
    q.includes('email') ||
    q.includes('phone') ||
    q.includes('linkedin') ||
    q.includes('github') ||
    q.includes('hire') ||
    q.includes('reach')
  ) {
    return [
      'Direct recruiter channels for Reshmi Begum:',
      '• Email: reshmibegum207@gmail.com',
      '• Phone: +91 9347202977',
      '• GitHub: https://github.com/reshmibegum207-beep',
      '• LinkedIn: https://www.linkedin.com/in/reshmi-begum-b155522b1',
      '• Location: Hyderabad, India (TKREC)',
      '',
      'You can also drop a message in the Contact terminal below or grab her 1-page PDF resume from the Hero panel.',
    ].join('\n');
  }

  if (q.includes('lumo') || q.includes('child')) {
    return 'LumoUs (Flagship) is an interactive child safety awareness game built with React and deployed on Vercel: https://lumo-us.vercel.app/';
  }

  if (q.includes('fraud') || q.includes('graph')) {
    return 'FraudGraph AI (Flagship) uncovers hidden transaction rings, entity links, and anomalous network patterns to detect fraud: https://nimble-trace-graph-pro.base44.app/';
  }

  if (q.includes('civic') || /\brti\b/.test(q) || q.includes('scheme')) {
    return 'AI Civic Action Engine (Flagship) guides citizens through civic/criminal case workflows, RTI drafting, and central government scheme applications: https://ai-civic-engine.vercel.app/';
  }

  if (q.includes('phish')) {
    return 'Phishing Evidence analyzes everyday social scams and suspicious interactions to surface clear fraud evidence: https://chatgpt.com/share/6aa34bb3-fa40-83ee-b12d-e7fbf9e33e36?ogimg=plain';
  }

  if (q.includes('f1') || q.includes('paddock') || q.includes('formula')) {
    return 'F1 Paddock visualizes live Formula 1 race telemetry and driver statistics: https://f1-paddock.ai.studio';
  }

  if (q.includes('pegasus') || q.includes('placement')) {
    return 'Pegasus Chatbot provides structured campus placement guidance and interview readiness support: https://cdn.botpress.cloud/webchat/v5.0/shareable.html?configUrl=https://files.bpcontent.cloud/2026/09/10/08/20260910083731-EET7ZB8Z.json';
  }

  if (q.includes('project') || q.includes('flagship') || q.includes('build') || q.includes('portfolio')) {
    return [
      'Reshmi has shipped 6 live builds (3 Flagship):',
      '1. LumoUs [Flagship] — Child safety awareness game (lumo-us.vercel.app)',
      '2. FraudGraph AI [Flagship] — Transaction fraud & network pattern detection',
      '3. AI Civic Action Engine [Flagship] — Civic/criminal guidance, RTI drafts & central schemes',
      '4. Phishing Evidence — Everyday social fraud detection',
      '5. F1 Paddock — Live Formula 1 data & driver visualization',
      '6. Pegasus Chatbot — Placement guidance chatbot',
    ].join('\n');
  }

  if (q.includes('skill') || q.includes('stack') || q.includes('tech') || q.includes('react') || q.includes('node')) {
    return [
      'Reshmi builds across Full-Stack Engineering & Applied AI:',
      '• Full-Stack: React, Vite, Tailwind CSS, Node.js, Express, Supabase / PostgreSQL, REST APIs, Git/GitHub, Vercel & Render.',
      '• AI & Data: Generative AI & LLM Workflows, Prompt Engineering, AI Agents & Chatbots, Fraud & Network Pattern Detection, ML Fundamentals, Data Science & Analytics, UiPath Automation.',
    ].join('\n');
  }

  if (q.includes('hackathon') || q.includes('event') || q.includes('win') || q.includes('tkrec') || q.includes('award')) {
    return [
      'Highlights across 9 hackathons, wins & tech events:',
      '• 1st Place — SKHYKR 2K26 (Hidden Truth), TKR College of Engineering & Technology (Feb 17–18, 2026)',
      '• Winner & Coordinator — Six-Day Workshop on Generative AI, TKREC CSE & GenAI Pioneer (Sept 7–12, 2026)',
      '• Plus VISTERA 2026 (36h National Hackathon), QuantumArena at TKREC, SHINORA-26, SPECTRUM 2K25, AI Impact on Cyber Security, FABRIX INSIDE 2.0 (Microsoft Office Hyd), and Kalam’s Space Convention 2K25.',
    ].join('\n');
  }

  if (q.includes('cert') || q.includes('credential') || q.includes('course')) {
    return [
      'Reshmi holds 8 verified industry certifications:',
      '1. Career Essentials in Generative AI — Microsoft & LinkedIn Learning',
      '2. Databricks Accredited Generative AI Fundamentals — Databricks Academy',
      '3. Introduction to Modern AI — Cisco Networking Academy',
      '4. Prompt Engineering for Everyone (AI0117EN) — Cognitive Class / IBM',
      '5. Introduction to Automation — UiPath',
      '6. Data Science & Analytics — HP LIFE / HP Foundation',
      '7. Intro to Machine Learning — Kaggle',
      '8. What Is Generative AI? — LinkedIn Learning',
    ].join('\n');
  }

  return [
    "I'm ReshmiAI! Ask me about Reshmi Begum's:",
    '• 3 Flagship & 3 Specialized Projects (LumoUs, FraudGraph AI, AI Civic Action Engine, F1 Paddock, Phishing Evidence, Pegasus)',
    '• Full-Stack & Applied AI Tech Stack',
    '• Hackathon Wins (1st Place SKHYKR 2K26, GenAI Workshop Winner at TKREC)',
    '• 8 Industry Certifications & Recruiter Contact Details',
  ].join('\n');
}

function logChatFallbackToSupabase(sessionId, userMessage, botReply, provider) {
  if (!supabase) return;
  supabase
    .from('chatbot_logs')
    .insert([
      {
        session_id: sessionId || 'client-session',
        user_message: userMessage,
        bot_reply: botReply,
        provider,
      },
    ])
    .then(({ error }) => {
      if (error) console.warn('[Supabase chatbot_logs fallback]:', error.message);
    })
    .catch(() => {});
}

/**
 * Sends a chat prompt to the Express API first, seamlessly falling back to
 * the local ReshmiAI brain + direct Supabase logging if API is unreachable.
 */
export async function sendChatMessage({ message, history = [], sessionId }) {
  const endpoint = API_BASE_URL ? `${API_BASE_URL}/api/chat` : '/api/chat';

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7000);

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, history, sessionId }),
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (response.ok) {
      const data = await response.json();
      if (data?.reply) {
        return { reply: data.reply, provider: data.provider || 'api' };
      }
    }
  } catch {
    // Fall back silently to client-side engine
  }

  const fallbackReply = getLocalReshmiAIReply(message);
  logChatFallbackToSupabase(sessionId, message, fallbackReply, 'client-fallback');
  return { reply: fallbackReply, provider: 'client-fallback' };
}

/**
 * Submits a contact form message to the Express API first; if offline, falls back
 * to direct Supabase insert (if configured) or surfaces a clear status for mailto fallback.
 */
export async function submitContactMessage({ name, email, subject, message }) {
  const endpoint = API_BASE_URL ? `${API_BASE_URL}/api/contact` : '/api/contact';

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7000);

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, subject, message }),
      signal: controller.signal,
    });
    clearTimeout(timer);

    const data = await response.json().catch(() => ({}));
    if (response.ok && data?.ok) {
      return {
        ok: true,
        mode: data.stored ? 'api-supabase' : 'api-received',
        message: data.message || 'Message received successfully.',
      };
    }
    if (response.status >= 400 && response.status < 500) {
      return {
        ok: false,
        mode: 'validation',
        message: data.error || 'Please check your input fields.',
      };
    }
  } catch {
    // Backend offline; attempt direct Supabase client fallback
  }

  if (supabase) {
    const { error } = await supabase.from('contact_messages').insert([
      {
        name: name.trim(),
        email: email.trim(),
        subject: (subject || 'Portfolio Inquiry').trim(),
        message: message.trim(),
        source: 'client_supabase_fallback',
      },
    ]);

    if (!error) {
      return {
        ok: true,
        mode: 'supabase-direct',
        message: 'Message saved directly to Supabase. Reshmi will respond soon!',
      };
    }
  }

  return {
    ok: true,
    mode: 'offline-ready',
    message:
      'Backend API is not connected in this preview—click "Open Email Client" below or email reshmibegum207@gmail.com directly to ensure immediate delivery.',
  };
}
