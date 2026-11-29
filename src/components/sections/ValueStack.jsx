import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { valueCards } from "../../data/sections.js";

export default function ValueStack() {
  return (
    <section
      id="capabilities"
      className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:px-10 scroll-mt-24"
    >
      <p className="eyebrow">SYSTEM CAPABILITIES</p>
      <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold leading-tight text-alabaster sm:text-4xl">
        Four Archetypes. Complete Production Coverage.
      </h2>
      <p className="mt-4 max-w-2xl text-base leading-8 text-alabaster-muted">
        Production-grade agentic architectures engineered for FinTech underwriting,
        multi-cloud terminal developer bridges, real-time WebRTC voice copilots, and zero-trust enterprise payment RAG.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {valueCards.map((card) => (
          <article
            key={card.id}
            data-feature={card.id}
            className="group relative flex flex-col justify-between overflow-hidden rounded-sm border border-harbor-line bg-harbor-navy/90 p-7 transition-all duration-300 hover:border-amber-gold/60 hover:shadow-luxury"
          >
            <div>
              <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-amber-gold to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              <p className="font-mono text-xs uppercase tracking-tactical text-amber-gold">
                {card.system}
              </p>

              <h3 className="mt-3 font-display text-lg font-bold leading-tight text-alabaster">
                {card.title}
              </h3>

              <p className="mt-4 text-sm italic leading-6 text-alabaster-ash">
                &ldquo;{card.pain}&rdquo;
              </p>

              <div className="my-4 h-px bg-harbor-line" />

              <p className="text-sm leading-6 text-alabaster-muted">
                {card.capability}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {card.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-sm border border-harbor-line bg-obsidian px-2 py-0.5 font-mono text-[10px] uppercase tracking-tactical text-teal-signal"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <Link
              to={`/architectures/${card.id}`}
              className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-tactical text-amber-gold transition-colors hover:text-amber-light"
              aria-label={`Inspect ${card.title} architecture`}
            >
              INSPECT ARCHITECTURE
              <ArrowRight size={13} />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
