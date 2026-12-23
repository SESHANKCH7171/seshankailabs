import { readFileSync } from "node:fs";

const SITE_KNOWLEDGE = JSON.parse(
  readFileSync(new URL("../site_knowledge.json", import.meta.url), "utf8")
);

const DEFAULT_MESH_BASE_URL = "https://api.meshapi.ai/v1";
const JEV_MODEL = "typesafe/jev-1.13";
const GEMINI_MODEL = "gemini-2.5-flash";
const JEV_CONFIDENCE_THRESHOLD = 0.75;
const MAX_MESSAGE_LENGTH = 1000;

const STOP_WORDS = new Set([
  "the",
  "and",
  "for",
  "are",
  "with",
  "that",
  "this",
  "you",
  "your",
  "can",
  "how",
  "what",
  "does",
  "have",
  "from",
  "about",
  "into",
  "they",
  "their",
  "will",
  "would",
  "there",
  "when",
  "where",
  "which",
]);

function buildCompactKnowledgeContext(knowledge) {
  return {
    brand: knowledge.brand,
    contact: knowledge.contact,
    services: knowledge.services,
    faqs: (knowledge.faqs || []).map((faq) => ({
      id: faq.id,
      category: faq.category,
      question: faq.question,
      answer: faq.answer,
    })),
  };
}

function buildCompactFaqIndex(faqs) {
  return faqs.map((faq) => `${faq.id}: ${faq.question}`).join("\n");
}

function tokenize(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s+$]/g, " ")
    .split(/\s+/)
    .filter((token) => token && !STOP_WORDS.has(token));
}

