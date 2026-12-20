import { useState, useEffect } from "react";
import { X, Send, ShieldCheck, CheckCircle2, ArrowUpRight, Crosshair, Mail } from "lucide-react";

export default function SniperDossierModal({ isOpen, onClose, initialTier = "Request 3-Account Live Signal Walkthrough" }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    targetIcp: "",
    selectedTier: initialTier,
  });
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    setFormData((prev) => ({ ...prev, selectedTier: initialTier }));
  }, [initialTier]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    if (!formData.name || !formData.email) return;

    setSending(true);
    setErrorMsg("");

    try {
      const response = await fetch("https://formspree.io/f/xjgqedjn", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          source: "B2B Sniper Lead Intelligence Requisition",
          name: formData.name,
          email: formData.email,
          company: formData.company,
          tier: formData.selectedTier,
          target_icp_and_stack: formData.targetIcp,
          submitted_at: new Date().toISOString(),
        }),
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        setErrorMsg("Submission failed. Please email seshank@seshankailabs.com directly.");
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("Network error. Please email seshank@seshankailabs.com directly.");
    } finally {
      setSending(false);
    }
  };

  const inputClass =
    "w-full border border-harbor-line bg-obsidian-deep px-3.5 py-2.5 font-mono text-xs text-white placeholder:text-alabaster-ash transition-colors focus:border-amber-gold focus:outline-none";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-obsidian/85 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl border border-amber-gold/60 bg-harbor-navy p-6 sm:p-8 shadow-gold max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 grid h-8 w-8 place-items-center text-alabaster-ash transition-colors hover:text-white hover:bg-white/5"
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="mx-auto mb-4 grid h-14 w-14 place-items-center border border-amber-gold bg-amber-dim text-amber-gold shadow-gold">
              <CheckCircle2 size={28} />
            </div>
            <p className="font-mono text-xs uppercase tracking-tactical text-amber-gold">
              DOSSIER REQUISITION LOGGED
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-white">
              Uplink Established
            </h3>
            <p className="mt-3 text-sm text-alabaster-muted leading-relaxed max-w-md mx-auto">
              Your parameters have been transmitted directly to Seshank Chinnapotula.
              I will prepare your 3-account live signal walkthrough and follow up within 24 hours.
            </p>

            <div className="mt-6 border-t border-harbor-line pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="mailto:seshank@seshankailabs.com"
                className="font-mono text-xs text-alabaster-ash hover:text-amber-gold transition-colors inline-flex items-center gap-1.5"
              >
                <Mail size={13} />
                seshank@seshankailabs.com
              </a>
              <span className="text-harbor-line hidden sm:inline">·</span>
              <a
                href="https://linkedin.com/in/seshankch"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-alabaster-ash hover:text-white transition-colors inline-flex items-center gap-1.5"
              >
                LinkedIn: /in/seshankch
                <ArrowUpRight size={13} />
              </a>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-6 border border-harbor-line px-6 py-2.5 font-mono text-xs uppercase tracking-tactical text-white hover:border-amber-gold hover:text-amber-gold transition-colors"
            >
              Close Window
            </button>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-2 border-b border-harbor-line pb-3">
              <Crosshair size={14} className="text-amber-gold" />
              <span className="font-mono text-[11px] uppercase tracking-tactical text-amber-gold font-bold">
                B2B SNIPER LEAD INTELLIGENCE · FORMSPREE UPLINK
              </span>
            </div>

            <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold text-white">
              Request Your 3-Account Live Signal Demo
            </h3>
            <p className="mt-1 text-xs text-alabaster-muted leading-relaxed">
              Browser-verified inboxes (&lt;2% bounce guarantee), live &lt;30-day buying signals, and a 15-minute live technical walkthrough on your ICP.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              {/* Name & Email Row */}
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5">
                  <span className="font-mono text-[11px] uppercase tracking-tactical text-alabaster-ash">
                    Your Name *
                  </span>
                  <input
                    required
                    className={inputClass}
                    value={formData.name}
                    onChange={handleChange("name")}
                    placeholder="e.g. Seshank Chinnapotula"
                  />
                </label>

                <label className="grid gap-1.5">
                  <span className="font-mono text-[11px] uppercase tracking-tactical text-alabaster-ash">
                    Work Email *
                  </span>
                  <input
                    required
                    type="email"
                    className={inputClass}
                    value={formData.email}
                    onChange={handleChange("email")}
                    placeholder="you@company.com"
                  />
                </label>
              </div>

              {/* Company / Domain */}
              <label className="grid gap-1.5">
                <span className="font-mono text-[11px] uppercase tracking-tactical text-alabaster-ash">
                  Company Name &amp; Domain *
                </span>
                <input
                  required
                  className={inputClass}
                  value={formData.company}
                  onChange={handleChange("company")}
                  placeholder="e.g. Seshank AI Labs (seshankailabs.com)"
                />
              </label>

              {/* Engagement Model Choice */}
              <label className="grid gap-1.5">
                <span className="font-mono text-[11px] uppercase tracking-tactical text-alabaster-ash">
                  Engagement Model
                </span>
                <select
                  className={inputClass}
                  value={formData.selectedTier}
                  onChange={handleChange("selectedTier")}
                >
                  <option value="Request 3-Account Live Signal Walkthrough">
                    Live Signal Proof (3 Verified Accounts + 15-Min Walkthrough · Complimentary)
                  </option>
                  <option value="14-Day AI SDR Deployment Sprint ($3K–$4K)">
                    14-Day Deployment Sprint ($3,000 – $4,000 flat, 50% upfront)
                  </option>
                  <option value="24/7 Bilingual WhatsApp + CRM AI Employee">
                    24/7 Bilingual WhatsApp + CRM AI Employee
                  </option>
                  <option value="Monthly Autonomous Revenue Engine ($3.5K–$5K/mo)">
                    Autonomous Revenue Retainer ($3,500 – $5,000 / mo)
                  </option>
                </select>
              </label>

              {/* Target ICP Requirements */}
              <label className="grid gap-1.5">
                <span className="font-mono text-[11px] uppercase tracking-tactical text-alabaster-ash">
                  Target ICP &amp; Tech Stack Triggers
                </span>
                <textarea
                  className={inputClass}
                  rows={3}
                  value={formData.targetIcp}
                  onChange={handleChange("targetIcp")}
                  placeholder="Target titles (e.g. CTOs, VPs of Eng, Heads of Data), company stage/size, or tech stack requirements (e.g. Snowflake, BigQuery, Cadence, Kubernetes)..."
                />
              </label>

              {errorMsg && (
                <p className="font-mono text-xs text-amber-gold">{errorMsg}</p>
              )}

              {/* Guarantee Strip */}
              <div className="flex items-center gap-2 border border-harbor-line bg-obsidian-deep px-3 py-2">
                <ShieldCheck size={14} className="text-amber-gold shrink-0" />
                <span className="font-mono text-[11px] text-alabaster-muted">
                  Strict &lt;2% hard bounce ceiling with 1-for-1 free replacement guarantee.
                </span>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={sending || !formData.name || !formData.email}
                className="focus-ring mt-2 inline-flex items-center justify-center gap-2 w-full border border-amber-gold bg-amber-gold py-3.5 px-4 font-mono text-xs uppercase tracking-tactical text-obsidian font-bold shadow-gold hover:bg-transparent hover:text-amber-gold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {sending ? "TRANSMITTING TO SESHANK LABS..." : "TRANSMIT DOSSIER REQUISITION"}
                <Send size={14} />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
