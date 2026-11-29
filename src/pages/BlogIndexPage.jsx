import { Link } from "react-router-dom";
import { ArrowUpRight, Clock, Calendar, BookOpen } from "lucide-react";
import { blogPosts } from "../data/blogPosts.js";

export default function BlogIndexPage() {
  return (
    <div className="relative z-10 mx-auto max-w-5xl px-5 py-32 sm:px-8 lg:px-10">
      {/* Header */}
      <div>
        <p className="eyebrow">PUBLICATIONS &amp; FIELD REPORTS</p>
        <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-alabaster sm:text-5xl">
          Systems Engineering Dispatch
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-alabaster-muted">
          Battlefield benchmarks, architectural post-mortems, and engineering insights on deploying production agentic AI systems.
        </p>
      </div>

      {/* Articles List */}
      <div className="mt-14 grid gap-8">
        {blogPosts.map((post) => (
          <article
            key={post.slug}
            className="group relative rounded-sm border border-harbor-line bg-harbor-navy/90 p-8 sm:p-10 transition-all duration-300 hover:border-amber-gold/60 hover:shadow-luxury"
          >
            {/* Top gradient highlight */}
            <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-amber-gold to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-alabaster-ash">
              <span className="flex items-center gap-1.5">
                <Calendar size={13} className="text-amber-gold" />
                {post.date}
              </span>
              <span>·</span>
              <span className="flex items-center gap-1.5">
                <Clock size={13} className="text-teal-signal" />
                {post.readTime}
              </span>
              <span>·</span>
              <span className="text-alabaster-muted font-semibold">{post.author}</span>
            </div>

            {/* Title */}
            <h2 className="mt-4 font-display text-xl font-bold leading-snug text-alabaster transition-colors group-hover:text-amber-gold sm:text-2xl">
              <Link to={`/blog/${post.slug}`} className="focus:outline-none">
                {post.title}
              </Link>
            </h2>

            {/* Summary */}
            <p className="mt-4 text-sm leading-relaxed text-alabaster-muted">
              {post.summary}
            </p>

            {/* Tags */}
            <div className="mt-6 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-sm border border-harbor-line bg-obsidian px-2.5 py-1 font-mono text-[10px] uppercase tracking-tactical text-teal-signal"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Read more CTA */}
            <div className="mt-8 flex items-center justify-between border-t border-harbor-line pt-6">
              <Link
                to={`/blog/${post.slug}`}
                className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-tactical text-amber-gold hover:text-amber-light"
                aria-label={`Read full article: ${post.title}`}
              >
                READ TECHNICAL BREAKDOWN
                <ArrowUpRight size={14} />
              </Link>
              <BookOpen size={16} className="text-alabaster-ash opacity-40 transition-all group-hover:text-amber-gold group-hover:opacity-100" />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