export function matchLocalFaq(message, knowledge = SITE_KNOWLEDGE) {
  const normalized = String(message || "").toLowerCase().trim();
  const tokens = new Set(tokenize(normalized));
  const faqs = knowledge.faqs || [];

  let bestFaq = null;
  let bestScore = 0;

  for (const faq of faqs) {
    let score = 0;

    for (const kw of faq.keywords || []) {
      const keyword = kw.toLowerCase().trim();
      if (!keyword) continue;
      if (tokens.has(keyword)) {
        score += 3;
      } else if (keyword.length >= 4 && normalized.includes(keyword)) {
        score += 2.5;
      }
    }

    for (const qToken of tokenize(faq.question)) {
      if (qToken.length >= 4 && tokens.has(qToken)) {
        score += 1;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestFaq = faq;
    }
  }

  if (bestFaq && bestScore >= 3) {
    return {
      reply: bestFaq.answer,
      tier: "keyword_fallback",
      matched_id: bestFaq.id,
      confidence: null,
    };
  }

  const contact = knowledge.contact || {};
  const bookingUrl = contact.bookingUrl || "https://cal.com/seshank-ai-labs/15min";
  const whatsappUrl = contact.whatsappUrl || "";
  const email = contact.email || "seshank@seshankailabs.com";

  const whatsappPart =
    whatsappUrl && !whatsappUrl.includes("YOUR_WHATSAPP_NUMBER")
      ? ` or message us on WhatsApp (${whatsappUrl})`
      : "";

  return {
    reply: `Seshank AI Labs builds one flagship system: the Perpetual AI SDR & Live Signal Engine (<30-day buying signals, 3-state stack-gap audits, <2% bounce guarantee, isolated domains or co-pilot mode). Start with a complimentary 3-account Live Signal Proof, a 14-Day Deployment Sprint ($3,000–$4,000), or the Autonomous Revenue Retainer ($3,500–$5,000/mo). Book a 15-min demo at ${bookingUrl}${whatsappPart}, or email ${email}.`,
    tier: "default_fallback",
    matched_id: "fallback",
    confidence: null,
  };
}

async function routeWithJev(message, knowledge) {
  const apiKey = process.env.MESH_API_KEY?.trim();
  if (!apiKey) return null;

  const baseUrl = (
    process.env.MESH_API_BASE_URL?.trim() || DEFAULT_MESH_BASE_URL
  ).replace(/\/+$/, "");

  const faqs = knowledge.faqs || [];
  const criteria = Object.fromEntries(
    faqs.map((faq) => [faq.id, faq.question])
  );
  criteria.fallback =
    "No single FAQ answers the user cleanly, or the question combines custom pricing/scope details or asks something off-topic.";

  const payload = {
    model: JEV_MODEL,
    state: `User question: ${message}\n\nCompact FAQ index (id: question):\n${buildCompactFaqIndex(faqs)}`,
    questions: {
      faq_match: {
        type: "choice",
        instructions:
          'Match the user question to the single best FAQ ID from criteria, or choose "fallback" if unsure or if the question needs custom synthesis. Target output semantics: {"matched_id": "<faq_id_or_fallback>", "confidence": <0.0-1.0>}.',
        criteria,
      },
    },
  };

  const response = await fetch(`${baseUrl}/evaluate`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error(`Mesh Jev HTTP ${response.status}`);
  }

  const data = await response.json();
  const evaluation = data?.answers?.faq_match;
  if (!evaluation) return null;

  return {
    matched_id: evaluation.choice || "fallback",
    confidence: Number(evaluation.confidence ?? 0),
  };
}

async function answerWithGemini(message, history, knowledge) {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;

  const compactContext = JSON.stringify(buildCompactKnowledgeContext(knowledge));
  const systemInstruction = [
    "You are the concise assistant for Seshank AI Labs.",
    "Answer in strictly under 65 words using ONLY facts from the provided site_knowledge JSON.",
    "Position ONLY our single flagship system: the Perpetual AI SDR & Live Signal Engine (complimentary 3-account Live Signal Proof, $3,000–$4,000 14-Day Deployment Sprint, or $3,500–$5,000/mo Autonomous Revenue Retainer).",
    "Do NOT offer or pitch removed services (Executive Websites, $750 builds, $30/lead batches, $900 sprints, $0 10-account pilots, or bilingual WhatsApp/CRM AI qualifiers).",
    "Never pitch backend engineering frameworks or internals (no LangGraph, FastAPI, NeMo Guardrails, Pydantic, PyRIT).",
    "Always include the most relevant direct contact action (bookingUrl, whatsappUrl, or email).",
    `site_knowledge JSON: ${compactContext}`,
  ].join("\n");

  const recentTurns = Array.isArray(history)
    ? history
        .slice(-4)
        .filter(
          (item) =>
            item &&
            (item.role === "user" || item.role === "assistant") &&
            typeof item.text === "string" &&
            item.text.trim()
        )
        .map((item) => ({
          role: item.role === "assistant" ? "model" : "user",
          parts: [{ text: item.text.trim().slice(0, 400) }],
        }))
    : [];

  const contents = [
    ...recentTurns,
    { role: "user", parts: [{ text: message }] },
  ];

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(
    apiKey
  )}`;

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: systemInstruction }],
      },
      contents,
      generationConfig: {
        temperature: 0.2,
        maxOutputTokens: 180,
        thinkingConfig: { thinkingBudget: 0 },
      },
    }),
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    throw new Error(`Gemini HTTP ${response.status}`);
  }

  const data = await response.json();
  const parts = data?.candidates?.[0]?.content?.parts || [];
  const reply = parts
    .map((part) => (typeof part.text === "string" ? part.text : ""))
    .join("")
    .trim();

  if (!reply) return null;

  return {
    reply,
    tier: "gemini_flash",
    matched_id: null,
    confidence: null,
  };
}

export async function processChatMessage({ message, history = [] }) {
  const cleanMessage = String(message || "").trim().slice(0, MAX_MESSAGE_LENGTH);
  if (!cleanMessage) {
    return {
      status: 400,
      body: { error: "Message is required." },
    };
  }

  const faqs = SITE_KNOWLEDGE.faqs || [];

  // Tier 1: Jev Router (handles standard buyer questions with zero hallucination)
  try {
    const routeResult = await routeWithJev(cleanMessage, SITE_KNOWLEDGE);
    if (
      routeResult &&
      routeResult.matched_id !== "fallback" &&
      routeResult.confidence >= JEV_CONFIDENCE_THRESHOLD
    ) {
      const matchedFaq = faqs.find((faq) => faq.id === routeResult.matched_id);
      if (matchedFaq) {
        return {
          status: 200,
          body: {
            reply: matchedFaq.answer,
            tier: "jev_router",
            matched_id: matchedFaq.id,
            confidence: routeResult.confidence,
          },
        };
      }
    }
  } catch (err) {
    console.warn("Tier 1 Jev router fallback triggered:", err?.message || err);
  }

  // Tier 2: Gemini 2.5 Flash (handles compound or custom questions)
  try {
    const geminiResult = await answerWithGemini(
      cleanMessage,
      history,
      SITE_KNOWLEDGE
    );
    if (geminiResult) {
      return {
        status: 200,
        body: geminiResult,
      };
    }
  } catch (err) {
    console.warn("Tier 2 Gemini fallback triggered:", err?.message || err);
  }

  // Tier 3: Deterministic keyword fallback
  return {
    status: 200,
    body: matchLocalFaq(cleanMessage, SITE_KNOWLEDGE),
  };
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === "object") {
    return req.body;
  }
  if (typeof req.body === "string") {
    return JSON.parse(req.body || "{}");
  }

  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  }
  const raw = Buffer.concat(chunks).toString("utf8").trim();
  return raw ? JSON.parse(raw) : {};
}

export default async function handler(req, res) {
  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== "POST") {
    res.statusCode = 405;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ error: "Method not allowed" }));
    return;
  }

  try {
    const body = await readJsonBody(req);
    const result = await processChatMessage({
      message: body?.message,
      history: body?.history,
    });
    res.statusCode = result.status;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify(result.body));
  } catch (err) {
    console.error("Chat endpoint error:", err);
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify(matchLocalFaq("", SITE_KNOWLEDGE)));
  }
}
