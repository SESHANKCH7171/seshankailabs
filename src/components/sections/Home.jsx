import { useEffect, useRef } from "react";
import { ArrowUpRight, ArrowDown, ShieldCheck, Globe, Cpu, Crosshair } from "lucide-react";
import { gsap } from "gsap";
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
      {/* Eyebrow Pills */}
      <div data-hero-animate className="flex flex-wrap items-center gap-2.5">
        <span className="inline-flex items-center gap-1.5 rounded-sm border border-amber-gold/40 bg-amber-dim px-3 py-1 font-mono text-[11px] uppercase tracking-tactical text-amber-gold">
          <Crosshair size={12} />
          01 · B2B LEAD INTELLIGENCE
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-sm border border-harbor-line bg-harbor-navy px-3 py-1 font-mono text-[11px] uppercase tracking-tactical text-alabaster-muted">
          <Globe size={12} className="text-amber-light" />
          02 · EXECUTIVE SITES + AI CHATBOT
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-sm border border-harbor-line bg-harbor-navy px-3 py-1 font-mono text-[11px] uppercase tracking-tactical text-alabaster-muted">
          <Cpu size={12} className="text-teal-signal" />
          03 · CUSTOM AI EMPLOYEES
        </span>
      </div>

      {/* Unified 3-Pillar Executive H1 */}
      <h1
        data-hero-animate
        className="mt-7 max-w-5xl font-display text-4xl font-bold leading-[1.08] tracking-tight text-alabaster sm:text-5xl lg:text-7xl"
      >
        Growth Infrastructure,{" "}
        <span className="text-amber-gold">Executive Sites</span> &amp;{" "}
        <span className="text-alabaster">AI Employees</span> for B2B Leaders.
      </h1>

      {/* Direct, zero-fluff sub-headline */}
      <p
        data-hero-animate
        className="mt-7 max-w-2xl text-lg leading-8 text-alabaster-muted"
      >
        Built by Seshank Chinnapotula (M.Tech IIT Madras): browser-verified B2B buyer dossiers that fill your pipeline,
        48-hour executive websites with a Custom AI Chatbot included, and 24/7 Custom AI Employees across WhatsApp, Email, and CRM.
      </p>

      {/* Proof Strip */}
      <div
        data-hero-animate
        className="mt-6 flex flex-wrap items-center gap-2.5 pt-2"
      >
        <div className="inline-flex items-center gap-2 rounded-sm border border-harbor-line bg-harbor-navy/80 px-3 py-1.5 font-mono text-xs text-alabaster-muted">
          <ShieldCheck size={14} className="text-amber-gold" />
          <span>&lt;2% Bounce Guarantee</span>
        </div>
        <div className="inline-flex items-center gap-2 rounded-sm border border-harbor-line bg-harbor-navy/80 px-3 py-1.5 font-mono text-xs text-alabaster-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-teal-signal" />
          <span>48-Hour Executive Site + AI Chatbot</span>
        </div>
        <div className="inline-flex items-center gap-2 rounded-sm border border-harbor-line bg-harbor-navy/80 px-3 py-1.5 font-mono text-xs text-alabaster-muted">
          <span className="font-bold text-amber-gold">24/7</span>
          <span>Custom AI Employees (WhatsApp · Email · CRM)</span>
        </div>
        <div className="inline-flex items-center gap-2 rounded-sm border border-harbor-line bg-harbor-navy/80 px-3 py-1.5 font-mono text-xs text-alabaster-muted">
          <span className="font-bold text-teal-signal">$0</span>
          <span>Upfront Pilot Option</span>
        </div>
      </div>

      {/* CTAs */}
      <div data-hero-animate className="mt-10 flex flex-wrap items-center gap-4 sm:gap-5">
        <a
          href="#contact"
          id="cta-start-conversation"
          className="focus-ring inline-flex items-center gap-3 rounded-sm border border-amber-gold bg-amber-gold px-6 py-4 font-mono text-sm font-semibold uppercase tracking-tactical text-obsidian shadow-gold transition-all duration-300 hover:bg-amber-light"
          aria-label="Start a conversation"
        >
          Start a Conversation
          <ArrowUpRight size={18} />
        </a>
        <a
          href="#services"
          id="cta-explore-pillars"
          className="focus-ring inline-flex items-center gap-3 rounded-sm border border-harbor-line bg-harbor-navy px-6 py-4 font-mono text-sm uppercase tracking-tactical text-alabaster-muted transition-all duration-300 hover:border-amber-gold hover:text-alabaster"
          aria-label="Explore the 3 pillars"
        >
          Explore the 3 Pillars
          <ArrowDown size={16} />
        </a>
        <button
          type="button"
          onClick={() => openSniperModal("Free 10-Account Sniper Dossier ($0)")}
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-tactical text-alabaster-ash transition-colors hover:text-amber-gold"
        >
          Claim Free 10-Account Lead Pilot &rarr;
        </button>
      </div>

      {/* Status strip */}
      <div
        data-hero-animate
        className="mt-12 flex flex-wrap items-center gap-3 border-t border-harbor-line pt-6 font-mono text-xs uppercase tracking-tactical text-alabaster-ash"
      >
        <span className="inline-block h-2 w-2 rounded-full bg-teal-signal" />
        <span>SESHANK CHINNAPOTULA (M.TECH IIT MADRAS) · GCC, UK &amp; US B2B CORRIDOR</span>
      </div>
    </section>
  );
}
