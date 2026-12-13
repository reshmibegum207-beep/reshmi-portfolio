import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;

// Allowed CORS origins from FRONTEND_URL / FRONTEND_ORIGIN + local dev ports
const rawOrigins = [
  process.env.FRONTEND_URL,
  process.env.FRONTEND_ORIGIN,
  'http://localhost:5173',
  'http://127.0.0.1:5173',
]
  .filter(Boolean)
  .flatMap((entry) => entry.split(',').map((item) => item.trim()))
  .filter(Boolean);

const allowedOrigins = new Set(rawOrigins);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.has(origin) || origin.endsWith('.vercel.app')) {
        return callback(null, true);
      }
      return callback(new Error(`Origin ${origin} not allowed by CORS`));
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    credentials: true,
  })
);

app.use(express.json({ limit: '1mb' }));

// Supabase Client (prefers service role key, falls back to anon key if provided)
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;

const supabase =
  supabaseUrl &&
  supabaseKey &&
  !supabaseUrl.includes('your-project-ref')
    ? createClient(supabaseUrl, supabaseKey, {
        auth: { persistSession: false },
      })
    : null;

const GEMINI_API_KEY =
  process.env.GEMINI_API_KEY &&
  !process.env.GEMINI_API_KEY.includes('your-gemini-api-key')
    ? process.env.GEMINI_API_KEY
    : null;

const RESHMI_SYSTEM_PROMPT = `
You are ReshmiAI, the sharp, concise, recruiter-friendly AI portfolio assistant for Reshmi Begum.
Speak accurately using ONLY the verified facts below. Never invent metrics, employers, or links.

PROFILE:
- Name: Reshmi Begum
- Role: B.Tech CSE Student & Full-Stack Developer
- College: Teegala Krishna Reddy Engineering College (TKREC), Hyderabad, India
- Focus: Full-Stack Engineering & Applied AI Systems (recruiter-ready for internships, SWE, and AI engineering roles)
- Email: reshmibegum207@gmail.com
- Phone: +91 9347202977
- GitHub: https://github.com/reshmibegum207-beep
- LinkedIn: https://www.linkedin.com/in/reshmi-begum-b155522b1?utm_source=share_via&utm_content=profile&utm_medium=member_android
- Resume: Available directly via /resume.pdf on the portfolio.

SKILLS:
- Full-Stack Engineering: React, Vite, Tailwind CSS, Node.js, Express, Supabase / PostgreSQL, REST APIs, Git / GitHub, Vercel & Render deployment.
- Building with AI & Data: Generative AI & LLM Workflows, Prompt Engineering, AI Agents & Chatbots, Fraud & Network Pattern Detection, Machine Learning Fundamentals, Data Science & Analytics, Workflow Automation with UiPath.

6 PROJECTS:
1. LumoUs [Flagship] — Child safety awareness interactive game. Live: https://lumo-us.vercel.app/
2. FraudGraph AI [Flagship] — Detects transaction fraud by uncovering hidden patterns and network relationships. Live: https://nimble-trace-graph-pro.base44.app/
3. AI Civic Action Engine [Flagship] — Helps common people navigate civic and criminal cases, draft RTI applications, and apply for central government schemes. Live: https://ai-civic-engine.vercel.app/
4. Phishing Evidence — Detects fraud happening in everyday social life. Live: https://chatgpt.com/share/6aa34bb3-fa40-83ee-b12d-e7fbf9e33e36?ogimg=plain
5. F1 Paddock — Live data representation and visualization of Formula 1 telemetry, race data, and drivers. Live: https://f1-paddock.ai.studio
6. Pegasus Chatbot — Student placement guidance chatbot. Live: https://cdn.botpress.cloud/webchat/v5.0/shareable.html?configUrl=https://files.bpcontent.cloud/2026/09/10/08/20260910083731-EET7ZB8Z.json

9 HACKATHONS, COMPETITIONS & TECH EVENTS:
1. Six-Day Workshop on Generative AI — Winner & Coordinator | TKREC CSE Dept & GenAI Pioneer | Sept 7–12, 2026
2. SKHYKR 2K26 (Hidden Truth) — 1st Place | TKR College of Engineering and Technology (CSE) | Feb 17–18, 2026
3. VISTERA 2026 — 36-Hour National Hackathon | CSE (AI&ML) & ISTE Student Chapter | 2026
4. QuantumArena at TKREC | Teegala Krishna Reddy Engineering College | TKREC
5. SHINORA-26 Idea Presentation | TKREC ECE Dept (2-Day National Level Tech Fest) | Mar 13–14, 2026
6. AI Impact on Cyber Security Session | TKREC CSE Dept & TechSprint Club (National Cybersecurity Awareness Month) | Oct 3, 2026
7. SPECTRUM 2K25 (AI - Mirror Challenge) | TKRCET CSE Dept | Nov 24–25, 2025
8. FABRIX INSIDE 2.0 | Microsoft Fabric User Group Hyderabad (MFUGHYD) & Student Nexus at Microsoft Office | Oct 25, 2025
9. Kalam's Space Convention 2K25 | Kalam's Institute of Youth Excellence (ISRO Space Tutor) at GMR Convention, Hyderabad | Oct 15, 2025

8 CERTIFICATIONS:
1. Career Essentials in Generative AI by Microsoft and LinkedIn — Microsoft & LinkedIn Learning (Sept 9, 2026)
2. Databricks Accredited Generative AI Fundamentals — Databricks Academy (Sept 9, 2026)
3. Introduction to Modern AI — Cisco Networking Academy (Sept 9, 2026)
4. Prompt Engineering for Everyone (AI0117EN) — Cognitive Class / IBM Developer Skills Network (Sept 10, 2026)
5. Introduction to Automation — UiPath (Sept 8, 2026)
6. Data Science & Analytics — HP LIFE / HP Foundation (Sept 11, 2026)
7. Intro to Machine Learning — Kaggle (Sept 11, 2026)
8. What Is Generative AI? — LinkedIn Learning (Sept 9, 2026)

Keep answers structured, crisp, and under 160 words unless asked for full details.
`.trim();

