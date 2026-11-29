import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Clock, Calendar, Share2, ArrowUpRight, Terminal, Layers } from "lucide-react";
import { blogPosts } from "../data/blogPosts.js";
import HotelArchitectureDiagram from "../components/HotelArchitectureDiagram.jsx";

function renderFormattedText(text) {
  if (!text) return "";
  return text
    .replace(
      /\[(.*?)\]\((https?:\/\/[^\s)]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-amber-gold hover:text-white underline decoration-amber-gold/60 underline-offset-4 transition-colors font-mono font-medium inline-flex items-center gap-0.5">$1 <span class="text-[10px]">↗</span></a>'
    )
    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-bold">$1</strong>')
    .replace(/`([^`]+)`/g, '<code class="rounded bg-obsidian-deep border border-harbor-line px-1.5 py-0.5 font-mono text-xs text-teal-signal">$1</code>');
}

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="relative z-10 mx-auto max-w-4xl px-5 py-40 text-center">
        <p className="font-mono text-sm uppercase text-amber-gold">404 · ARTICLE UNRESOLVED</p>
        <h1 className="mt-4 font-display text-3xl font-bold text-white">Publication Not Found</h1>
        <p className="mt-4 text-alabaster-muted">The requested engineering report does not exist or has been archived.</p>
        <Link
          to="/blog"
          className="mt-8 inline-flex items-center gap-2 border border-amber-gold px-6 py-3 font-mono text-sm text-amber-gold hover:bg-amber-gold hover:text-obsidian transition-colors"
        >
          <ArrowLeft size={16} /> RETURN TO PUBLICATIONS
        </Link>
      </div>
    );
  }

  return (
    <article className="relative z-10 mx-auto max-w-4xl px-5 py-32 sm:px-8 lg:px-10">
      {/* Back link */}
      <Link
        to="/blog"
        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-tactical text-alabaster-ash hover:text-amber-gold transition-colors"
      >
        <ArrowLeft size={14} />
        BACK TO PUBLICATIONS
      </Link>

      {/* Title & Metadata */}
      <div className="mt-8">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-alabaster-ash">
          <span className="flex items-center gap-1.5">
            <Calendar size={13} className="text-amber-gold" />
            {post.date}
          </span>
          <span>·</span>
          <span className="flex items-center gap-1.5">
            <Clock size={13} className="text-teal-signal" />
            {post.readTime}
          </span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
          {post.title}
        </h1>

        {/* Author info card */}
        <div className="mt-8 flex items-center justify-between border-y border-harbor-line py-5">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center border border-amber-gold/60 bg-amber-dim font-display text-xs font-bold text-amber-gold">
              SC
            </div>
            <div>
              <p className="font-mono text-sm font-semibold text-white">{post.author}</p>
              <p className="font-mono text-xs text-alabaster-ash">{post.authorTitle} · M.Tech IIT Madras</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="hidden sm:inline-block border border-harbor-line bg-obsidian-deep px-2 py-0.5 font-mono text-[9px] uppercase tracking-tactical text-alabaster-ash"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Summary Lead Paragraph */}
      <div className="mt-10 border-l-2 border-amber-gold bg-amber-dim/30 p-6 font-mono text-sm leading-relaxed text-alabaster-muted">
        <span className="text-amber-gold font-semibold uppercase">[EXECUTIVE SUMMARY]: </span>
        {post.summary}
      </div>

      {/* Video Demonstration Embed */}
      {post.youtubeId && (
        <div className="mt-10 overflow-hidden rounded-lg border border-amber-gold/50 bg-harbor-navy shadow-[0_0_35px_rgba(255,26,26,0.12)]">
          <div className="flex items-center justify-between border-b border-harbor-line bg-obsidian-deep px-4 py-3 font-mono text-xs text-alabaster-ash">
            <span className="flex items-center gap-2.5 font-bold tracking-tactical text-white">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-gold opacity-75"></span>
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-gold"></span>
              </span>
              LIVE SYSTEM DEMONSTRATION · 1:49 MIN
            </span>
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline-block rounded border border-amber-gold/40 bg-amber-dim px-2.5 py-0.5 text-[10px] font-semibold text-amber-gold">
                WEBRTC AUDIO + LANGGRAPH
              </span>
              <a
                href={`https://youtu.be/${post.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded border border-harbor-line bg-obsidian-deep px-2.5 py-1 text-[11px] text-white hover:border-amber-gold hover:text-amber-gold transition-colors"
              >
                <span>OPEN ON YOUTUBE</span>
                <ArrowUpRight size={12} />
              </a>
            </div>
          </div>
          <div className="relative aspect-video w-full bg-obsidian-deep">
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube.com/embed/${post.youtubeId}?rel=0`}
              title="Hotel Copilot Live WebRTC Voice Demo"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
      )}

      {/* Render Content */}
      <div className="mt-12 space-y-8 font-sans text-base leading-8 text-alabaster-muted">
        {post.content.split("\n\n").map((block, idx) => {
          const trimmed = block.trim();
          if (!trimmed) return null;

          // Headings
          if (trimmed.startsWith("### ")) {
            return (
              <h3 key={idx} className="font-display text-2xl font-bold text-white pt-6 border-t border-harbor-line">
                {trimmed.replace("### ", "")}
              </h3>
            );
          }

          if (trimmed.startsWith("---")) {
            return <hr key={idx} className="border-harbor-line my-8" />;
          }

          // Code blocks & Architecture Diagrams
          if (trimmed.startsWith("```")) {
            const lines = trimmed.split("\n");
            const lang = lines[0].replace("```", "").trim();
            const code = lines.slice(1, -1).join("\n");
            const isArchitecture = ["architecture", "diagram", "ascii"].includes(lang.toLowerCase());

            if (isArchitecture && (code.includes("LangGraph pipeline") || code.includes("GM Dashboard"))) {
              return <HotelArchitectureDiagram key={idx} />;
            }

            return (
              <div
                key={idx}
                className={`border bg-harbor-navy p-5 my-6 overflow-hidden ${
                  isArchitecture ? "border-teal-signal/40 shadow-[0_0_20px_rgba(245,158,11,0.05)]" : "border-harbor-line"
                }`}
              >
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-harbor-line font-mono text-[10px] uppercase text-alabaster-ash">
                  <span className="flex items-center gap-2 text-white">
                    {isArchitecture ? (
                      <Layers size={14} className="text-teal-signal" />
                    ) : (
                      <Terminal size={12} className="text-amber-gold" />
                    )}
                    <span className="font-semibold tracking-tactical">
                      {isArchitecture ? "SYSTEM TOPOLOGY & PIPELINE GRAPH" : "PRODUCTION IMPLEMENTATION"}
                    </span>
                  </span>
                  <span className={`px-2 py-0.5 border text-[9px] ${
                    isArchitecture
                      ? "border-teal-signal/50 text-teal-signal bg-teal-signal/10"
                      : "border-harbor-line text-teal-signal bg-obsidian-deep"
                  }`}>
                    {lang || "CODE"}
                  </span>
                </div>
                <pre
                  className={`overflow-x-auto font-mono text-xs leading-relaxed p-2 rounded bg-obsidian-deep/80 ${
                    isArchitecture ? "text-alabaster-muted font-semibold" : "text-amber-gold"
                  }`}
                >
                  <code>{code}</code>
                </pre>
              </div>
            );
          }

          // Tables
          if (trimmed.includes("|") && trimmed.includes("\n|")) {
            const tableRows = trimmed.split("\n").filter((r) => !r.includes("---"));
            const headers = tableRows[0].split("|").map((c) => c.trim()).filter(Boolean);
            const rows = tableRows.slice(1).map((r) => r.split("|").map((c) => c.trim()).filter(Boolean));

            return (
              <div key={idx} className="overflow-x-auto border border-harbor-line bg-harbor-navy my-6">
                <table className="w-full text-left font-mono text-xs">
                  <thead className="border-b border-harbor-line bg-obsidian-deep text-teal-signal">
                    <tr>
                      {headers.map((h, i) => (
                        <th key={i} className="p-3.5 font-semibold tracking-tactical uppercase">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-harbor-line">
                    {rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-amber-dim/30">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="p-3.5 text-alabaster-muted">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          }

          // List items
          if (trimmed.startsWith("- ")) {
            const items = trimmed.split("\n- ").map((item) => item.replace(/^- /, ""));
            return (
              <ul key={idx} className="space-y-2 list-disc list-inside text-alabaster-muted">
                {items.map((it, i) => (
                  <li
                    key={i}
                    dangerouslySetInnerHTML={{
                      __html: renderFormattedText(it),
                    }}
                  />
                ))}
              </ul>
            );
          }

          // Dedicated Repository & Demo Action Buttons
          if (trimmed.includes("github.com/SESHANKCH7171/")) {
            const githubMatch = trimmed.match(/https:\/\/github\.com\/[^\s)]+/);
            const githubUrl = githubMatch ? githubMatch[0] : "https://github.com/SESHANKCH7171";

            const youtubeMatch = trimmed.match(/https?:\/\/(?:youtu\.be\/|www\.youtube\.com\/)[^\s)]+/);
            const webDemoMatch = trimmed.match(/https?:\/\/(?!github\.com|youtu\.be|www\.youtube\.com)[^\s)]+/);

            const secondUrl = youtubeMatch ? youtubeMatch[0] : (webDemoMatch ? webDemoMatch[0] : null);
            const isYouTube = !!youtubeMatch;
            const secondLabel = isYouTube ? "WATCH ON YOUTUBE" : "LIVE CLOUD DEPLOYMENT";
            const secondIcon = isYouTube ? "📺" : "🌐";

            return (
              <div key={idx} className="my-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded border border-amber-gold/60 bg-amber-dim hover:bg-amber-gold hover:text-obsidian text-amber-gold font-mono text-xs font-bold transition-all group"
                >
                  <span className="flex items-center gap-2">
                    <Terminal size={16} />
                    <span>OPEN-SOURCE GITHUB REPO</span>
                  </span>
                  <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>

                {secondUrl ? (
                  <a
                    href={secondUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 rounded border border-teal-signal/60 bg-teal-dim hover:bg-teal-signal hover:text-obsidian text-teal-signal font-mono text-xs font-bold transition-all group"
                  >
                    <span className="flex items-center gap-2">
                      <span>{secondIcon}</span>
                      <span>{secondLabel}</span>
                    </span>
                    <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                ) : (
                  <div className="flex items-center justify-between p-4 rounded border border-harbor-line bg-harbor-navy font-mono text-xs text-alabaster-ash">
                    <span className="flex items-center gap-2">
                      <Layers size={16} className="text-amber-gold" />
                      <span>PRODUCTION-VERIFIED ARTIFACT</span>
                    </span>
                    <span className="text-[10px] uppercase text-teal-signal font-semibold">ENTERPRISE READY</span>
                  </div>
                )}
              </div>
            );
          }

          // Standard paragraph with clickable links
          return (
            <p
              key={idx}
              className="text-base leading-relaxed text-alabaster-muted"
              dangerouslySetInnerHTML={{
                __html: renderFormattedText(trimmed),
              }}
            />
          );
        })}
      </div>

      {/* Article footer callout */}
      <div className="mt-16 border border-amber-gold/60 bg-amber-dim p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h3 className="font-display text-2xl font-bold text-white">Tackling High Latency or GPU Bills?</h3>
          <p className="mt-2 text-sm leading-relaxed text-alabaster-muted max-w-xl">
            Seshank AI Labs deploys custom async gateways, semantic cache hierarchies, and guardrails to optimize agentic pipelines.
          </p>
        </div>
        <Link
          to="/#contact"
          className="shrink-0 inline-flex items-center gap-3 border border-amber-gold bg-amber-gold px-6 py-4 font-mono text-xs uppercase tracking-tactical text-obsidian font-semibold hover:bg-transparent hover:text-amber-gold transition-all"
        >
          DISCUSS ARCHITECTURE <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  );
}
