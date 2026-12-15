import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, Code2, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { profile } from "@/lib/profile-data";
import { SITE_URL } from "@/lib/site-url";

export const metadata = {
  title: "Hire Elvis Bitolo | Software Developer in Nairobi, Kenya",
  description: "Meet Elvis Bitolo Khanyanga, a Nairobi-based software developer building websites and full-stack web applications with JavaScript, React, Next.js, Firebase and PostgreSQL.",
  alternates: { canonical: "/hire-me" },
  openGraph: {
    title: "Hire Elvis Bitolo | Software Developer",
    description: "Professional profile, selected experience, technical skills and contact details for Elvis Bitolo Khanyanga.",
    url: `${SITE_URL}/hire-me`,
    images: ["/images/og-image.jpg"]
  }
};

export default function HireMePage() {
  const skills = [
    { title: "Frontend", items: ["JavaScript", "React", "Next.js", "HTML", "CSS", "Responsive UI"] },
    { title: "Backend & data", items: ["Node.js", "API development", "PostgreSQL", "Firebase", "Prisma ORM"] },
    { title: "Delivery & tooling", items: ["Git", "GitHub", "Linux", "Vercel", "AWS fundamentals", "Postman"] },
    { title: "Product & experience", items: ["UI/UX", "Accessibility", "SEO fundamentals", "Third-party integrations", "AI-assisted workflows"] }
  ];

  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-paper text-ink">
        <section className="noise border-b border-ink/10">
          <div className="section-shell grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.25fr_0.75fr]">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-copper">Professional profile</p>
              <h1 className="mt-4 max-w-3xl text-balance text-4xl font-black leading-tight sm:text-6xl">Software developer who takes ideas from interface to working product.</h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/70">I'm Elvis Bitolo Khanyanga, a Nairobi-based developer working across frontend interfaces, backend workflows and full-stack web applications. I enjoy solving practical problems and building software people can actually use.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={`mailto:${profile.email}?subject=${encodeURIComponent("Software development opportunity")}`} className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-md bg-ink px-5 py-3 text-sm font-bold text-white transition hover:bg-moss dark:bg-white dark:text-ink"><Mail size={16} /> Contact me</a>
                <Link href="/#resume" className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-md border border-ink/20 px-5 py-3 text-sm font-bold hover:border-copper hover:text-copper"><Download size={16} /> View CV & credentials</Link>
                <Link href="/projects" className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-md border border-ink/20 px-5 py-3 text-sm font-bold hover:border-copper hover:text-copper">See projects <ArrowUpRight size={16} /></Link>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-ink/60">
                <span className="inline-flex items-center gap-2"><MapPin size={16} /> Nairobi, Kenya</span>
                <span className="inline-flex items-center gap-2"><BriefcaseBusiness size={16} /> Open to software opportunities</span>
              </div>
            </div>
            <aside className="rounded-xl border border-ink/10 bg-surface p-6 sm:p-8">
              <p className="text-xs font-black uppercase tracking-[0.15em] text-copper">At a glance</p>
              <p className="mt-3 text-2xl font-black">Elvis Bitolo Khanyanga</p>
              <p className="mt-2 text-sm leading-6 text-ink/65">Software Developer · Full-Stack Web Development</p>
              <div className="mt-6 grid gap-3 border-t border-ink/10 pt-5 text-sm">
                <p><span className="font-bold">Primary language:</span> JavaScript</p>
                <p><span className="font-bold">Frontend:</span> React and Next.js</p>
                <p><span className="font-bold">Data:</span> PostgreSQL and Firebase</p>
                <p><span className="font-bold">Cloud:</span> AWS fundamentals and Vercel</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-4 border-t border-ink/10 pt-5">
                <a href="https://github.com/elvisbitolo" target="_blank" rel="noreferrer" aria-label="GitHub profile" className="text-ink/65 hover:text-copper"><Github size={20} /></a>
                <a href="https://www.linkedin.com/in/elvis-bitolo/" target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="text-ink/65 hover:text-copper"><Linkedin size={20} /></a>
                <a href={`mailto:${profile.email}`} aria-label="Email Elvis" className="text-ink/65 hover:text-copper"><Mail size={20} /></a>
              </div>
            </aside>
          </div>
        </section>

        <section className="section-shell grid gap-10 py-16 sm:py-20 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-copper">How I contribute</p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">Practical engineering, end to end.</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Build user-facing experiences", "Responsive interfaces that make information and actions clear."],
              ["Connect the application layers", "Frontend features connected to APIs, authentication and persistent data."],
              ["Integrate services", "Payment, commerce, communication and other third-party workflows."],
              ["Ship and improve", "Version control, deployment, debugging and iterative product improvements."]
            ].map(([title, body]) => <article key={title} className="rounded-lg border border-ink/10 bg-surface p-5"><Code2 size={21} className="text-copper" /><h3 className="mt-3 font-black">{title}</h3><p className="mt-2 text-sm leading-6 text-ink/65">{body}</p></article>)}
          </div>
        </section>

        <section className="border-y border-ink/10 bg-surface py-16 sm:py-20">
          <div className="section-shell">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-copper">Technical toolkit</p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">Tools I work with</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {skills.map((group) => <article key={group.title} className="rounded-lg border border-ink/10 bg-paper p-5"><h3 className="font-black">{group.title}</h3><ul className="mt-4 grid gap-2">{group.items.map((item) => <li key={item} className="text-sm text-ink/68">{item}</li>)}</ul></article>)}
            </div>
          </div>
        </section>

        <section id="experience" className="section-shell py-16 sm:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-copper">Experience & learning</p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">What I've worked on</h2>
            <div className="mt-8 grid gap-6">
              {profile.experience.map((item) => <article key={item.role} className="border-l-2 border-copper pl-5"><p className="text-xs font-bold uppercase tracking-wide text-copper">{item.period}</p><h3 className="mt-2 text-xl font-black">{item.role}</h3><p className="mt-1 text-sm font-semibold text-ink/55">{item.company}</p><ul className="mt-4 grid gap-2">{item.details.map((detail) => <li key={detail} className="text-sm leading-7 text-ink/68">{detail}</li>)}</ul></article>)}
            </div>
          </div>
        </section>

        <section className="border-y border-ink/10 bg-surface py-16 sm:py-20">
          <div className="section-shell grid gap-8 md:grid-cols-2">
            <div><p className="text-xs font-black uppercase tracking-[0.2em] text-copper">Credentials</p><h2 className="mt-3 text-3xl font-black">Training & certification</h2></div>
            <div className="grid gap-5">{profile.certifications.map((cert) => <article key={cert.title}><h3 className="font-black">{cert.title}</h3><p className="mt-1 text-sm font-semibold text-copper">{cert.issuer} · {cert.year}</p>{cert.verificationUrl ? <a href={cert.verificationUrl} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-copper hover:underline">Verify AWS certification <ArrowUpRight size={14} /></a> : null}</article>)}</div>
          </div>
        </section>

        <section className="section-shell py-16 text-center sm:py-20">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-copper">Let's talk</p>
          <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-black sm:text-4xl">Looking for a developer who can contribute and keep learning?</h2>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-ink/68">If you're hiring for a software development role or need help delivering a web project, I'd be glad to discuss the requirements.</p>
          <a href={`mailto:${profile.email}?subject=${encodeURIComponent("Let's discuss an opportunity")}`} className="focus-ring mt-7 inline-flex min-h-11 items-center gap-2 rounded-md bg-ink px-5 py-3 text-sm font-bold text-white dark:bg-white dark:text-ink">Email Elvis <ArrowUpRight size={17} /></a>
        </section>

        <section className="border-t border-ink/10 bg-surface py-16 sm:py-20">
          <div className="section-shell max-w-3xl">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-copper">Common questions</p>
            <h2 className="mt-3 text-3xl font-black">Hiring Elvis Bitolo</h2>
            <div className="mt-8 grid gap-4">
              {[
                { q: "Who is Elvis Bitolo?", a: "Elvis Bitolo Khanyanga is a software and web developer based in Nairobi, Kenya, building business websites and full-stack web applications with JavaScript, React, Next.js, Firebase, and PostgreSQL." },
                { q: "What kind of work does Elvis do?", a: "He builds client websites, full-stack web apps, M-Pesa payment integrations, and SEO-ready digital products for businesses, schools, NGOs, and campaigns." },
                { q: "Is Elvis available for freelance or remote work?", a: "Yes. He works with clients in Nairobi, across Kenya, and remotely worldwide. Contact: elvisbitolo11@gmail.com or +254717162026." }
              ].map((item) => (
                <article key={item.q} className="rounded-lg border border-ink/10 bg-paper p-5">
                  <h3 className="font-black">{item.q}</h3>
                  <p className="mt-2 text-sm leading-7 text-ink/68">{item.a}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: [
                { "@type": "Question", name: "Who is Elvis Bitolo?", acceptedAnswer: { "@type": "Answer", text: "Elvis Bitolo Khanyanga is a software and web developer based in Nairobi, Kenya, building business websites and full-stack web applications with JavaScript, React, Next.js, Firebase, and PostgreSQL." } },
                { "@type": "Question", name: "What kind of work does Elvis do?", acceptedAnswer: { "@type": "Answer", text: "He builds client websites, full-stack web apps, M-Pesa payment integrations, and SEO-ready digital products for businesses, schools, NGOs, and campaigns." } },
                { "@type": "Question", name: "Is Elvis available for freelance or remote work?", acceptedAnswer: { "@type": "Answer", text: "Yes. He works with clients in Nairobi, across Kenya, and remotely worldwide. Contact: elvisbitolo11@gmail.com or +254717162026." } }
              ]
            })
          }}
        />
      </main>
      <SiteFooter />
    </>
  );
}
