import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  CheckCircle2,
  XCircle,
  ArrowUpRight,
  Crosshair,
  Clock,
  Target,
  Zap,
  FileSpreadsheet,
} from "lucide-react";
import {
  comparisonMatrix,
  dossierTabFeatures,
  pricingTiers,
} from "../../data/outbound.js";
import { openSniperModal } from "../../utils/sniperModal.js";

export default function LeadIntelligence() {
  const [proofView, setProofView] = useState("comparison");
  const [hoveredTier, setHoveredTier] = useState(null);

  return (
    <section
      id="lead-intelligence"
      className="relative z-10 mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:px-10 scroll-mt-24"
    >
      {/* Header */}
      <div className="border-t border-harbor-line pt-16">
        <div className="inline-flex items-center gap-2 rounded-sm border border-amber-gold/40 bg-amber-dim px-3 py-1 font-mono text-xs uppercase tracking-tactical text-amber-gold">
          <Crosshair size={13} />
          <span>SYSTEM 01 · PERPETUAL AI SDR &amp; LIVE SIGNAL ENGINE</span>
        </div>

        <h2 className="mt-5 max-w-4xl font-display text-3xl font-bold leading-[1.12] text-alabaster sm:text-5xl">
          Stop Burning Your TAM with Static Scrapers and Fake AI SDRs.
        </h2>

        <p className="mt-4 max-w-3xl text-base leading-8 text-alabaster-muted">
          Browser-verified B2B buyer dossiers backed by live{" "}
          <span className="font-semibold text-alabaster">&lt;30-day buying signals</span>, 3-state stack-gap audits,{" "}
          <span className="font-semibold text-alabaster">SMTP-verified decision-maker emails</span> (&lt;2% bounce guarantee),
          and isolated 90-day closed-loop outreach.
        </p>

        {/* 4 Metric Badges */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-sm border border-harbor-line bg-harbor-navy/80 p-4">
            <div className="flex items-center gap-2 text-amber-gold">
              <ShieldCheck size={17} />
              <span className="font-mono text-sm font-semibold">&lt;2% Bounce</span>
            </div>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-tactical text-alabaster-ash">
              Multi-Step SMTP Verified
            </p>
          </div>
          <div className="rounded-sm border border-harbor-line bg-harbor-navy/80 p-4">
            <div className="flex items-center gap-2 text-teal-signal">
              <Clock size={17} />
              <span className="font-mono text-sm font-semibold">&lt;30-Day Signals</span>
            </div>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-tactical text-alabaster-ash">
              Greenhouse / Ashby / Lever
            </p>
          </div>
          <div className="rounded-sm border border-harbor-line bg-harbor-navy/80 p-4">
            <div className="flex items-center gap-2 text-alabaster">
              <Target size={17} className="text-amber-gold" />
              <span className="font-mono text-sm font-semibold">0 Fake Personas</span>
            </div>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-tactical text-alabaster-ash">
              100% Primary Domain Safe
            </p>
          </div>
          <div className="rounded-sm border border-harbor-line bg-harbor-navy/80 p-4">
            <div className="flex items-center gap-2 text-alabaster">
              <Zap size={17} className="text-teal-signal" />
              <span className="font-mono text-sm font-semibold">14-Day Deploy</span>
            </div>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-tactical text-alabaster-ash">
              Isolated Infrastructure
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Comparison / Proof Switcher */}
      <div className="mt-14">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">INTERACTIVE PROOF</p>
            <h3 className="mt-2 font-display text-2xl font-bold text-alabaster sm:text-3xl">
              {proofView === "comparison"
                ? "Why Generic AI SDRs Fail Executive Buyers"
                : "Inside a Verified 10-Point Buyer Dossier"}
            </h3>
          </div>

          <div className="inline-flex rounded-sm border border-harbor-line bg-harbor-navy p-1">
            <button
              type="button"
              onClick={() => setProofView("comparison")}
              className={`rounded-sm px-4 py-2 font-mono text-xs uppercase tracking-tactical transition-all ${
                proofView === "comparison"
                  ? "bg-amber-gold text-obsidian font-semibold"
                  : "text-alabaster-ash hover:text-alabaster"
              }`}
            >
              Comparison Matrix
            </button>
            <button
              type="button"
              onClick={() => setProofView("sample")}
              className={`inline-flex items-center gap-1.5 rounded-sm px-4 py-2 font-mono text-xs uppercase tracking-tactical transition-all ${
                proofView === "sample"
                  ? "bg-amber-gold text-obsidian font-semibold"
                  : "text-alabaster-ash hover:text-alabaster"
              }`}
            >
              <FileSpreadsheet size={13} />
              Sample Dossier
            </button>
          </div>
        </div>

        {proofView === "comparison" ? (
          <div className="mt-6 overflow-x-auto rounded-sm border border-harbor-line bg-harbor-navy/80">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-harbor-line bg-obsidian-deep">
                  <th className="w-1/4 p-4 font-mono text-xs uppercase tracking-tactical text-alabaster-ash">
                    Dimension
                  </th>
                  <th className="w-[37.5%] p-4 font-mono text-xs uppercase tracking-tactical text-alabaster-ash">
                    Generic AI SDRs &amp; Static DBs
                  </th>
                  <th className="w-[37.5%] bg-amber-dim p-4 font-mono text-xs uppercase tracking-tactical text-amber-gold">
                    Seshank AI Labs
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-harbor-line text-sm">
                {comparisonMatrix.map((item, idx) => (
                  <tr key={idx} className="transition-colors hover:bg-white/[0.02]">
                    <td className="p-4 font-mono text-xs font-semibold uppercase tracking-tactical text-alabaster">
                      {item.dimension}
                    </td>
                    <td className="p-4 leading-relaxed text-alabaster-ash">
                      <div className="flex items-start gap-2.5">
                        <XCircle size={15} className="mt-0.5 shrink-0 text-alabaster-ash" />
                        <span>{item.generic}</span>
                      </div>
                    </td>
                    <td className="border-l border-amber-gold/20 bg-amber-dim/40 p-4 leading-relaxed text-alabaster-muted">
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-amber-gold" />
                        <span className="text-alabaster">{item.sniper}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {dossierTabFeatures.tab1.sampleRows.map((row, idx) => (
              <div
                key={idx}
                className="rounded-sm border border-harbor-line bg-harbor-navy/90 p-6"
              >
                <div className="flex items-center justify-between border-b border-harbor-line pb-3">
                  <div>
                    <p className="font-display text-lg font-bold text-alabaster">{row.company}</p>
                    <p className="font-mono text-xs text-amber-gold">{row.domain}</p>
                  </div>
                  <span className="rounded-sm border border-teal-mid bg-teal-dim px-2.5 py-1 font-mono text-[10px] uppercase tracking-tactical text-teal-signal">
                    {row.status}
                  </span>
                </div>
                <div className="mt-4 space-y-2.5 text-xs">
                  <p className="text-alabaster-muted">
                    <span className="font-mono uppercase text-alabaster-ash">Buyer: </span>
                    <span className="font-semibold text-alabaster">{row.contact}</span> ({row.title})
                  </p>
                  <p className="font-mono text-teal-signal">
                    {row.email} · {row.verification}
                  </p>
                  <p className="leading-relaxed text-alabaster-muted">
                    <span className="font-mono uppercase text-amber-gold">Live Signal: </span>
                    {row.signal}
                  </p>
                  <p className="leading-relaxed text-alabaster-ash">
                    <span className="font-mono uppercase text-alabaster-ash">Gap Audit: </span>
                    {row.gapAudit}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Deployment Pricing & Sprint Tiers */}
      <div className="mt-14">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">ENGAGEMENT MODELS</p>
            <h3 className="mt-2 font-display text-2xl font-bold text-alabaster sm:text-3xl">
              High-ROI Deployment Sprints &amp; Perpetual Retainers
            </h3>
          </div>
          <Link
            to="/outbound"
            className="font-mono text-xs uppercase tracking-tactical text-amber-gold hover:text-amber-light"
          >
            View Full Outbound Blueprints &amp; FAQ &rarr;
          </Link>
        </div>

        <div
          className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          onMouseLeave={() => setHoveredTier(null)}
        >
          {pricingTiers.map((tier) => {
            const isActive =
              hoveredTier !== null ? hoveredTier === tier.tier : tier.isPopular;
            return (
              <div
                key={tier.tier}
                onMouseEnter={() => setHoveredTier(tier.tier)}
                className={`flex flex-col justify-between rounded-sm border p-6 transition-all duration-300 ${
                  isActive
                    ? "border-amber-gold bg-harbor-card shadow-gold"
                    : "border-harbor-line bg-harbor-navy/80"
                }`}
              >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-tactical text-amber-gold">
                    {tier.badge}
                  </span>
                  <h4 className="mt-2 font-display text-lg font-bold text-alabaster">
                    {tier.modelName}
                  </h4>
                  <div className="mt-3 flex flex-wrap items-baseline gap-1.5">
                    <span className="font-display text-3xl font-bold text-alabaster">
                      {tier.price}
                    </span>
                    <span className="font-mono text-xs text-alabaster-ash">{tier.period}</span>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-alabaster-muted">
                    {tier.bestFor}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-harbor-line pt-4 text-xs text-alabaster-muted">
                    {tier.included.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <CheckCircle2 size={13} className="mt-0.5 shrink-0 text-amber-gold" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => openSniperModal(tier.modalValue || tier.modelName)}
                  className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-sm border px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-tactical transition-colors duration-300 ${
                    isActive
                      ? "border-amber-gold bg-amber-gold text-obsidian hover:bg-amber-light"
                      : "border-harbor-line bg-obsidian text-alabaster-muted hover:border-amber-gold hover:text-amber-gold"
                  }`}
                >
                  {tier.cta}
                  <ArrowUpRight size={13} />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
