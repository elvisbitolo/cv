import { Award, BriefcaseBusiness, GraduationCap, Target } from "lucide-react";
import dynamic from "next/dynamic";
import Reveal from "./reveal";

const ResumeDownloadButton = dynamic(() => import("./resume-pdf").then((mod) => mod.ResumeDownloadButton), { ssr: false });

export function ResumeSection({ profile }) {
  return (
    <section id="resume" className="border-b border-ink/10 bg-paper py-20">
      <div className="section-shell">
        <Reveal>
          <div className="mb-10 flex flex-col gap-6 border-b border-ink/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-black uppercase tracking-wide text-copper">Resume</p>
              <h2 className="mt-3 text-balance text-3xl font-black text-ink sm:text-4xl">
                A CV built for software and full-stack roles
              </h2>
              <p className="mt-4 max-w-2xl leading-7 text-ink/68">
                The downloadable PDF is generated from the same structured profile data that powers this page.
              </p>
            </div>
            <div className="shrink-0">
              <ResumeDownloadButton profile={profile} />
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2">
          <div className="md:col-span-2 min-w-0">
            <ResumeBlock icon={BriefcaseBusiness} title="Experience" delay={60}>
              <div className="grid gap-6 md:grid-cols-2">
                {profile.experience.map((item) => (
                  <article key={item.role} className="min-w-0 border-b border-ink/10 pb-5 last:border-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-lg font-black">{item.role}</h3>
                      <p className="text-sm font-semibold text-copper">{item.period}</p>
                    </div>
                    <p className="mt-1 text-sm font-bold text-ink/62">{item.company}</p>
                    <ul className="mt-3 grid gap-2">
                      {item.details.map((detail) => (
                        <li key={detail} className="break-words text-sm leading-6 text-ink/68">
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </ResumeBlock>
          </div>

          <div className="min-w-0">
            <ResumeBlock icon={Award} title="Certifications" delay={120}>
              <div className="grid gap-6">
                {profile.certifications.map((cert) => (
                  <article key={cert.title} className="min-w-0">
                    <h3 className="break-words text-lg font-black">{cert.title}</h3>
                    <p className="mt-1 text-sm font-semibold text-copper">
                      {cert.issuer} | {cert.year}
                      {cert.period ? ` | ${cert.period}` : ""}
                    </p>
                    <p className="mt-3 break-words text-sm leading-6 text-ink/68">{cert.summary}</p>
                    {cert.verificationUrl ? (
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-2 inline-flex flex-wrap items-center gap-1 text-sm font-bold text-copper hover:underline"
                      >
                        Verify credential
                        {cert.verificationId ? <span className="font-semibold text-ink/52">({cert.verificationId})</span> : null}
                      </a>
                    ) : null}
                  </article>
                ))}
              </div>
            </ResumeBlock>
          </div>

          <div className="min-w-0">
            <ResumeBlock icon={GraduationCap} title="Education" delay={180}>
              <div className="grid gap-6">
                {profile.education.map((item) => (
                  <article key={item.title} className="min-w-0">
                    <h3 className="break-words text-lg font-black">{item.title}</h3>
                    <p className="mt-1 text-sm font-semibold text-copper">
                      {item.institution} | {item.period}
                    </p>
                    <p className="mt-3 break-words text-sm leading-6 text-ink/68">{item.summary}</p>
                    {item.hostedBy ? <p className="mt-2 text-xs font-semibold text-ink/52">Hosted by: {item.hostedBy}</p> : null}
                    {item.organizations?.length ? (
                      <p className="mt-1 text-xs font-semibold text-ink/52">
                        Supported by: {item.organizations.filter((org) => org !== item.hostedBy).join(", ")}
                      </p>
                    ) : null}
                    {item.signatories?.length ? (
                      <div className="mt-3 grid gap-1.5 rounded-md border border-ink/10 bg-paper p-4">
                        <p className="text-xs font-black uppercase tracking-wide text-ink/52">Signed by</p>
                        {item.signatories.map((signatory) => (
                          <p key={signatory.name} className="break-words text-xs leading-5 text-ink/68">
                            <span className="font-bold">{signatory.name}</span> - {signatory.role}, {signatory.organization}
                          </p>
                        ))}
                      </div>
                    ) : null}
                  </article>
                ))}
              </div>
            </ResumeBlock>
          </div>

          <div className="min-w-0 md:col-span-2">
            <ResumeBlock icon={Target} title="Core Competencies" delay={240}>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {profile.competencies.map((group) => (
                  <div key={group.title} className="min-w-0">
                    <h3 className="text-sm font-black uppercase tracking-wide text-copper">{group.title}</h3>
                    <ul className="mt-2 grid gap-1.5">
                      {group.items.map((item) => (
                        <li key={item} className="break-words text-sm leading-6 text-ink/68">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </ResumeBlock>
          </div>
        </div>
      </div>
    </section>
  );
}

function ResumeBlock({ icon: Icon, title, children, delay = 0 }) {
  return (
    <Reveal delay={delay}>
      <section className="h-full min-w-0 rounded-md border border-ink/10 bg-surface p-5 sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-md bg-moss/10 p-2 text-moss">
            <Icon size={21} />
          </div>
          <h2 className="text-xl font-black">{title}</h2>
        </div>
        {children}
      </section>
    </Reveal>
  );
}
