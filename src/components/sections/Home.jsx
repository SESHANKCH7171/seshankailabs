import { useEffect, useRef } from "react";
import { ArrowUpRight, ShieldCheck, MessageSquare, Crosshair } from "lucide-react";
import { gsap } from "gsap";
import siteKnowledge from "../../../site_knowledge.json";
import { openSniperModal } from "../../utils/sniperModal.js";

export default function Home() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const items = el.querySelectorAll("[data-hero-animate]");
      gsap.from(items, {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power2.out",
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative z-10 mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-center px-5 pt-32 pb-20 sm:px-8 lg:px-10 scroll-mt-28"
    >
      {/* Top Pill Badges */}
      <div data-hero-animate className="flex flex-wrap items-center gap-2.5">
        <span className="inline-flex items-center gap-1.5 rounded-sm border border-amber-gold/40 bg-amber-dim px-3 py-1 font-mono text-[11px] uppercase tracking-tactical text-amber-gold">
          <Crosshair size={12} />
          01 · PERPETUAL AI SDR ENGINE
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-sm border border-harbor-line bg-harbor-navy px-3 py-1 font-mono text-[11px] uppercase tracking-tactical text-alabaster-muted">
          <MessageSquare size={12} className="text-teal-signal" />
          02 · 24/7 BILINGUAL WHATSAPP &amp; CRM AI
        </span>
      </div>

      {/* Headline */}
      <h1
        data-hero-animate
        className="mt-7 max-w-5xl font-display text-4xl font-bold leading-[1.08] tracking-tight text-alabaster sm:text-5xl lg:text-7xl"
      >
        Autonomous <span className="text-amber-gold">AI Revenue Employees</span>{" "}
        for B2B Leaders.
      </h1>

      {/* Subheadline */}
      <p
        data-hero-animate
        className="mt-7 max-w-3xl text-lg leading-8 text-alabaster-muted"
      >
        Engineered by Seshank Chinnapotula (M.Tech, IIT Madras): browser-verified
        &lt;30-day buying-signal AI SDRs that protect your primary domain, and 24/7
        bilingual Arabic/English WhatsApp &amp; CRM qualifiers built for US, UK, UAE,
        and KSA teams.
      </p>

      {/* Proof Strip */}
      <div
        data-hero-animate
        className="mt-6 flex flex-wrap items-center gap-2.5 pt-2"
      >
        <div className="inline-flex items-center gap-2 rounded-sm border border-harbor-line bg-harbor-navy/80 px-3 py-1.5 font-mono text-xs text-alabaster-muted">
          <ShieldCheck size={14} className="text-amber-gold" />
          <span>&lt;2% Hard-Bounce Guarantee</span>
        </div>
        <div className="inline-flex items-center gap-2 rounded-sm border border-harbor-line bg-harbor-navy/80 px-3 py-1.5 font-mono text-xs text-alabaster-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-teal-signal" />
          <span>&lt;30-Day Live Hiring &amp; Stack Signals</span>
        </div>
        <div className="inline-flex items-center gap-2 rounded-sm border border-harbor-line bg-harbor-navy/80 px-3 py-1.5 font-mono text-xs text-alabaster-muted">
          <span className="font-bold text-amber-gold">100%</span>
          <span>Primary-Domain Safe (Isolated Infrastructure)</span>
        </div>
        <div className="inline-flex items-center gap-2 rounded-sm border border-harbor-line bg-harbor-navy/80 px-3 py-1.5 font-mono text-xs text-alabaster-muted">
          <span className="font-bold text-teal-signal">14 Days</span>
          <span>Live Deployment</span>
        </div>
      </div>

      {/* CTAs */}
      <div data-hero-animate className="mt-10 flex flex-wrap items-center gap-4 sm:gap-5">
        <a
          href={siteKnowledge.contact.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          id="cta-book-live-demo"
          className="focus-ring inline-flex items-center gap-3 rounded-sm border border-amber-gold bg-amber-gold px-6 py-4 font-mono text-sm font-semibold uppercase tracking-tactical text-obsidian shadow-gold transition-all duration-300 hover:bg-amber-light"
          aria-label="Book 15-Min Live Demo"
        >
          Book 15-Min Live Demo
          <ArrowUpRight size={18} />
        </a>
        <button
          type="button"
          id="cta-signal-sample"
          onClick={() => openSniperModal("Request 3-Account Live Signal Walkthrough")}
          className="focus-ring inline-flex items-center gap-3 rounded-sm border border-harbor-line bg-harbor-navy px-6 py-4 font-mono text-sm uppercase tracking-tactical text-alabaster-muted transition-all duration-300 hover:border-amber-gold hover:text-alabaster"
          aria-label="Request 3-Account Live Signal Sample"
        >
          Request 3-Account Live Signal Sample
          <ArrowUpRight size={16} />
        </button>
      </div>

      {/* Status strip */}
      <div
        data-hero-animate
        className="mt-12 flex flex-wrap items-center gap-3 border-t border-harbor-line pt-6 font-mono text-xs uppercase tracking-tactical text-alabaster-ash"
      >
        <span className="inline-block h-2 w-2 rounded-full bg-teal-signal" />
        <span>SESHANK CHINNAPOTULA (M.TECH, IIT MADRAS) · US, UK, UAE &amp; KSA B2B TEAMS</span>
      </div>
    </section>
  );
}
