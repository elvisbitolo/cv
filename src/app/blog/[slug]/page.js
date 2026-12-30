import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock3 } from "lucide-react";
import { absoluteBlogUrl, estimateReadingTime, getPostDate, getServerPublishedPostBySlug } from "@/lib/blog-data";
import { SITE_URL } from "@/lib/site-url";

export const revalidate = 60;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getServerPublishedPostBySlug(slug);
  if (!post) return { title: "Article not found | Elvis Bitolo" };
  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.excerpt || `Read ${post.title} by Elvis Bitolo.`;
  const canonical = absoluteBlogUrl(post.slug);
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "article",
      publishedTime: getPostDate(post)?.toISOString(),
      authors: [post.author || "Elvis Bitolo"],
      images: post.coverImage ? [{ url: post.coverImage, alt: post.coverImageAlt || post.title }] : []
    },
    twitter: { card: post.coverImage ? "summary_large_image" : "summary", title, description, images: post.coverImage ? [post.coverImage] : [] }
  };
}

function formatDate(post) {
  const date = getPostDate(post);
  return date ? new Intl.DateTimeFormat("en", { day: "numeric", month: "long", year: "numeric" }).format(date) : null;
}

function renderPlainText(content = "") {
  return String(content).split(/\\n\\s*\\n/).map((paragraph, index) => (
    <p key={index} className="mb-6 whitespace-pre-wrap break-words">{paragraph}</p>
  ));
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  const post = await getServerPublishedPostBySlug(slug);
  if (!post) notFound();
  const date = formatDate(post);
  const canonical = absoluteBlogUrl(post.slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seoDescription || post.excerpt || "",
    datePublished: getPostDate(post)?.toISOString(),
    dateModified: post.updatedAt || getPostDate(post)?.toISOString(),
    author: { "@type": "Person", name: post.author || "Elvis Bitolo", url: SITE_URL },
    mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
    image: post.coverImage ? [post.coverImage] : undefined,
    keywords: (post.tags || []).join(", ")
  };

  return (
    <main className="min-h-screen bg-paper py-12 text-ink sm:py-16">
      <article className="section-shell max-w-3xl">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-bold text-copper"><ArrowLeft size={16}/>All articles</Link>
        <header className="mt-12">
          <div className="flex flex-wrap items-center gap-3 text-xs font-black uppercase tracking-[0.15em] text-copper"><span>{post.category || "Engineering"}</span>{(post.tags || []).slice(0, 3).map((tag) => <span key={tag} className="rounded-full border border-ink/10 px-2.5 py-1 text-ink/60">{tag}</span>)}</div>
          <h1 className="mt-5 text-4xl font-black leading-tight sm:text-5xl">{post.title}</h1>
          {post.excerpt ? <p className="mt-5 text-lg leading-8 text-ink/65">{post.excerpt}</p> : null}
          <div className="mt-7 flex flex-wrap items-center gap-4 border-y border-ink/10 py-4 text-xs font-semibold text-ink/55"><span>By {post.author || "Elvis Bitolo"}</span>{date ? <span>{date}</span> : null}<span className="inline-flex items-center gap-1"><Clock3 size={14}/>{estimateReadingTime(post.content)} min read</span></div>
        </header>
        {post.coverImage ? <img src={post.coverImage} alt={post.coverImageAlt || post.title} className="mt-8 max-h-[480px] w-full rounded-xl object-cover" /> : null}
        <div className="blog-prose mt-10 text-base leading-8 text-ink/85">{renderPlainText(post.content)}</div>
        <footer className="mt-12 border-t border-ink/10 pt-7"><p className="text-sm font-semibold text-ink/65">Enjoyed this article? Explore more engineering notes.</p><Link href="/blog" className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-copper">Back to the engineering journal <ArrowLeft size={15}/></Link></footer>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </article>
    </main>
  );
}
