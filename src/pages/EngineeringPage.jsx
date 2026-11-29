import { Link } from "react-router-dom";
import { ArrowUpRight, Calendar, Clock } from "lucide-react";
import ValueStack from "../components/sections/ValueStack.jsx";
import CaseStudies from "../components/sections/CaseStudies.jsx";
import { blogPosts } from "../data/blogPosts.js";

export default function EngineeringPage() {
  return (
    <div className="relative z-10 pt-24">
      {/* Engineering Header */}
      <section className="mx-auto max-w-6xl px-5 pt-10 pb-4 sm:px-8 lg:px-10">
        <p className="eyebrow">TECHNICAL PROOF &amp; GOVERNANCE</p>
        <h1 className="mt-4 max-w-4xl font-display text-3xl font-bold leading-tight text-alabaster sm:text-5xl">
          Deterministic AI Engineering &amp; Systems Dispatch
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-alabaster-muted">
          Deep-dive architectural blueprints, PyRIT adversarial red-teaming benchmarks, and production field reports
          from Seshank Chinnapotula (M.Tech IIT Madras).
        </p>
      </section>

      {/* 4 Production Archetypes */}
      <ValueStack />

      {/* Deterministic Architecture Benchmarks Table */}
      <CaseStudies />

      {/* Systems Engineering Dispatch (All 6 Articles) */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-4 border-t border-harbor-line pt-16 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">SYSTEMS ENGINEERING DISPATCH</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-alabaster sm:text-4xl">
              All 6 Field Reports &amp; Benchmarks
            </h2>
          </div>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-tactical text-amber-gold hover:text-amber-light"
          >
            Open Full Dispatch Archive
            <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col justify-between rounded-sm border border-harbor-line bg-harbor-navy/80 p-6 transition-all duration-300 hover:border-amber-gold/60"
            >
              <div>
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-alabaster-ash">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar size={12} className="text-amber-gold" />
                    {post.date}
                  </span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock size={12} className="text-teal-signal" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-lg font-bold leading-snug text-alabaster transition-colors group-hover:text-amber-gold">
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-alabaster-muted line-clamp-3">
                  {post.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {post.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-sm border border-harbor-line bg-obsidian px-2 py-0.5 font-mono text-[10px] uppercase tracking-tactical text-teal-signal"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 border-t border-harbor-line pt-4">
                <Link
                  to={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-tactical text-amber-gold hover:text-amber-light"
                >
                  Read Technical Breakdown
                  <ArrowUpRight size={13} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
