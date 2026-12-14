"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPublishedPostBySlug } from "@/lib/firestore-service";

export default function BlogArticlePage() {
  const params = useParams();
  const slug = Array.isArray(params?.slug) ? params.slug[0] : params?.slug;
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    getPublishedPostBySlug(slug)
      .then(setPost)
      .catch((error) => console.error("Could not load article", error))
      .finally(() => setLoading(false));
  }, [slug]);

  return (
    <main className="min-h-screen bg-paper py-16 text-ink">
      <article className="section-shell max-w-3xl">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-bold text-copper"><ArrowLeft size={16}/>All articles</Link>
        {loading ? <p className="mt-12 text-sm text-ink/60">Loading article…</p> : !post ? (
          <div className="mt-12 rounded-xl border border-ink/10 bg-surface p-8"><h1 className="text-2xl font-black">Article not found</h1><p className="mt-2 text-ink/65">This article may have been unpublished or removed.</p></div>
        ) : (
          <>
            <p className="mt-12 text-xs font-black uppercase tracking-[0.18em] text-copper">{(post.tags || []).join(" · ")}</p>
            <h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">{post.title}</h1>
            {post.excerpt ? <p className="mt-5 text-lg leading-8 text-ink/65">{post.excerpt}</p> : null}
            <div className="mt-10 whitespace-pre-wrap break-words text-base leading-8 text-ink/85">{post.content}</div>
          </>
        )}
      </article>
    </main>
  );
}
