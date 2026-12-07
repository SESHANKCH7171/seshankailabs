import { ArrowUpRight, Crosshair, Globe, Cpu, CheckCircle2, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { openSniperModal } from "../../utils/sniperModal.js";

export default function ThreePillars() {
  return (
    <section
      id="services"
      className="relative z-10 mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:px-10 scroll-mt-24"
    >
      {/* Header */}
      <div className="max-w-3xl">
        <p className="eyebrow">THE 3-PILLAR STUDIO</p>
        <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-alabaster sm:text-5xl">
          Three High-Leverage Systems. Built to Compound Revenue.
        </h2>
        <p className="mt-4 text-base leading-8 text-alabaster-muted">
          Whether you need verified decision-makers in your inbox, an executive digital presence in 48 hours,
          or autonomous AI employees handling operations—every engagement is engineered for measurable ROI.
        </p>
      </div>

      {/* 3 Pillar Cards */}
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {/* PILLAR 1: B2B Lead Intelligence */}
        <article className="group flex flex-col justify-between rounded-sm border border-harbor-line bg-harbor-navy/90 p-7 transition-all duration-300 hover:border-amber-gold/60 hover:shadow-luxury">
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-tactical text-amber-gold">
                <Crosshair size={14} />
                PILLAR 01
              </span>
              <span className="rounded-sm border border-teal-mid bg-teal-dim px-2 py-0.5 font-mono text-[10px] uppercase tracking-tactical text-teal-signal">
                $0 UPFRONT PILOT
              </span>
            </div>

            <h3 className="mt-5 font-display text-2xl font-bold text-alabaster">
              B2B Lead Intelligence
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-alabaster-muted">
              Browser-verified buyer dossiers backed by &lt;30-day live hiring &amp; tech-stack signals,
              SMTP-verified decision-maker emails, and peer-to-peer outreach copy.
            </p>

            <ul className="mt-6 space-y-2.5 border-t border-harbor-line pt-5 text-xs text-alabaster-muted">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-amber-gold" />
                <span>&lt;2% hard bounce guarantee (multi-step SMTP verified)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-amber-gold" />
                <span>100% primary-domain safe — zero fake sender personas</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-amber-gold" />
                <span>Transparent pricing: $30/lead or $900 14-day sprint</span>
              </li>
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 pt-4 border-t border-harbor-line/60">
            <button
              type="button"
              onClick={() => openSniperModal("Free 10-Account Sniper Dossier ($0)")}
              className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-tactical text-amber-gold hover:text-amber-light"
            >
              Claim 10 Free Accounts
              <ArrowUpRight size={14} />
            </button>
            <a
              href="#lead-intelligence"
              className="ml-auto font-mono text-[11px] uppercase tracking-tactical text-alabaster-ash hover:text-alabaster"
            >
              Pricing &amp; Proof &darr;
            </a>
          </div>
        </article>

        {/* PILLAR 2: Executive Founder Websites + Custom AI Chatbot */}
        <article className="group flex flex-col justify-between rounded-sm border border-amber-gold/40 bg-harbor-card p-7 shadow-gold transition-all duration-300 hover:border-amber-gold">
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-tactical text-amber-gold">
                <Globe size={14} />
                PILLAR 02
              </span>
              <span className="inline-flex items-center gap-1 rounded-sm border border-amber-mid bg-amber-dim px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-tactical text-amber-light">
                <Clock size={10} />
                48-HOUR PREVIEW
              </span>
            </div>

            <h3 className="mt-5 font-display text-2xl font-bold text-alabaster">
              Executive Founder Websites + AI Chatbot
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-alabaster-muted">
              Bespoke, dark-luxury positioning sites for B2B founders and advisory partners—with a{" "}
              <span className="text-alabaster font-medium">Custom AI Chatbot trained on your profile, offers, and booking links included</span>.
            </p>

            {/* Live Visual Preview Mini-Mockup */}
            <div className="mt-5 overflow-hidden rounded-sm border border-harbor-line bg-obsidian p-3.5">
              <div className="flex items-center justify-between border-b border-harbor-line pb-2">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-amber-gold/80" />
                  <span className="h-2 w-2 rounded-full bg-harbor-line" />
                  <span className="h-2 w-2 rounded-full bg-harbor-line" />
                </div>
                <span className="font-mono text-[9px] uppercase tracking-tactical text-alabaster-ash">
                  LIVE PROTOTYPE · CHATBOT INCLUDED
                </span>
              </div>
              <div className="mt-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs font-semibold text-alabaster">
                    Executive Site + AI Concierge
                  </span>
                  <span className="rounded-sm bg-amber-dim px-1.5 py-0.5 font-mono text-[9px] text-amber-gold">
                    48H PREVIEW
                  </span>
                </div>
                <div className="h-1.5 w-3/4 rounded-full bg-harbor-navy" />
                <div className="grid grid-cols-3 gap-2 pt-1">
                  <div className="rounded-sm border border-harbor-line bg-harbor-navy/70 p-2">
                    <div className="h-1 w-8 rounded bg-amber-gold/70" />
                    <div className="mt-1.5 h-1 w-full rounded bg-harbor-line" />
                  </div>
                  <div className="rounded-sm border border-harbor-line bg-harbor-navy/70 p-2">
                    <div className="h-1 w-8 rounded bg-teal-signal/70" />
                    <div className="mt-1.5 h-1 w-full rounded bg-harbor-line" />
                  </div>
                  <div className="rounded-sm border border-harbor-line bg-harbor-navy/70 p-2">
                    <div className="h-1 w-8 rounded bg-alabaster/40" />
                    <div className="mt-1.5 h-1 w-full rounded bg-harbor-line" />
                  </div>
                </div>
              </div>
            </div>

            <ul className="mt-5 space-y-2 text-xs text-alabaster-muted">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-amber-gold" />
                <span>Custom AI Chatbot trained on your offers &amp; calendar included</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-amber-gold" />
                <span>Optional bilingual (English &amp; Arabic) + 48-hour live preview</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-amber-gold" />
                <span>Starting at $750 · 48-Hour Preview</span>
              </li>
            </ul>
          </div>

          <div className="mt-7 flex items-center justify-between pt-4 border-t border-harbor-line/60">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-tactical text-amber-gold hover:text-amber-light"
            >
              Book 48-Hour Site Build
              <ArrowUpRight size={14} />
            </a>
            <span className="font-mono text-[11px] uppercase tracking-tactical text-alabaster-ash">
              From $750
            </span>
          </div>
        </article>

        {/* PILLAR 3: Custom AI Employees */}
        <article className="group flex flex-col justify-between rounded-sm border border-harbor-line bg-harbor-navy/90 p-7 transition-all duration-300 hover:border-amber-gold/60 hover:shadow-luxury">
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-tactical text-amber-gold">
                <Cpu size={14} />
                PILLAR 03
              </span>
              <span className="rounded-sm border border-amber-mid bg-amber-dim px-2 py-0.5 font-mono text-[10px] uppercase tracking-tactical text-amber-light">
                CUSTOM SCOPE
              </span>
            </div>

            <h3 className="mt-5 font-display text-2xl font-bold text-alabaster">
              Custom AI Employees
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-alabaster-muted">
              Dedicated AI SDRs and operational concierges built around your real job descriptions and
              workflows — not generic SaaS wrappers.
            </p>

            <ul className="mt-6 space-y-2.5 border-t border-harbor-line pt-5 text-xs text-alabaster-muted">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-amber-gold" />
                <span>Connected across WhatsApp, Email, and CRM with human-in-the-loop approval</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-amber-gold" />
                <span>Custom-built from your team&apos;s actual SOPs and daily workflows</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-amber-gold" />
                <span>Deployed for B2B operators across the US, UK, UAE, and KSA</span>
              </li>
            </ul>
          </div>

          <div className="mt-8 flex items-center justify-between pt-4 border-t border-harbor-line/60">
            <Link
              to="/engineering"
              className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-tactical text-amber-gold hover:text-amber-light"
            >
              Inspect Technical Proof
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