/**
 * Deterministic rule-based fallback reply covering Reshmi's complete profile,
 * projects, skills, contact details, TKREC hackathons, and 8 certifications.
 */
function generateFallbackReply(rawQuery) {
  const q = rawQuery.toLowerCase();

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
      'You can reach Reshmi Begum directly via:',
      '• Email: reshmibegum207@gmail.com',
      '• Phone: +91 9347202977',
      '• GitHub: https://github.com/reshmibegum207-beep',
      '• LinkedIn: https://www.linkedin.com/in/reshmi-begum-b155522b1',
      '• Location: Hyderabad, India (Teegala Krishna Reddy Engineering College)',
      '',
      'You can also send a message through the Contact form below or download her resume from the Hero section.',
    ].join('\n');
  }

  if (q.includes('lumo') || q.includes('child')) {
    return 'LumoUs (Flagship Project) is an interactive child safety awareness game built by Reshmi Begum. Live demo: https://lumo-us.vercel.app/';
  }

  if (q.includes('fraud') || q.includes('graph')) {
    return 'FraudGraph AI (Flagship Project) detects transaction fraud by uncovering hidden network patterns and suspicious entity links. Live demo: https://nimble-trace-graph-pro.base44.app/';
  }

  if (q.includes('civic') || /\brti\b/.test(q) || q.includes('scheme')) {
    return 'AI Civic Action Engine (Flagship Project) assists citizens with civic and criminal case guidance, RTI drafts, and central government scheme applications. Live demo: https://ai-civic-engine.vercel.app/';
  }

  if (q.includes('phish')) {
    return 'Phishing Evidence detects fraud and deceptive patterns happening in everyday social life. Explore it here: https://chatgpt.com/share/6aa34bb3-fa40-83ee-b12d-e7fbf9e33e36?ogimg=plain';
  }

  if (q.includes('f1') || q.includes('paddock') || q.includes('formula')) {
    return 'F1 Paddock delivers live data representation and interactive visualizations of Formula 1 race telemetry and drivers. Live link: https://f1-paddock.ai.studio';
  }

  if (q.includes('pegasus') || q.includes('placement')) {
    return 'Pegasus Chatbot is an automated placement guidance assistant built for students. Try it live: https://cdn.botpress.cloud/webchat/v5.0/shareable.html?configUrl=https://files.bpcontent.cloud/2026/09/10/08/20260910083731-EET7ZB8Z.json';
  }

  if (q.includes('project') || q.includes('flagship') || q.includes('build') || q.includes('work')) {
    return [
      'Reshmi has built 6 deployed projects (including 3 Flagship systems):',
      '1. LumoUs [Flagship] — Child safety awareness game (lumo-us.vercel.app)',
      '2. FraudGraph AI [Flagship] — Transaction fraud & network pattern detection',
      '3. AI Civic Action Engine [Flagship] — Civic/criminal guidance, RTI drafts & central schemes (ai-civic-engine.vercel.app)',
      '4. Phishing Evidence — Everyday social fraud detection',
      '5. F1 Paddock — Live Formula 1 data & driver visualization',
      '6. Pegasus Chatbot — Student placement guidance chatbot',
    ].join('\n');
  }

  if (q.includes('skill') || q.includes('stack') || q.includes('tech') || q.includes('react') || q.includes('ai')) {
    return [
      "Reshmi's core technical stack spans two pillars:",
      '• Full-Stack Engineering: React, Vite, Tailwind CSS, Node.js, Express, Supabase / PostgreSQL, REST APIs, Git/GitHub, Vercel & Render deployment.',
      '• Applied AI & Data: Generative AI & LLM Workflows, Prompt Engineering, AI Agents & Chatbots, Fraud & Network Pattern Detection, Machine Learning Fundamentals, Data Science & Analytics, and UiPath Automation.',
    ].join('\n');
  }

  if (q.includes('hackathon') || q.includes('event') || q.includes('winner') || q.includes('tkrec') || q.includes('award') || q.includes('competition')) {
    return [
      'Reshmi has 9 notable hackathons, wins & tech events, including:',
      '• 1st Place — SKHYKR 2K26 (Hidden Truth) at TKR College of Engineering & Technology (Feb 17–18, 2026)',
      '• Winner & Coordinator — Six-Day Workshop on Generative AI at TKREC CSE & GenAI Pioneer (Sept 7–12, 2026)',
      '• VISTERA 2026 (36-Hour National Hackathon), QuantumArena at TKREC, SHINORA-26 Idea Presentation, SPECTRUM 2K25 (AI - Mirror Challenge), AI Impact on Cyber Security Session, FABRIX INSIDE 2.0 (at Microsoft Office Hyderabad), and Kalam’s Space Convention 2K25.',
    ].join('\n');
  }

  if (q.includes('cert') || q.includes('credential') || q.includes('course') || q.includes('microsoft') || q.includes('databricks') || q.includes('ibm')) {
    return [
      'Reshmi holds 8 verified industry certifications (Sept 2026):',
      '1. Career Essentials in Generative AI — Microsoft & LinkedIn Learning',
      '2. Accredited Generative AI Fundamentals — Databricks Academy',
      '3. Introduction to Modern AI — Cisco Networking Academy',
      '4. Prompt Engineering for Everyone (AI0117EN) — Cognitive Class / IBM',
      '5. Introduction to Automation — UiPath',
      '6. Data Science & Analytics — HP LIFE / HP Foundation',
      '7. Intro to Machine Learning — Kaggle',
      '8. What Is Generative AI? — LinkedIn Learning',
    ].join('\n');
  }

  if (q.includes('resume') || q.includes('cv') || q.includes('education') || q.includes('college') || q.includes('who')) {
    return "Reshmi Begum is a B.Tech CSE student at Teegala Krishna Reddy Engineering College (TKREC), Hyderabad, specializing in Full-Stack Engineering and Applied AI. She has shipped 6 live projects, won 1st Place at SKHYKR 2K26 & the GenAI Workshop at TKREC, and earned 8 AI/Data certifications. Download her resume directly using the 'Download Resume' button in the Hero section.";
  }

  return [
    "Hi! I'm ReshmiAI — ask me anything about Reshmi Begum's engineering work:",
    '• Projects (LumoUs, FraudGraph AI, AI Civic Action Engine, F1 Paddock, Pegasus, Phishing Evidence)',
    '• Full-Stack & Applied AI Skills',
    '• Hackathons & Wins (SKHYKR 2K26 1st Place, TKREC GenAI Winner, VISTERA 2026)',
    '• 8 Industry Certifications (Microsoft, Databricks, Cisco, IBM, UiPath, HP, Kaggle)',
    '• Contact Info & Resume',
  ].join('\n');
}

