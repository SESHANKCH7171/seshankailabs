import { useState, useEffect } from "react";
import { useLocation, BrowserRouter, Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import NavBar from "./components/NavBar.jsx";
import HomePage from "./pages/HomePage.jsx";
import EngineeringPage from "./pages/EngineeringPage.jsx";
import ArchitectureDetailPage from "./pages/ArchitectureDetailPage.jsx";
import BlogIndexPage from "./pages/BlogIndexPage.jsx";
import BlogPostPage from "./pages/BlogPostPage.jsx";
import OutboundPage from "./pages/OutboundPage.jsx";
import SniperDossierModal from "./components/SniperDossierModal.jsx";
import ChatWidget from "./components/ChatWidget.jsx";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
    } else {
      const id = hash.replace("#", "");
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTier, setModalTier] = useState("Request 3-Account Live Signal Walkthrough");

  useEffect(() => {
    const handleOpenModal = (e) => {
      if (e.detail?.tier) {
        setModalTier(e.detail.tier);
      }
      setModalOpen(true);
    };

    window.addEventListener("open-sniper-dossier-modal", handleOpenModal);
    return () => window.removeEventListener("open-sniper-dossier-modal", handleOpenModal);
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Analytics />
      <main
        data-scroll-root
        className="relative min-h-screen overflow-hidden bg-obsidian text-alabaster-muted font-sans"
      >
        {/* Subtle executive ambient vignette */}
        <div className="fixed inset-0 bg-gradient-to-b from-harbor-navy/25 via-transparent to-obsidian-deep/80 pointer-events-none" />

        <NavBar />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/engineering" element={<EngineeringPage />} />
          <Route path="/outbound" element={<OutboundPage />} />
          <Route path="/architectures/:id" element={<ArchitectureDetailPage />} />
          <Route path="/blog" element={<BlogIndexPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>

        {/* Global Persistent Footer */}
        <footer className="relative z-10 border-t border-harbor-line bg-obsidian-deep">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-10 sm:flex-row sm:px-8 lg:px-10">
            <span className="font-display text-xs font-semibold tracking-tactical text-alabaster-ash">
              © 2026 SESHANK AI LABS
            </span>
            <span className="font-mono text-xs tracking-tactical text-alabaster-ash">
              PERPETUAL AI SDR &amp; LIVE SIGNAL ENGINE · US, UK, UAE &amp; KSA
            </span>
            <a
              href="mailto:seshank@seshankailabs.com"
              className="font-mono text-xs text-alabaster-ash transition-colors hover:text-amber-gold"
            >
              seshank@seshankailabs.com
            </a>
          </div>
        </footer>

        {/* Global Formspree Sniper Dossier Requisition Modal */}
        <SniperDossierModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          initialTier={modalTier}
        />

        {/* Global Hybrid Jev / Gemini 2.5 Flash Chatbot */}
        <ChatWidget />
      </main>
    </BrowserRouter>
  );
}
