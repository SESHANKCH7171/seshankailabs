import { ArrowUpRight, Crosshair, MessageSquare, CheckCircle2 } from "lucide-react";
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
        <p className="eyebrow">TWO HIGH-TICKET CORE SYSTEMS</p>
        <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-alabaster sm:text-5xl">
          Autonomous Revenue Employees. Engineered to Replace Manual Overhead.
        </h2>
        <p className="mt-4 text-base leading-8 text-alabaster-muted">
          No generic SaaS wrappers and no fragmented freelancer deliverables. Two production AI revenue
          systems built to fill your pipeline and qualify every inbound conversation around the clock.
        </p>
      </div>

      {/* 2 High-Ticket Core Systems */}
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {/* SYSTEM 01: Perpetual AI SDR & Live Signal Engine */}
        <article className="group flex flex-col justify-between rounded-sm border border-amber-gold/40 bg-harbor-card p-8 shadow-gold transition-all duration-300 hover:border-amber-gold">
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-tactical text-amber-gold">
                <Crosshair size={14} />
                SYSTEM 01
              </span>
              <span className="rounded-sm border border-amber-mid bg-amber-dim px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-tactical text-amber-light">
                REPLACES $80K+/YR SDR OVERHEAD
              </span>
            </div>

            <h3 className="mt-5 font-display text-2xl font-bold text-alabaster sm:text-3xl">
              Perpetual AI SDR &amp; Live Signal Engine
            </h3>
            <p className="mt-3 text-sm leading-7 text-alabaster-muted">
              Replaces $80K+/yr manual SDR overhead. Tracks live &lt;30-day ATS/tech-stack signals,
              executes 3-state stack-gap audits, enforces multi-step SMTP verification (&lt;2% bounce),
              and runs 90-day closed-loop outreach on isolated secondary domains or in human-in-the-loop
              co-pilot mode.
            </p>

            <ul className="mt-6 space-y-3 border-t border-harbor-line pt-5 text-sm text-alabaster-muted">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-amber-gold" />
                <span>Live &lt;30-day ATS &amp; tech-stack signal tracking (Greenhouse, Ashby, Lever)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-amber-gold" />
                <span>3-state stack-gap audits + multi-step SMTP verification (&lt;2% bounce ceiling)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-amber-gold" />
                <span>90-day closed-loop outreach on isolated domains or co-pilot approval mode</span>
              </li>
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-harbor-line/60 pt-5">
            <button
              type="button"
              onClick={() => openSniperModal("Request 3-Account Live Signal Walkthrough")}
              className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-tactical text-amber-gold hover:text-amber-light"
            >
              Request 3-Account Demo
              <ArrowUpRight size={14} />
            </button>
            <a
              href="#lead-intelligence"
              className="font-mono text-[11px] uppercase tracking-tactical text-alabaster-ash hover:text-alabaster"
            >
              Pricing &amp; Proof &darr;
            </a>
          </div>
        </article>

        {/* SYSTEM 02: 24/7 Bilingual WhatsApp & CRM AI Qualifier */}
        <article className="group flex flex-col justify-between rounded-sm border border-harbor-line bg-harbor-navy/90 p-8 transition-all duration-300 hover:border-amber-gold/60 hover:shadow-luxury">
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-tactical text-amber-gold">
                <MessageSquare size={14} />
                SYSTEM 02
              </span>
              <span className="rounded-sm border border-teal-mid bg-teal-dim px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-tactical text-teal-signal">
                &lt;30S RESPONSE · EN / AR
              </span>
            </div>

            <h3 className="mt-5 font-display text-2xl font-bold text-alabaster sm:text-3xl">
              24/7 Bilingual WhatsApp &amp; CRM AI Qualifier
            </h3>
            <p className="mt-3 text-sm leading-7 text-alabaster-muted">
              Built for GCC/global high-ticket B2B teams. Replies to inbound WhatsApp and web leads
              in Arabic or English in under 30 seconds, qualifies budget/timeline, reactivates dormant
              CRM records, and books meetings straight onto your calendar.
            </p>

            <ul className="mt-6 space-y-3 border-t border-harbor-line pt-5 text-sm text-alabaster-muted">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-amber-gold" />
                <span>Sub-30-second bilingual Arabic/English responses on WhatsApp &amp; web</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-amber-gold" />
                <span>Automated budget &amp; timeline qualification + dormant CRM reactivation</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-amber-gold" />
                <span>Direct calendar booking engineered for US, UK, UAE, and KSA teams</span>
              </li>
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-harbor-line/60 pt-5">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-tactical text-amber-gold hover:text-amber-light"
            >
              Deploy WhatsApp + CRM AI
              <ArrowUpRight size={14} />
            </a>
            <Link
              to="/engineering"
              className="font-mono text-[11px] uppercase tracking-tactical text-alabaster-ash hover:text-alabaster"
            >
              Inspect Technical Proof &rarr;
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
