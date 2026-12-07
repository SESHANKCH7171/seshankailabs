import { useState } from "react";
import { Send, Mail, Crosshair, Globe, Cpu, Calendar, MessageCircle } from "lucide-react";
import siteKnowledge from "../../../site_knowledge.json";

const INTENT_PILLS = [
  {
    id: "B2B Lead Pilot",
    label: "B2B Lead Pilot",
    subtitle: "10 free verified buyer dossiers",
    icon: Crosshair,
    bottleneckValue: "B2B Lead Pilot — Claim 10 Free Verified Accounts",
  },
  {
    id: "Executive Founder Website",
    label: "Executive Founder Website",
    subtitle: "48-hour executive site + custom AI chatbot",
    icon: Globe,
    bottleneckValue: "Executive Founder Website + Custom AI Chatbot",
  },
  {
    id: "Custom AI Employee",
    label: "Custom AI Employee",
    subtitle: "AI SDRs, WhatsApp, Email & CRM workflows",
    icon: Cpu,
    bottleneckValue: "Custom AI Employee — AI SDR / WhatsApp / CRM",
  },
];

const BOTTLENECK_OPTIONS = [
  "B2B Lead Pilot — Claim 10 Free Verified Accounts",
  "B2B Lead Intelligence — Pay-Per-Lead ($30) or 14-Day Sprint ($900)",
  "Executive Founder Website + Custom AI Chatbot",
  "Custom AI Employee — AI SDR / WhatsApp / CRM",
  "Other — Strategic Discussion",
];

const INITIAL_STATE = {
  name: "",
  organization: "",
  email: "",
  bottleneck: INTENT_PILLS[0].bottleneckValue,
  message: "",
};

