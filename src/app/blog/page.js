import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import BlogList from "@/components/blog-list";
import { getServerPublishedPosts } from "@/lib/blog-data";
import { SITE_URL } from "@/lib/site-url";

export const revalidate = 60;

export const metadata = {
  title: "Engineering Journal | Elvis Bitolo",
  description: "Practical engineering notes on JavaScript, full-stack development, cloud infrastructure, databases and building production-ready software.",
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    title: "Engineering Journal | Elvis Bitolo",
    description: "Development lessons, engineering notes and practical insights from building software.",
    url: `${SITE_URL}/blog`,
    type: "website"
  }
};

export default async function BlogPage() {
  const posts = await getServerPublishedPosts();
  return (
    <main className="min-h-screen bg-paper py-16 text-ink">
      <div className="section-shell">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-copper"><ArrowLeft size={16}/>Back to portfolio</Link>
        <header className="mt-12 max-w-3xl">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-copper">Elvis Bitolo · Engineering Journal</p>
          <h1 className="mt-3 text-4xl font-black sm:text-6xl">Ideas, experiments &amp; engineering lessons.</h1>
          <p className="mt-5 max-w-2xl leading-7 text-ink/65">Practical notes from designing, building and shipping software — including the decisions, trade-offs and lessons behind real projects.</p>
        </header>
        <BlogList posts={posts} />
      </div>
    </main>
  );
}
