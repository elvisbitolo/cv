"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { estimateReadingTime, getPostDate } from "@/lib/blog-data";

function formatDate(post) {
  const date = getPostDate(post);
  return date ? new Intl.DateTimeFormat("en", { day: "numeric", month: "short", year: "numeric" }).format(date) : "Article";
}

export default function BlogList({ posts }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const categories = useMemo(() => ["All", ...new Set(posts.map((post) => post.category).filter(Boolean))], [posts]);
  const filtered = useMemo(() => posts.filter((post) => {
    const text = [post.title, post.excerpt, post.category, ...(post.tags || [])].join(" ").toLowerCase();
    return text.includes(search.trim().toLowerCase()) && (category === "All" || post.category === category);
  }), [posts, search, category]);
  const featured = filtered.find((post) => post.featured) || filtered[0];

  return (
    <>
      <div className="mt-10 grid gap-3 sm:grid-cols-[1fr_auto]">
        <label className="flex min-h-12 items-center gap-3 rounded-xl border border-ink/10 bg-surface px-4">
          <Search size={18} className="text-ink/45" />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search engineering notes..." aria-label="Search articles" className="w-full bg-transparent text-sm outline-none placeholder:text-ink/40" />
        </label>
        <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter by category" className="min-h-12 rounded-xl border border-ink/10 bg-surface px-4 text-sm font-semibold">
          {categories.map((item) => <option key={item} value={item}>{item === "All" ? "All topics" : item}</option>)}
        </select>
      </div>

      {featured ? (
        <article className="mt-8 overflow-hidden rounded-2xl border border-ink/10 bg-surface">
          {featured.coverImage ? <Link href={`/blog/${featured.slug}`} className="block overflow-hidden"><img src={featured.coverImage} alt={featured.coverImageAlt || featured.title} className="h-64 w-full object-cover sm:h-80" /></Link> : null}
          <div className="p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-copper"><span>Featured article</span><span aria-hidden="true">·</span><span>{featured.category || "Engineering"}</span></div>
            <h2 className="mt-4 max-w-3xl text-3xl font-black leading-tight sm:text-4xl"><Link href={`/blog/${featured.slug}`} className="hover:text-copper">{featured.title}</Link></h2>
            {featured.excerpt ? <p className="mt-4 max-w-2xl leading-7 text-ink/65">{featured.excerpt}</p> : null}
            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-semibold text-ink/55"><span>{formatDate(featured)}</span><span>{estimateReadingTime(featured.content)} min read</span></div>
            <Link href={`/blog/${featured.slug}`} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-copper">Read article <ArrowUpRight size={16}/></Link>
          </div>
        </article>
      ) : null}

      <div className="mt-10 flex items-end justify-between gap-4"><div><p className="text-xs font-black uppercase tracking-[0.18em] text-copper">The archive</p><h2 className="mt-2 text-2xl font-black">Latest writing</h2></div><p className="text-xs font-semibold text-ink/50">{filtered.length} {filtered.length === 1 ? "article" : "articles"}</p></div>
      {filtered.length === 0 ? <p className="mt-5 rounded-xl border border-ink/10 bg-surface p-6 text-sm text-ink/65">No articles match your search. Try another keyword or topic.</p> : (
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {filtered.filter((post) => post.id !== featured?.id).map((post) => (
            <article key={post.id} className="group overflow-hidden rounded-xl border border-ink/10 bg-surface">
              {post.coverImage ? <Link href={`/blog/${post.slug}`} className="block overflow-hidden"><img src={post.coverImage} alt={post.coverImageAlt || post.title} loading="lazy" className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" /></Link> : null}
              <div className="p-6">
                <p className="text-xs font-black uppercase tracking-wider text-copper">{post.category || (post.tags || []).slice(0, 2).join(" · ") || "Engineering"}</p>
                <h3 className="mt-3 text-xl font-black leading-snug"><Link href={`/blog/${post.slug}`} className="hover:text-copper">{post.title}</Link></h3>
                {post.excerpt ? <p className="mt-3 line-clamp-3 text-sm leading-7 text-ink/65">{post.excerpt}</p> : null}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs font-semibold text-ink/50"><span>{formatDate(post)} · {estimateReadingTime(post.content)} min read</span><Link href={`/blog/${post.slug}`} aria-label={`Read ${post.title}`} className="inline-flex items-center gap-1 font-bold text-copper">Read <ArrowUpRight size={14}/></Link></div>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