async function queryGemini(message, history = []) {
  if (!GEMINI_API_KEY) return null;

  const trimmedHistory = Array.isArray(history)
    ? history.slice(-6).map((msg) => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: String(msg.content || '').slice(0, 1000) }],
      }))
    : [];

  const contents = [
    ...trimmedHistory,
    { role: 'user', parts: [{ text: message }] },
  ];

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: RESHMI_SYSTEM_PROMPT }],
      },
      contents,
      generationConfig: {
        temperature: 0.4,
        maxOutputTokens: 420,
      },
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Gemini API ${response.status}: ${errText}`);
  }

  const data = await response.json();
  const reply = data?.candidates?.[0]?.content?.parts
    ?.map((part) => part.text)
    .filter(Boolean)
    .join('\n')
    ?.trim();

  return reply || null;
}

function logChatSafely({ sessionId, userMessage, botReply, provider }) {
  if (!supabase) return;
  supabase
    .from('chatbot_logs')
    .insert([
      {
        session_id: String(sessionId || 'anonymous').slice(0, 120),
        user_message: userMessage,
        bot_reply: botReply,
        provider,
      },
    ])
    .then(({ error }) => {
      if (error) {
        console.warn('[chatbot_logs] Insert warning:', error.message);
      }
    })
    .catch((err) => {
      console.warn('[chatbot_logs] Async insert error:', err.message);
    });
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'reshmi-portfolio-api',
    geminiConfigured: Boolean(GEMINI_API_KEY),
    supabaseConfigured: Boolean(supabase),
    timestamp: new Date().toISOString(),
  });
});

app.post('/api/chat', async (req, res) => {
  try {
    const message = String(req.body?.message || '').trim();
    const history = req.body?.history || [];
    const sessionId = req.body?.sessionId || 'web-session';

    if (!message) {
      return res.status(400).json({ error: 'Message is required.' });
    }

    let reply = null;
    let provider = 'fallback';

    if (GEMINI_API_KEY) {
      try {
        reply = await queryGemini(message, history);
        if (reply) provider = 'gemini-2.0-flash';
      } catch (err) {
        console.warn('[ReshmiAI] Gemini error, falling back:', err.message);
      }
    }

    if (!reply) {
      reply = generateFallbackReply(message);
    }

    // Safe non-blocking telemetry write
    logChatSafely({
      sessionId,
      userMessage: message.slice(0, 2000),
      botReply: reply.slice(0, 4000),
      provider,
    });

    return res.json({ reply, provider });
  } catch (error) {
    console.error('[/api/chat] Error:', error);
    return res.status(500).json({
      error: 'Unable to process chat request.',
      reply: generateFallbackReply(String(req.body?.message || '')),
      provider: 'fallback-recovery',
    });
  }
});

app.post('/api/contact', async (req, res) => {
  try {
    const name = String(req.body?.name || '').trim();
    const email = String(req.body?.email || '').trim();
    const subject = String(req.body?.subject || 'Portfolio Inquiry').trim();
    const message = String(req.body?.message || '').trim();

    if (name.length < 2) {
      return res.status(400).json({ error: 'Please enter your name (at least 2 characters).' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }
    if (message.length < 5) {
      return res.status(400).json({ error: 'Please include a message (at least 5 characters).' });
    }

    if (supabase) {
      const { data, error } = await supabase
        .from('contact_messages')
        .insert([
          {
            name,
            email,
            subject: subject || 'Portfolio Inquiry',
            message,
            source: 'express_api',
          },
        ])
        .select('id, created_at')
        .single();

      if (error) {
        console.error('[/api/contact] Supabase error:', error.message);
        return res.status(500).json({ error: 'Failed to save message to database.' });
      }

      return res.status(201).json({
        ok: true,
        stored: true,
        id: data?.id,
        message: 'Message transmitted and logged to Supabase successfully.',
      });
    }

    return res.status(202).json({
      ok: true,
      stored: false,
      message:
        'Message received by API server (configure SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to persist to database).',
    });
  } catch (error) {
    console.error('[/api/contact] Error:', error);
    return res.status(500).json({ error: 'Internal server error.' });
  }
});

app.listen(PORT, () => {
  console.log(`Reshmi Portfolio API running on http://localhost:${PORT}`);
});