export default function Contact() {
  const [selectedIntent, setSelectedIntent] = useState(INTENT_PILLS[0].id);
  const [form, setForm] = useState(INITIAL_STATE);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleIntentSelect = (pill) => {
    setSelectedIntent(pill.id);
    setForm((prev) => ({ ...prev, bottleneck: pill.bottleneckValue }));
  };

  const update = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async () => {
    if (!form.name || !form.email) return;

    setSending(true);

    try {
      const response = await fetch("https://formspree.io/f/xjgqedjn", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        setSubmitted(true);
        setForm(INITIAL_STATE);
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error(error);
      alert("Network error. Please try again.");
    }

    setSending(false);
  };

  const inputClass =
    "w-full rounded-sm border border-harbor-line bg-obsidian px-4 py-3 font-mono text-sm text-alabaster placeholder:text-alabaster-ash transition-colors focus:border-amber-gold focus:outline-none";

  return (
    <section
      id="contact"
      className="relative z-10 mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:px-10 scroll-mt-24"
    >
      <div className="border-t border-harbor-line pt-16">
        <p className="eyebrow">DIRECT ACCESS · RESPONSE WITHIN 24H</p>

        <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-alabaster sm:text-5xl">
          Start a Conversation
        </h2>

        <p className="mt-4 max-w-2xl text-base leading-8 text-alabaster-muted">
          Select what you want to build or launch, and I&apos;ll reply directly with concrete next steps—zero sales fluff.
        </p>

        {/* Direct email + Book a Call + WhatsApp */}
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${siteKnowledge.contact.email}`}
            className="inline-flex items-center gap-2 font-mono text-sm text-amber-gold transition-colors hover:text-amber-light"
            aria-label={`Email ${siteKnowledge.contact.email}`}
          >
            <Mail size={15} />
            Direct: {siteKnowledge.contact.email}
          </a>
          <a
            href={siteKnowledge.contact.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-sm border border-amber-gold/50 bg-amber-dim px-3 py-1.5 font-mono text-xs uppercase tracking-tactical text-amber-gold transition-colors hover:border-amber-gold hover:text-amber-light"
          >
            <Calendar size={13} />
            Book a Call
          </a>
          <a
            href={siteKnowledge.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-sm border border-teal-mid bg-teal-dim px-3 py-1.5 font-mono text-xs uppercase tracking-tactical text-teal-signal transition-colors hover:border-teal-signal"
          >
            <MessageCircle size={13} />
            WhatsApp
          </a>
        </div>

        {/* 3 Quick Intent Selector Pills */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {INTENT_PILLS.map((pill) => {
            const Icon = pill.icon;
            const active = selectedIntent === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                onClick={() => handleIntentSelect(pill)}
                className={`flex flex-col items-start rounded-sm border p-4 text-left transition-all ${
                  active
                    ? "border-amber-gold bg-amber-dim shadow-gold"
                    : "border-harbor-line bg-harbor-navy/80 hover:border-amber-gold/50"
                }`}
              >
                <div className="flex items-center gap-2">
                  <Icon size={15} className={active ? "text-amber-gold" : "text-alabaster-ash"} />
                  <span
                    className={`font-mono text-xs font-semibold uppercase tracking-tactical ${
                      active ? "text-amber-gold" : "text-alabaster"
                    }`}
                  >
                    {pill.label}
                  </span>
                </div>
                <span className="mt-1.5 text-xs text-alabaster-ash">{pill.subtitle}</span>
              </button>
            );
          })}
        </div>

        {/* Form / Success state */}
        {submitted ? (
          <div className="mt-8 rounded-sm border border-amber-gold bg-amber-dim p-8">
            <p className="font-mono text-lg font-semibold uppercase tracking-tactical text-amber-gold">
              MESSAGE RECEIVED
            </p>
            <p className="mt-3 text-base text-alabaster-muted">
              Thank you. Seshank will reply to your inbox within 24 hours.
            </p>
          </div>
        ) : (
          <div className="mt-6 rounded-sm border border-harbor-line bg-harbor-navy/90 p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2">
                <span className="font-mono text-xs uppercase tracking-tactical text-alabaster-ash">
                  Name *
                </span>
                <input
                  type="text"
                  value={form.name}
                  onChange={update("name")}
                  placeholder="Your name"
                  className={inputClass}
                />
              </label>

              <label className="grid gap-2">
                <span className="font-mono text-xs uppercase tracking-tactical text-alabaster-ash">
                  Company / Role
                </span>
                <input
                  type="text"
                  value={form.organization}
                  onChange={update("organization")}
                  placeholder="Founder / CEO @ Acme"
                  className={inputClass}
                />
              </label>

              <label className="grid gap-2">
                <span className="font-mono text-xs uppercase tracking-tactical text-alabaster-ash">
                  Work Email *
                </span>
                <input
                  type="email"
                  value={form.email}
                  onChange={update("email")}
                  placeholder="you@company.com"
                  className={inputClass}
                />
              </label>

              <label className="grid gap-2">
                <span className="font-mono text-xs uppercase tracking-tactical text-alabaster-ash">
                  Focus Area
                </span>
                <select
                  value={form.bottleneck}
                  onChange={update("bottleneck")}
                  className={inputClass}
                >
                  {BOTTLENECK_OPTIONS.map((opt) => (
                    <option key={opt} value={opt} className="bg-obsidian text-alabaster">
                      {opt}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="mt-5 grid gap-2">
              <span className="font-mono text-xs uppercase tracking-tactical text-alabaster-ash">
                Project Context or Target ICP
              </span>
              <textarea
                rows={4}
                value={form.message}
                onChange={update("message")}
                placeholder="Share your target buyers, website goals, or AI workflow requirements..."
                className={inputClass}
              />
            </label>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={sending || !form.name || !form.email}
              className="focus-ring mt-6 inline-flex items-center gap-3 rounded-sm border border-amber-gold bg-amber-gold px-6 py-4 font-mono text-sm font-semibold uppercase tracking-tactical text-obsidian shadow-gold transition-all duration-300 hover:bg-amber-light disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send size={16} />
              {sending ? "SENDING..." : "SEND MESSAGE"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
