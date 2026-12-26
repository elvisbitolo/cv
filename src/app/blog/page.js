"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CalendarDays } from "lucide-react";
import { getPublishedPosts } from "@/lib/firestore-service";

export default function BlogPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPublishedPosts()
      .then((items) => setPosts(items.sort((a, b) => (b.createdAt?.toMillis?.() || 0) - (a.createdAt?.toMillis?.() || 0))))
      .catch((error) => console.error("Could not load blog posts", error))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="min-h-screen bg-paper py-16 text-ink">
      <div className="section-shell">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-copper"><ArrowLeft size={16}/>Back to portfolio</Link>
        <p className="mt-12 text-xs font-black uppercase tracking-[0.2em] text-copper">Writing & insights</p>
        <h1 className="mt-3 text-4xl font-black sm:text-5xl">Technical Notes</h1>
        <p className="mt-4 max-w-2xl leading-7 text-ink/65">Development lessons, engineering notes and practical insights from building software.</p>
        <div className="mt-6 max-w-3xl space-y-4 text-sm leading-7 text-ink/70">
          <p>
            These notes document practical work across JavaScript, React, Next.js,
            backend APIs, databases, deployment and technical SEO. The focus is on
            decisions made during real builds: how a feature is structured, why a
            particular implementation is chosen, what problems appear during
            development and how those problems are tested and resolved.
          </p>
          <p>
            I write for developers, founders and teams who want clear explanations
            rather than abstract theory. Topics include building accessible
            interfaces, connecting applications to data services, improving
            website discoverability, integrating payment workflows and maintaining
            reliable production applications. New articles will be published here
            as project notes and tutorials are completed.
          </p>
        </div>
        {loading ? <p className="mt-10 text-sm text-ink/60">Loading articles…</p> : posts.length === 0 ? <p className="mt-10 rounded-xl border border-ink/10 bg-surface p-6 text-sm text-ink/65">No published articles yet.</p> : (
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {posts.map((post) => (
              <article key={post.id} className="rounded-xl border border-ink/10 bg-surface p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-copper">{(post.tags || []).join(" · ")}</p>
                <h2 className="mt-3 text-2xl font-black">{post.title}</h2>
                <p className="mt-3 leading-7 text-ink/65">{post.excerpt}</p>
                <Link href={`/blog/${post.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-copper">Read article <ArrowUpRight size={16}/></Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
