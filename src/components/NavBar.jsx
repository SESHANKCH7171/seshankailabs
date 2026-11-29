import { useState, useEffect, useCallback } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ArrowLeft } from "lucide-react";
import { sections } from "../data/sections.js";

function HexNexusLogo() {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className="h-5 w-5 transition-transform duration-300 group-hover:scale-110"
      aria-hidden="true"
    >
      <polygon
        points="16,3 28,10 28,24 16,31 4,24 4,10"
        stroke="#C88A2E"
        strokeWidth="1.6"
        strokeLinejoin="round"
        className="opacity-90"
      />
      <line x1="16" y1="17" x2="28" y2="10" stroke="#E0A64B" strokeWidth="1.3" strokeDasharray="2 2" />
      <line x1="16" y1="17" x2="16" y2="31" stroke="#E0A64B" strokeWidth="1.3" strokeDasharray="2 2" />
      <line x1="16" y1="17" x2="4" y2="10" stroke="#E0A64B" strokeWidth="1.3" strokeDasharray="2 2" />
      <circle cx="28" cy="10" r="1.8" fill="#C88A2E" />
      <circle cx="16" cy="31" r="1.8" fill="#C88A2E" />
      <circle cx="4" cy="10" r="1.8" fill="#C88A2E" />
      <circle cx="16" cy="17" r="4.5" fill="#0B0F17" stroke="#C88A2E" strokeWidth="1.4" />
      <circle cx="16" cy="17" r="2.2" fill="#2DD4BF" />
    </svg>
  );
}

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === "/";
  const isEngineering = location.pathname === "/engineering";
  const isBlog = location.pathname.startsWith("/blog");
  const isArchitecture = location.pathname.startsWith("/architectures");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return undefined;
    const observers = [];
    sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(section.id);
        },
        { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((obs) => obs.disconnect());
  }, [isHome]);

  const handleNavClick = useCallback(
    (id) => {
      setMobileOpen(false);
      if (isHome) {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      } else {
        navigate(`/#${id}`);
      }
    },
    [isHome, navigate]
  );

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || !isHome
            ? "border-b border-harbor-line bg-harbor-glass backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => {
              if (isHome) window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="group flex items-center gap-3 font-display text-sm font-bold tracking-tactical text-alabaster"
            aria-label="Seshank AI Labs — Home"
          >
            <span className="grid h-9 w-9 place-items-center rounded-sm border border-amber-gold/40 bg-amber-dim text-amber-gold shadow-gold">
              <HexNexusLogo />
            </span>
            SESHANK AI LABS
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {isHome ? (
              sections.map((s) => (
                <button
                  type="button"
                  key={s.id}
                  onClick={() => handleNavClick(s.id)}
                  className={`px-3 py-2 font-mono text-xs uppercase tracking-tactical transition-colors ${
                    activeSection === s.id && !isBlog && !isEngineering
                      ? "text-amber-gold font-semibold"
                      : "text-alabaster-ash hover:text-alabaster"
                  }`}
                >
                  {s.label}
                </button>
              ))
            ) : (
              <>
                <Link
                  to="/"
                  className="flex items-center gap-1.5 px-3 py-2 font-mono text-xs uppercase tracking-tactical text-alabaster-ash transition-colors hover:text-amber-gold"
                >
                  <ArrowLeft size={13} />
                  HOME
                </Link>
                <button
                  type="button"
                  onClick={() => handleNavClick("services")}
                  className="px-3 py-2 font-mono text-xs uppercase tracking-tactical text-alabaster-ash transition-colors hover:text-alabaster"
                >
                  SERVICES
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick("lead-intelligence")}
                  className="px-3 py-2 font-mono text-xs uppercase tracking-tactical text-alabaster-ash transition-colors hover:text-alabaster"
                >
                  B2B LEAD INTEL
                </button>
              </>
            )}

            {/* Engineering & Proof Link */}
            <Link
              to="/engineering"
              className={`px-3 py-2 font-mono text-xs uppercase tracking-tactical transition-colors ${
                isEngineering || isArchitecture
                  ? "text-amber-gold font-semibold"
                  : "text-alabaster-ash hover:text-alabaster"
              }`}
            >
              ENGINEERING
            </Link>

            {/* Systems Engineering Dispatch */}
            <Link
              to="/blog"
              className={`px-3 py-2 font-mono text-xs uppercase tracking-tactical transition-colors ${
                isBlog ? "text-amber-gold font-semibold" : "text-alabaster-ash hover:text-alabaster"
              }`}
            >
              DISPATCH
            </Link>

            <button
              type="button"
              onClick={() => handleNavClick("contact")}
              className="ml-4 rounded-sm border border-amber-gold bg-amber-dim px-4 py-2 font-mono text-xs uppercase tracking-tactical text-amber-gold transition-colors hover:bg-amber-gold hover:text-obsidian"
              aria-label="Start a conversation"
            >
              START A CONVERSATION
            </button>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="grid h-10 w-10 place-items-center text-alabaster-muted md:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] flex flex-col bg-obsidian/98 backdrop-blur-lg">
          <div className="flex items-center justify-between border-b border-harbor-line px-5 py-4 sm:px-8">
            <span className="flex items-center gap-3 font-display text-sm font-bold tracking-tactical text-alabaster">
              <span className="grid h-8 w-8 place-items-center rounded-sm border border-amber-gold/40 bg-amber-dim text-amber-gold">
                <HexNexusLogo />
              </span>
              SESHANK AI LABS
            </span>
            <button
              onClick={() => setMobileOpen(false)}
              className="grid h-10 w-10 place-items-center text-alabaster-muted"
              aria-label="Close navigation menu"
            >
              <X size={22} />
            </button>
          </div>
          <nav className="flex flex-1 flex-col items-center justify-center gap-6">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="font-mono text-lg uppercase tracking-tactical text-alabaster"
            >
              HOME
            </Link>
            <button
              type="button"
              onClick={() => handleNavClick("services")}
              className="font-mono text-lg uppercase tracking-tactical text-amber-gold font-semibold"
            >
              3-PILLAR SERVICES
            </button>
            <button
              type="button"
              onClick={() => handleNavClick("lead-intelligence")}
              className="font-mono text-lg uppercase tracking-tactical text-alabaster-ash hover:text-amber-gold"
            >
              B2B LEAD INTELLIGENCE
            </button>
            <Link
              to="/engineering"
              onClick={() => setMobileOpen(false)}
              className={`font-mono text-lg uppercase tracking-tactical ${
                isEngineering ? "text-amber-gold" : "text-alabaster-ash hover:text-amber-gold"
              }`}
            >
              ENGINEERING &amp; PROOF
            </Link>
            <Link
              to="/blog"
              onClick={() => setMobileOpen(false)}
              className={`font-mono text-lg uppercase tracking-tactical ${
                isBlog ? "text-amber-gold" : "text-alabaster-ash hover:text-amber-gold"
              }`}
            >
              SYSTEMS DISPATCH
            </Link>
            <button
              type="button"
              onClick={() => handleNavClick("about")}
              className="font-mono text-lg uppercase tracking-tactical text-alabaster-ash hover:text-amber-gold"
            >
              ABOUT FOUNDER
            </button>
            <button
              type="button"
              onClick={() => handleNavClick("contact")}
              className="mt-4 rounded-sm border border-amber-gold bg-amber-gold px-8 py-3 font-mono text-sm font-semibold uppercase tracking-tactical text-obsidian"
            >
              START A CONVERSATION
            </button>
          </nav>
        </div>
      )}
    </>
  );
}
