import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="relative z-10 mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:px-10 scroll-mt-24"
    >
      <div className="grid gap-12 rounded-sm border border-harbor-line bg-harbor-navy/70 p-8 sm:p-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        {/* Left column */}
        <div>
          <p className="eyebrow">FOUNDER &amp; STUDIO AUTHORITY</p>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-alabaster sm:text-4xl">
            Engineered for Precision. Built for Executive Velocity.
          </h2>
          <p className="mt-5 text-base leading-8 text-alabaster-muted">
            Most agencies sell bloated retainers and generic templates; most AI shops ship fragile prompt wrappers.
            Seshank AI Labs combines IIT Madras systems engineering with revenue-focused B2B execution—deploying
            perpetual AI SDR engines and 24/7 bilingual WhatsApp &amp; CRM AI qualifiers for US, UK, UAE, and KSA teams.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              to="/engineering"
              className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-tactical text-amber-gold hover:text-amber-light"
            >
              Explore Engineering Architecture &amp; 6 Field Reports
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        {/* Right column — Credential card */}
        <div className="rounded-sm border border-harbor-line bg-obsidian p-6">
          <div className="space-y-3 font-mono text-xs sm:text-sm">
            <div className="flex justify-between gap-4 border-b border-harbor-line/60 pb-2.5">
              <span className="uppercase tracking-tactical text-alabaster-ash">Founder</span>
              <span className="text-alabaster font-semibold">Seshank Chinnapotula</span>
            </div>
            <div className="flex justify-between gap-4 border-b border-harbor-line/60 pb-2.5">
              <span className="uppercase tracking-tactical text-alabaster-ash">Education</span>
              <span className="text-alabaster">M.Tech — IIT Madras</span>
            </div>
            <div className="flex justify-between gap-4 border-b border-harbor-line/60 pb-2.5">
              <span className="uppercase tracking-tactical text-alabaster-ash">Core Systems</span>
              <span className="text-amber-gold text-right">AI SDR Engine · WhatsApp &amp; CRM AI</span>
            </div>
            <div className="flex justify-between gap-4 border-b border-harbor-line/60 pb-2.5">
              <span className="uppercase tracking-tactical text-alabaster-ash">Languages</span>
              <span className="text-teal-signal text-right">Bilingual English &amp; Arabic</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="uppercase tracking-tactical text-alabaster-ash">Regions</span>
              <span className="text-alabaster">US · UK · UAE · KSA</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
