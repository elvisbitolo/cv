import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { projectCaseStudies } from "@/lib/project-case-studies";
import { SITE_URL } from "@/lib/site-url";

export const metadata = {
  title: "Selected Projects & Case Studies",
  description: "Explore selected websites and web applications built by Elvis Bitolo Khanyanga, including community platforms, school websites and full-stack products.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Selected Projects & Case Studies | Elvis Bitolo",
    description: "A closer look at websites and web applications built by Elvis Bitolo.",
    url: `${SITE_URL}/projects`,
    images: ["/images/og-image.jpg"]
  }
};

export default function ProjectsPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-paper text-ink">
        <section className="noise border-b border-ink/10">
          <div className="section-shell py-16 sm:py-24">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-copper">Selected work</p>
            <h1 className="mt-4 max-w-4xl text-balance text-4xl font-black leading-tight sm:text-6xl">Work built around real people and practical problems.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/70">Explore client websites and full-stack products. Each case study explains the need behind the work, the approach I took and what the finished experience includes.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/#contact" className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-md bg-ink px-5 py-3 text-sm font-bold text-white transition hover:bg-moss dark:bg-[#8B3F26] dark:text-white dark:hover:bg-[#71321F]">Discuss a project <ArrowUpRight size={16} /></Link>
              <Link href="/hire-me" className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-md border border-ink/20 px-5 py-3 text-sm font-bold hover:border-copper hover:text-copper">Hiring? View my profile</Link>
            </div>
          </div>
        </section>

        <section className="section-shell grid gap-6 py-14 sm:py-20 md:grid-cols-2">
          <article className="overflow-hidden rounded-xl border border-copper/30 bg-surface md:col-span-2">
            <div className="grid lg:grid-cols-[1fr_1fr]">
              <div className="relative min-h-64 bg-[#211923]">
                <Image src="/images/projects/christas-speakeasy.webp" alt="Christa's Speakeasy member dashboard" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover object-top" />
              </div>
              <div className="p-7 sm:p-9">
                <p className="text-xs font-black uppercase tracking-[0.15em] text-copper">Featured · Full-stack product</p>
                <h2 className="mt-3 text-2xl font-black sm:text-3xl">Christa's Speakeasy</h2>
                <p className="mt-4 leading-7 text-ink/70">A members-only community platform connecting subscription access, member experiences, community spaces and live video lounges for Secret Yarnery.</p>
                <p className="mt-4 text-xs font-bold leading-6 text-ink/55">Next.js · JavaScript · Supabase · PostgreSQL · Shopify · Jitsi · Vercel</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href="/projects/christas-speakeasy" className="focus-ring inline-flex min-h-10 items-center gap-2 rounded-md bg-ink px-4 py-2 text-xs font-bold text-white dark:bg-[#8B3F26] dark:text-white dark:hover:bg-[#71321F]">Read case study <ArrowUpRight size={15} /></Link>
                  <a href="https://christasspeakeasy.com" target="_blank" rel="noreferrer" className="focus-ring inline-flex min-h-10 items-center gap-2 rounded-md border border-ink/15 px-4 py-2 text-xs font-bold">Visit live site <ExternalLink size={14} /></a>
                </div>
              </div>
            </div>
          </article>

          {projectCaseStudies.map((project) => (
            <article key={project.slug} className="flex h-full flex-col overflow-hidden rounded-xl border border-ink/10 bg-surface transition duration-300 hover:-translate-y-1 hover:shadow-soft">
              {project.image ? (
                <div className="relative aspect-[16/9] overflow-hidden bg-cloud">
                  <Image src={project.image} alt={project.imageAlt || project.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover object-top" />
                </div>
              ) : null}
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="text-[10px] font-black uppercase tracking-[0.15em] text-copper">{project.category}</p>
                <h2 className="mt-2 text-xl font-black">{project.title}</h2>
                <p className="mt-3 text-sm leading-7 text-ink/68">{project.summary}</p>
                <p className="mt-4 text-xs font-semibold leading-6 text-ink/50">{project.stack.join(" · ")}</p>
                <div className="mt-auto flex flex-wrap gap-3 pt-6">
                  <Link href={`/projects/${project.slug}`} className="focus-ring inline-flex min-h-10 items-center gap-2 rounded-md bg-ink px-4 py-2 text-xs font-bold text-white dark:bg-[#8B3F26] dark:text-white dark:hover:bg-[#71321F]">Read case study <ArrowUpRight size={15} /></Link>
                  {project.live ? <a href={project.live} target="_blank" rel="noreferrer" className="focus-ring inline-flex min-h-10 items-center gap-2 rounded-md border border-ink/15 px-4 py-2 text-xs font-bold">Live site <ExternalLink size={14} /></a> : null}
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
