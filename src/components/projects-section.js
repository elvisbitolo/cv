import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";
import Reveal from "./reveal";

export function ProjectsSection({ projects = [] }) {
  const visibleProjects = Array.isArray(projects) ? projects.filter((project) => project && project.title) : [];
  return (
    <section id="projects" className="border-b border-ink/10 bg-surface py-20 sm:py-24">
      <div className="section-shell">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-copper">02 / Selected work</p>
          <h2 className="mt-3 text-balance text-3xl font-black leading-tight text-ink sm:text-4xl">Products built to solve real problems.</h2>
          <p className="mt-4 leading-7 text-ink/65">
            A selection of client work, full-stack applications, and infrastructure projects. Each one is an opportunity to turn a practical need into a working product.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {visibleProjects.map((project, index) => (
            <Reveal
              key={project.id || project.title}
              className={project.featured ? "md:col-span-2" : ""}
              delay={index * 100}
            >
              <article
                className={`group h-full overflow-hidden rounded-2xl border bg-paper transition duration-300 hover:-translate-y-1 hover:shadow-soft ${project.featured ? "border-copper/40" : "border-ink/10"}`}
              >
                {project.featured ? (
                  <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
                    <ProjectPreview project={project} featured />

                    <ProjectDetails project={project} featured />
                  </div>
                ) : (
                  <div className="flex h-full flex-col">
                    <ProjectPreview project={project} />
                    <ProjectDetails project={project} />
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <Link href="/projects" className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-md border border-ink/20 px-5 py-3 text-sm font-bold transition hover:border-copper hover:text-copper">
            Explore all projects <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function ProjectPreview({ project, featured = false }) {
  const frameClass = featured
    ? "relative min-h-[19rem] overflow-hidden bg-gradient-to-br from-[#211923] via-[#302b2b] to-[#80513b] sm:min-h-[22rem] md:min-h-[26rem] lg:min-h-full"
    : "relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-[#211923] via-[#302b2b] to-[#80513b]";

  return (
    <div className={frameClass}>
      {project.image ? (
        <Image
          src={project.image}
          alt={project.imageAlt || `${project.title} screenshot`}
          fill
          sizes={featured ? "(max-width: 1024px) 100vw, 45vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 640px"}
          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.05]"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
          <span className="text-[10px] font-black uppercase tracking-[0.22em] text-white/60">Project preview</span>
          <span className="mt-2 max-w-lg text-2xl font-black tracking-tight text-white/90 sm:text-3xl">{project.title}</span>
          <span className="mt-2 text-xs font-semibold text-white/60">{(Array.isArray(project.stack) ? project.stack : []).slice(0, 4).join(" · ")}</span>
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent opacity-70" aria-hidden="true" />
    </div>
  );
}

function ProjectDetails({ project, featured = false }) {
  return (
    <div className={featured ? "p-7 sm:p-9" : "flex flex-1 flex-col p-6 sm:p-7"}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.17em] text-moss">{project.category}</p>
          <h3 className={`mt-2 font-black tracking-tight text-ink ${featured ? "text-2xl sm:text-3xl" : "text-xl"}`}>{project.title}</h3>
        </div>
        <span className="rounded-xl border border-ink/10 bg-surface p-2 text-copper transition group-hover:border-copper/40">
          <ArrowUpRight size={19} />
        </span>
      </div>
      <p className={`mt-4 leading-7 text-ink/68 ${featured ? "max-w-2xl text-sm sm:text-base" : "text-sm"}`}>{project.description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {(Array.isArray(project.stack) ? project.stack : []).map((skill) => (
          <span key={skill} className="rounded-full border border-ink/10 bg-surface px-3 py-1 text-[11px] font-bold text-ink/70">{skill}</span>
        ))}
      </div>
      <div className={`flex flex-wrap gap-2 ${featured ? "mt-7" : "mt-auto pt-7"}`}>
        {project.caseStudy ? (
          <Link href={project.caseStudy} className="focus-ring inline-flex min-h-10 items-center gap-2 rounded-lg bg-ink px-4 py-2 text-xs font-bold text-white transition hover:bg-moss dark:bg-[#8B3F26] dark:text-white dark:hover:bg-[#71321F]">
            Case study <ArrowUpRight size={15} />
          </Link>
        ) : null}
        {project.live ? (
          <a href={project.live} target="_blank" rel="noreferrer" className="focus-ring inline-flex min-h-10 items-center gap-2 rounded-lg border border-ink/15 bg-surface px-4 py-2 text-xs font-bold text-ink transition hover:border-copper hover:text-copper">
            <ExternalLink size={14} /> Live site
          </a>
        ) : null}
        {project.github ? (
          <a href={project.github} target="_blank" rel="noreferrer" className="focus-ring inline-flex min-h-10 items-center gap-2 rounded-lg border border-ink/15 bg-surface px-4 py-2 text-xs font-bold text-ink transition hover:border-copper hover:text-copper">
            <Github size={14} /> Source
          </a>
        ) : null}
      </div>
    </div>
  );
}
