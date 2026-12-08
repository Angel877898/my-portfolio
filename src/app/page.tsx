import Image from "next/image";
import { FaLock } from "react-icons/fa6";
import { ContactLinks } from "@/components/contact-links";
import { Navbar } from "@/components/navbar";
import { SkillIcon } from "@/components/skill-icon";
import { Spawn } from "@/components/spawn";
import { Terminal } from "@/components/terminal";
import { education, experience, principles, profile, projects, skills, story } from "@/data/profile";

function Section({ id, comment, title, children }: { id: string; comment: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-32 lg:scroll-mt-20">
      <p className="font-mono text-sm text-keyword">{`// ${comment}`}</p>
      <h2 id={`${id}-title`} className="mb-6 mt-1 font-heading text-3xl font-bold">{title}</h2>
      {children}
    </section>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2 font-mono">
      {items.map((t, i) => (
        <li key={`${t}-${i}`} className="chip">{t}</li>
      ))}
    </ul>
  );
}


export default function Home() {
  const current = experience[0];

  return (
    <>
      <a href="#content" className="sr-only z-20 bg-surface p-3 focus:not-sr-only focus:fixed">Skip to content</a>
      <Navbar />
      <Spawn />

      <main id="content" className="mx-auto max-w-6xl space-y-24 px-4 pb-24 pt-32 lg:pt-20">
        <div id="top" className="grid gap-4 lg:grid-cols-12">
          <div className="card hero flex flex-col justify-center p-8 lg:col-span-7">
            <p className="font-mono text-sm text-keyword">const engineer = new Developer();</p>
            <h1 className="mt-4 font-heading text-5xl font-bold tracking-tight sm:text-6xl">
              {profile.name}
              <span className="cursor text-accent" aria-hidden="true">_</span>
            </h1>
            <p className="gradient-text mt-2 font-heading text-3xl font-bold">{profile.title}</p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{profile.summary.join(" ")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="btn btn-primary">
                View projects <span aria-hidden="true">→</span>
              </a>
              <a href="#contact" className="btn">Contact me</a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Terminal />
          </div>

          {[
            ["5+", "years building software"],
            ["2+", "years in fintech"],
            ["C1", "English, IELTS certified"],
          ].map(([value, label]) => (
            <div key={label} className="card p-6 lg:col-span-2">
              <p className="gradient-text font-mono text-4xl font-bold">{value}</p>
              <p className="mt-1 text-sm text-muted">{label}</p>
            </div>
          ))}
          <div className="card p-6 lg:col-span-4">
            <p className="live font-mono text-xs text-string">● currently</p>
            <p className="mt-2 font-heading text-xl font-semibold">{current.company}</p>
            <p className="text-sm text-muted">{current.role} · fintech mobile app</p>
          </div>
          <div className="card p-6 lg:col-span-2">
            <p className="font-mono text-xs text-muted">location</p>
            <p className="mt-2 font-heading font-semibold">{profile.location}</p>
          </div>
        </div>

        <Section id="about" comment="about.md" title="About me">
          <div className="grid gap-4 lg:grid-cols-3">
            <div className="card space-y-4 p-8 text-lg leading-relaxed lg:row-span-2">
              {story.map((p) => <p key={p}>{p}</p>)}
            </div>
            {principles.map((p) => (
              <div key={p.name} className="card p-6">
                <h3 className="font-mono font-bold text-accent">{p.name}</h3>
                <p className="mt-2 leading-relaxed text-muted">{p.text}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" comment="ls ./projects" title="Projects">
          <ul className="grid gap-4 md:grid-cols-2">
            {projects.map((p) => (
              <li key={p.title} className="card flex flex-col">
                <div className="hero relative flex aspect-video items-center justify-center border-b border-border font-mono text-sm text-muted">
                  {p.image ? (
                    <Image src={p.image} alt={`${p.title} app screens`} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-contain" />
                  ) : (
                    p.title
                  )}
                </div>
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <h3 className="font-heading text-xl font-semibold">{p.title}</h3>
                  <p className="font-mono text-xs text-accent">@ {p.company}</p>
                  <p className="flex-1 text-muted">{p.description}</p>
                  <Tags items={p.tech} />
                  {p.privateCode && (
                  <p className="flex items-start gap-2 text-xs text-muted">
                    <FaLock aria-hidden="true" className="mt-0.5 shrink-0" />
                    Source code lives in private company repositories. Happy to talk through my work, within confidentiality limits.
                  </p>
                  )}
                  <div className="flex gap-3">
                    {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary">{p.repo ? "Live site" : "Website"} ↗</a>}
                    {p.appStore && <a href={p.appStore} target="_blank" rel="noopener noreferrer" className="btn">App Store ↗</a>}
                    {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer" className="btn">Code ↗</a>}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="skills" comment="npm ls --depth=0" title="Skills">
          <div className="grid gap-4 md:grid-cols-2">
            {skills.map(({ group, items }) => (
              <div key={group} className="card p-6 last:md:col-span-2">
                <h3 className="mb-4 font-mono text-sm text-accent">{group}</h3>
                <ul className="grid grid-cols-3 gap-3 sm:grid-cols-5 md:grid-cols-[repeat(auto-fill,minmax(5.5rem,1fr))]">
                  {items.map((item) => (
                    <li key={item} className="flex flex-col items-center gap-2 rounded-lg border border-border bg-background p-3 text-center text-xs">
                      <SkillIcon name={item} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="experience" comment="git log --career" title="Experience">
          <ol className="grid gap-4 md:grid-cols-2">
            {experience.map((job) => (
              <li key={job.company} className="card flex flex-col gap-3 p-6">
                <p className="font-mono text-xs text-muted">{job.period}</p>
                <h3 className="font-heading text-xl font-semibold">
                  {job.company}
                  <span className="block text-sm font-normal text-accent">{job.role}</span>
                </h3>
                {job.description && <p className="flex-1 leading-relaxed text-muted">{job.description}</p>}
                {job.tech.length > 0 && <Tags items={job.tech} />}
              </li>
            ))}
          </ol>
          <div className="card mt-4 p-6">
            <h3 className="font-heading text-xl font-semibold">{education.degree}</h3>
            <p className="mt-1 text-muted">{education.school} · {education.period}</p>
            <p className="mt-1 text-muted">{education.extra}</p>
          </div>
        </Section>

        <section id="contact" aria-labelledby="contact-title" className="card hero scroll-mt-32 p-8 text-center sm:p-14 lg:scroll-mt-20">
          <h2 id="contact-title" className="font-heading text-4xl font-bold">Let&apos;s build something</h2>
          <p className="mx-auto mt-3 max-w-xl text-lg text-muted">
            Open to relocation and travel. If you have a role or a project in mind, send me a message.
          </p>
          <ContactLinks />
        </section>
      </main>

      <footer className="border-t border-border bg-surface px-4 py-4 text-center font-mono text-xs text-muted">
        built with Next.js, TypeScript and Tailwind
      </footer>
    </>
  );
}
