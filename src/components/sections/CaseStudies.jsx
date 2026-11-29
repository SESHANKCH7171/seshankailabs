import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { demoData } from "../../data/sections.js";

gsap.registerPlugin(ScrollTrigger);

const COLUMNS = ["BENCHMARK ID", "WORKLOAD ARCHITECTURE", "EVALUATION PARAMETER", "VERIFIED RESULT"];

export default function CaseStudies() {
  const tableRef = useRef(null);

  useEffect(() => {
    const el = tableRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const rows = el.querySelectorAll("[data-row]");
      gsap.from(rows, {
        opacity: 0,
        x: -12,
        duration: 0.5,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 75%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="proof"
      className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:px-10 scroll-mt-24"
    >
      <p className="eyebrow">TELEMETRY &amp; GOVERNANCE</p>
      <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold leading-tight text-alabaster sm:text-4xl">
        Deterministic Architecture Benchmarks
      </h2>

      <div className="mt-4 inline-flex items-center gap-3 rounded-sm border border-harbor-line bg-harbor-navy px-4 py-2">
        <span className="inline-block h-2 w-2 rounded-full bg-teal-signal" />
        <span className="font-mono text-xs uppercase tracking-tactical text-alabaster-ash">
          VERIFIED DATA — CONTINUOUS INTEGRATION &amp; PYRIT RED-TEAM TELEMETRY
        </span>
      </div>

      <div
        ref={tableRef}
        className="mt-8 overflow-hidden rounded-sm border border-harbor-line bg-harbor-navy/90"
      >
        <div className="hidden grid-cols-[1.1fr_1.3fr_1.3fr_1fr] border-b border-harbor-line bg-obsidian-deep px-5 py-3 md:grid">
          {COLUMNS.map((col) => (
            <span
              key={col}
              className="font-mono text-[11px] uppercase tracking-tactical text-amber-gold"
            >
              {col}
            </span>
          ))}
        </div>

        <div className="divide-y divide-harbor-line">
          {demoData.map((row) => (
            <div
              key={row.id}
              data-row
              className="group grid grid-cols-1 gap-2 px-5 py-4 text-sm transition-colors hover:bg-amber-dim/40 md:grid-cols-[1.1fr_1.3fr_1.3fr_1fr] md:gap-3"
            >
              <span className="font-mono text-amber-gold">{row.id}</span>
              <span className="text-alabaster-muted">{row.doc}</span>
              <span className="font-mono text-teal-signal">{row.param}</span>
              <span className="font-mono text-alabaster">{row.confidence}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 max-w-2xl">
        <p className="text-base leading-8 text-alabaster-muted">
          Every architecture is validated with automated DeepEval regression suites,
          adversarial PyRIT testing, and low-latency Redis semantic caching.
        </p>
        <Link
          to="/#contact"
          className="mt-5 inline-flex items-center gap-2 rounded-sm border border-amber-gold bg-amber-dim px-5 py-3 font-mono text-sm uppercase tracking-tactical text-amber-gold transition-all duration-300 hover:bg-amber-gold hover:text-obsidian"
        >
          START A CONVERSATION
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  );
}
