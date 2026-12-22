import {
  ArrowUpRight,
  Crosshair,
  CheckCircle2,
  Radar,
  ShieldCheck,
  Send,
} from "lucide-react";
import { Link } from "react-router-dom";
import { openSniperModal } from "../../utils/sniperModal.js";

const PIPELINE_STEPS = [
  {
    step: "01",
    name: "Signal Scout",
    detail: "Live <30-day Greenhouse / Ashby / Lever triggers",
    badge: "LIVE MONITORING",
    icon: Radar,
  },
  {
    step: "02",
    name: "Adversarial Verifier",
    detail: "Cross-checks ICP fit + SMTP-verified buyer emails",
    badge: "<2% BOUNCE SLA",
    icon: ShieldCheck,
  },
  {
    step: "03",
    name: "Outreach Dispatch",
    detail: "Isolated secondary domain or co-pilot approval mode",
    badge: "DOMAIN-SAFE",
    icon: Send,
  },
];

export default function ThreePillars() {
  return (
    <section
      id="services"
      className="relative z-10 mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:px-10 scroll-mt-24"
    >
      {/* Header */}
      <div className="max-w-3xl">
        <p className="eyebrow">FLAGSHIP SYSTEM</p>
        <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-alabaster sm:text-5xl">
          One Autonomous System. Built to Replace Manual SDR Overhead.
        </h2>
        <p className="mt-4 text-base leading-8 text-alabaster-muted">
          No generic SaaS wrappers and no split focus. One production AI SDR engine engineered to detect
          live buying signals, verify decision-makers, and fill your pipeline on isolated infrastructure.
        </p>
      </div>

      {/* Single Wide Showcase for System 01 */}
      <article className="mt-12 grid gap-8 rounded-sm border border-amber-gold/40 bg-harbor-card p-8 shadow-gold transition-all duration-300 hover:border-amber-gold lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-12 lg:p-10">
        {/* Left Side: System 01 Offer Copy */}
        <div className="flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-tactical text-amber-gold">
                <Crosshair size={14} />
                SYSTEM 01
              </span>
              <span className="rounded-sm border border-amber-mid bg-amber-dim px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-tactical text-amber-light">
                REPLACES $80K+/YR SDR OVERHEAD
              </span>
            </div>

            <h3 className="mt-5 font-display text-2xl font-bold text-alabaster sm:text-4xl">
              Perpetual AI SDR &amp; Live Signal Engine
            </h3>
            <p className="mt-4 text-sm leading-7 text-alabaster-muted sm:text-base">
              Replaces $80K+/yr manual SDR overhead. Tracks live &lt;30-day ATS/tech-stack signals,
              executes 3-state stack-gap audits, enforces multi-step SMTP verification (&lt;2% bounce),
              and runs 90-day closed-loop outreach on isolated secondary domains or in human-in-the-loop
              co-pilot mode.
            </p>

            <ul className="mt-6 space-y-3 border-t border-harbor-line pt-6 text-sm text-alabaster-muted">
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

          <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-harbor-line/60 pt-6">
            <button
              type="button"
              onClick={() => openSniperModal("Request 3-Account Live Signal Walkthrough")}
              className="focus-ring inline-flex items-center gap-2 rounded-sm border border-amber-gold bg-amber-gold px-5 py-3 font-mono text-xs font-semibold uppercase tracking-tactical text-obsidian shadow-gold transition-colors hover:bg-amber-light"
            >
              Request 3-Account Demo
              <ArrowUpRight size={14} />
            </button>
            <a
              href="#lead-intelligence"
              className="font-mono text-xs uppercase tracking-tactical text-alabaster-ash transition-colors hover:text-amber-gold"
            >
              Pricing &amp; Proof &darr;
            </a>
            <Link
              to="/engineering"
              className="font-mono text-xs uppercase tracking-tactical text-alabaster-ash transition-colors hover:text-alabaster"
            >
              Technical Proof &rarr;
            </Link>
          </div>
        </div>

        {/* Right Side: Visual 3-Step Pipeline Box (How It Runs) */}
        <div className="rounded-sm border border-harbor-line bg-obsidian p-6">
          <div className="flex items-center justify-between border-b border-harbor-line pb-4">
            <span className="font-mono text-xs font-semibold uppercase tracking-tactical text-amber-gold">
              HOW IT RUNS
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-tactical text-teal-signal">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-signal" />
              3-STEP PIPELINE
            </span>
          </div>

          <div className="relative mt-6 space-y-4">
            {/* Vertical connector line */}
            <div
              className="absolute bottom-6 left-[19px] top-6 w-px bg-harbor-line"
              aria-hidden="true"
            />

            {PIPELINE_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="relative flex items-start gap-4 rounded-sm border border-harbor-line bg-harbor-navy/85 p-4 transition-colors hover:border-amber-gold/50"
                >
                  <div className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-sm border border-amber-gold/40 bg-amber-dim text-amber-gold">
                    <Icon size={17} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-display text-sm font-bold text-alabaster">
                        <span className="mr-1.5 font-mono text-xs text-amber-gold">
                          {item.step}.
                        </span>
                        {item.name}
                      </p>
                      <span className="rounded-sm border border-harbor-line bg-obsidian px-2 py-0.5 font-mono text-[9px] uppercase tracking-tactical text-teal-signal">
                        {item.badge}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-alabaster-muted">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </article>
    </section>
  );
}
