import { useEffect, useRef, useState } from "react";
import {
  Calendar,
  Loader2,
  Mail,
  MessageCircle,
  MessageSquare,
  Send,
  X,
} from "lucide-react";
import siteKnowledge from "../../site_knowledge.json";

const QUICK_REPLIES = [
  {
    label: "Executive Sites + Chatbot",
    faqId: "faq_exec_sites_overview",
  },
  {
    label: "B2B Lead Intelligence & Pricing",
    faqId: "faq_lead_intel_pricing",
  },
  {
    label: "Custom AI Employees",
    faqId: "faq_ai_employees_overview",
  },
  {
    label: "Book a Call / WhatsApp",
    faqId: "faq_how_to_book",
  },
];

const INITIAL_GREETING =
  "Ask about our 3 growth systems: B2B Lead Intelligence (<2% bounce guarantee), Executive Founder Websites with a Custom AI Chatbot included (48-hour preview), or Custom AI Employees across WhatsApp, Email & CRM.";

const LINK_SPLIT_REGEX =
  /(https?:\/\/[^\s)]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;

function findOfflineFaqReply(message) {
  const normalized = String(message || "").toLowerCase().trim();
  const tokens = new Set(
    normalized
      .replace(/[^a-z0-9\s+$]/g, " ")
      .split(/\s+/)
      .filter(Boolean)
  );

  let bestFaq = null;
  let bestScore = 0;

  for (const faq of siteKnowledge.faqs || []) {
    let score = 0;
    for (const kw of faq.keywords || []) {
      const keyword = kw.toLowerCase();
      if (tokens.has(keyword)) {
        score += 3;
      } else if (keyword.length >= 4 && normalized.includes(keyword)) {
        score += 2.5;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestFaq = faq;
    }
  }

  if (bestFaq && bestScore >= 3) {
    return bestFaq.answer;
  }

  return `Reach Seshank directly to discuss B2B Lead Intelligence, Executive Websites + AI Chatbot, or Custom AI Employees: book a 15-min call at ${siteKnowledge.contact.bookingUrl} or email ${siteKnowledge.contact.email}.`;
}

function renderFormattedText(text) {
  const segments = String(text || "").split(LINK_SPLIT_REGEX);
  return segments.map((part, index) => {
    if (!part) return null;

    if (part.startsWith("http://") || part.startsWith("https://")) {
      return (
        <a
          key={index}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="text-amber-gold underline decoration-amber-gold/50 underline-offset-2 hover:text-amber-light break-all"
        >
          {part}
        </a>
      );
    }

    if (part.includes("@") && part.includes(".")) {
      return (
        <a
          key={index}
          href={`mailto:${part}`}
          className="text-teal-signal underline decoration-teal-signal/50 underline-offset-2 hover:opacity-90 break-all"
        >
          {part}
        </a>
      );
    }

    return <span key={index}>{part}</span>;
  });
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: "welcome",
      role: "assistant",
      text: INITIAL_GREETING,
    },
  ]);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const { contact } = siteKnowledge;

  useEffect(() => {
    if (!isOpen) return;
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [isOpen, messages, isSending]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  const handleQuickReply = (chip) => {
    if (isSending) return;
    const faq = (siteKnowledge.faqs || []).find(
      (item) => item.id === chip.faqId
    );
    const answer = faq ? faq.answer : findOfflineFaqReply(chip.label);

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", text: chip.label },
      { id: `a-${Date.now() + 1}`, role: "assistant", text: answer },
    ]);
  };

  const handleSend = async (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isSending) return;

    const userMsg = { id: `u-${Date.now()}`, role: "user", text: trimmed };
    const nextHistory = [...messages, userMsg].slice(-6).map((item) => ({
      role: item.role,
      text: item.text,
    }));

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsSending(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: nextHistory,
        }),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const data = await res.json();
      const replyText =
        typeof data?.reply === "string" && data.reply.trim()
          ? data.reply.trim()
          : findOfflineFaqReply(trimmed);

      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: "assistant", text: replyText },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          text: findOfflineFaqReply(trimmed),
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {isOpen && (
        <section
          aria-label="Seshank AI Labs Concierge"
          className="mb-3 flex h-[min(560px,calc(100vh-6.5rem))] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-xl border border-harbor-line bg-obsidian/95 shadow-luxury backdrop-blur-xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-harbor-line bg-harbor-navy px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-teal-signal" />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-tactical text-amber-gold">
                  Seshank AI Labs
                </p>
                <p className="text-[11px] text-alabaster-muted">
                  Lead Intel · Exec Sites + Bot · AI Employees
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="focus-ring rounded-md p-1.5 text-alabaster-muted transition hover:bg-harbor-card hover:text-alabaster"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-3.5 text-xs leading-relaxed">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-lg px-3.5 py-2.5 ${
                    msg.role === "user"
                      ? "border border-amber-gold/40 bg-amber-dim text-alabaster"
                      : "border border-harbor-line bg-harbor-card text-alabaster-muted"
                  }`}
                >
                  {renderFormattedText(msg.text)}
                </div>
              </div>
            ))}

            {isSending && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 rounded-lg border border-harbor-line bg-harbor-card px-3 py-2 text-[11px] font-mono text-alabaster-ash">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-amber-gold" />
                  Thinking...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick-Reply Chips */}
          <div className="border-t border-harbor-line/80 bg-harbor-navy/60 px-3 py-2">
            <div className="flex flex-wrap gap-1.5">
              {QUICK_REPLIES.map((chip) => (
                <button
                  key={chip.faqId}
                  type="button"
                  onClick={() => handleQuickReply(chip)}
                  disabled={isSending}
                  className="focus-ring rounded border border-amber-gold/30 bg-harbor-card px-2.5 py-1 font-mono text-[10px] text-alabaster transition hover:border-amber-gold hover:text-amber-gold disabled:opacity-50"
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>

          {/* Input Composer */}
          <form
            onSubmit={handleSend}
            className="flex items-center gap-2 border-t border-harbor-line bg-harbor-navy px-3 py-2.5"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about pricing, timelines, or scope..."
              aria-label="Ask Seshank AI Labs a question"
              className="focus-ring flex-1 rounded-md border border-harbor-line bg-obsidian px-3 py-2 text-xs text-alabaster placeholder:text-alabaster-ash"
            />
            <button
              type="submit"
              disabled={!input.trim() || isSending}
              aria-label="Send message"
              className="focus-ring inline-flex h-8 w-8 items-center justify-center rounded-md bg-amber-gold text-obsidian transition hover:bg-amber-light disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>

          {/* Persistent Mini Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 border-t border-harbor-line bg-obsidian px-3.5 py-2 font-mono text-[10px] tracking-wide text-alabaster-muted">
            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 uppercase transition hover:text-teal-signal"
            >
              <MessageCircle className="h-3 w-3 shrink-0 text-teal-signal" />
              WhatsApp
            </a>
            <a
              href={contact.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 uppercase transition hover:text-amber-gold"
            >
              <Calendar className="h-3 w-3 shrink-0 text-amber-gold" />
              Book a Call
            </a>
            <a
              href={`mailto:${contact.email}`}
              title={`Email ${contact.email}`}
              className="inline-flex items-center gap-1 transition hover:text-alabaster"
            >
              <Mail className="h-3 w-3 shrink-0 text-alabaster-ash" />
              {contact.email}
            </a>
          </div>
        </section>
      )}

      {/* Floating Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close AI assistant" : "Open AI assistant"}
        className="focus-ring inline-flex items-center gap-2.5 rounded-full border border-amber-gold bg-harbor-navy px-4 py-3 font-mono text-xs uppercase tracking-tactical text-amber-gold shadow-gold transition hover:bg-harbor-card hover:text-amber-light"
      >
        <MessageSquare className="h-4 w-4" />
        <span>{isOpen ? "Close Chat" : "Ask AI Concierge"}</span>
      </button>
    </div>
  );
}
