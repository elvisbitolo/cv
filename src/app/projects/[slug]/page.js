import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, ExternalLink } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SITE_URL } from "@/lib/site-url";
import { getProjectCaseStudy, projectCaseStudies } from "@/lib/project-case-studies";

export function generateStaticParams() {
  return projectCaseStudies.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectCaseStudy(slug);
  if (!project) return {};

  const url = `${SITE_URL}/projects/${project.slug}`;
  return {
    title: project.metaTitle,
    description: project.metaDescription,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      url,
      siteName: "Elvis Bitolo Khanyanga",
      title: project.metaTitle,
      description: project.metaDescription,
      images: project.image ? [{ url: project.image, alt: project.imageAlt || project.title }] : ["/images/og-image.jpg"]
    },
    twitter: {
      card: "summary_large_image",
      title: project.metaTitle,
      description: project.metaDescription,
      images: project.image ? [project.image] : ["/images/og-image.jpg"]
    }
  };
}

export default async function ProjectCaseStudyPage({ params }) {
  const { slug } = await params;
  const project = getProjectCaseStudy(slug);
  if (!project) notFound();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${SITE_URL}/projects/${project.slug}#project`,
    name: project.title,
    description: project.metaDescription,
    creator: { "@id": `${SITE_URL}/#person` },
    url: `${SITE_URL}/projects/${project.slug}`,
    image: project.image ? `${SITE_URL}${project.image}` : undefined,
    keywords: project.stack.join(", ")
  };

  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-paper text-ink">
        <section className="noise border-b border-ink/10">
          <div className="section-shell py-12 sm:py-20">
            <Link href="/projects" className="focus-ring inline-flex items-center gap-2 rounded-md text-sm font-bold text-ink/65 transition hover:text-copper">
              <ArrowLeft size={17} /> All projects
            </Link>
            <div className="mt-10 max-w-4xl">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-copper">{project.category}</p>
              <h1 className="mt-4 text-balance text-4xl font-black leading-tight sm:text-6xl">{project.title}</h1>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-ink/70 sm:text-xl">{project.summary}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                {project.live ? (
                  <a href={project.live} target="_blank" rel="noreferrer" className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-md bg-ink px-5 py-3 text-sm font-bold text-white transition hover:bg-moss dark:bg-white dark:text-ink">
                    Visit live project <ExternalLink size={16} />
                  </a>
                ) : null}
                <Link href="/#contact" className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-md border border-ink/20 px-5 py-3 text-sm font-bold transition hover:border-copper hover:text-copper">
                  Discuss a similar project <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
            {project.image ? (
              <div className="relative mt-12 aspect-[16/9] overflow-hidden rounded-xl border border-ink/10 bg-cloud shadow-soft">
                <Image src={project.image} alt={project.imageAlt || project.title} fill priority sizes="(max-width: 768px) 100vw, 1160px" className="object-cover object-top" />
              </div>
            ) : null}
            <div className="mt-8 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span key={item} className="rounded-full border border-ink/10 bg-surface/80 px-3 py-1.5 text-xs font-bold text-ink/70">{item}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell grid gap-10 py-16 sm:py-20 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-copper">The project</p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">The problem to solve</h2>
          </div>
          <p className="max-w-3xl text-base leading-8 text-ink/70">{project.challenge}</p>
        </section>

        <section className="border-y border-ink/10 bg-surface py-16 sm:py-20">
          <div className="section-shell grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-copper">My approach</p>
              <h2 className="mt-3 text-3xl font-black sm:text-4xl">Designed around real user needs</h2>
            </div>
            <div className="max-w-3xl">
              <p className="text-base leading-8 text-ink/70">{project.approach}</p>
              <h3 className="mt-8 text-lg font-black">What the project includes</h3>
              <ul className="mt-4 grid gap-3">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-6 text-ink/75">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-moss" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section-shell py-16 sm:py-20">
          <div className="mx-auto max-w-3xl rounded-xl border border-ink/10 bg-surface p-7 text-center sm:p-10">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-copper">Have a similar challenge?</p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">Let's turn your idea into a useful product.</h2>
            <p className="mt-4 leading-7 text-ink/68">Tell me what you are trying to achieve. I'll help clarify the scope, recommend a practical approach and outline the next steps.</p>
            <Link href="/#contact" className="focus-ring mt-7 inline-flex min-h-11 items-center gap-2 rounded-md bg-ink px-5 py-3 text-sm font-bold text-white transition hover:bg-moss dark:bg-white dark:text-ink">
              Start a conversation <ArrowUpRight size={17} />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    </>
  );
}
