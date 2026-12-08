import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
  ArrowRight,
  ArrowUp,
  BookOpen,
  Code2,
  ExternalLink,
  GitBranch,
  GraduationCap,
  Network,
  Plus,
  ShieldCheck,
} from "lucide-react";
import { SiteHeader } from "@/components/portfolio/site-header";
import { getNavSections, portfolio } from "@/content/portfolio";

const title = "Manahil — BS Cyber Security Student Portfolio";
const description =
  "Portfolio of Manahil, a first-semester BS Cyber Security student learning cyber security, web development and networking.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const interestIcons = [ShieldCheck, Code2, Network];
const skillIcons = [Code2, BookOpen, Code2, GitBranch];

/** Marks information that has not been supplied yet. */
function Placeholder({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-md border border-dashed border-primary/40 bg-secondary px-2 py-0.5 text-sm font-medium text-primary">
      {children}
    </span>
  );
}

function Section({
  id,
  eyebrow,
  heading,
  tinted,
  children,
}: {
  id: string;
  eyebrow: string;
  heading: string;
  tinted?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`scroll-mt-16 py-16 sm:py-24 ${tinted ? "bg-secondary/60" : ""}`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="font-mono text-sm font-medium tracking-wide text-primary">{eyebrow}</p>
        <h2
          id={`${id}-heading`}
          className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
        >
          {heading}
        </h2>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

function Index() {
  const p = portfolio;
  const sections = getNavSections(p);
  const hasCerts = p.certifications.length > 0;
  let n = 0;
  const num = () => String(++n).padStart(2, "0");

  return (
    <div className="min-h-screen bg-background">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <SiteHeader name={p.name} sections={sections} />

      <main id="main">
        {/* Home */}
        <section
          id="home"
          aria-labelledby="home-heading"
          className="scroll-mt-16 bg-navy bg-grid text-navy-foreground"
        >
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center">
            <div>
              <p className="font-mono text-sm font-medium tracking-wide text-highlight">
                {p.role}
              </p>
              <h1
                id="home-heading"
                className="mt-4 font-display text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl"
              >
                Hi, I'm {p.name}.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-muted">{p.intro}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-md bg-highlight px-5 py-3 text-sm font-semibold text-navy transition-transform hover:-translate-y-0.5"
                >
                  View my projects <ArrowRight className="size-4" aria-hidden="true" />
                </a>
                <a
                  href="#about"
                  className="inline-flex items-center rounded-md border border-navy-foreground/30 px-5 py-3 text-sm font-semibold text-navy-foreground transition-colors hover:bg-navy-foreground/10"
                >
                  About me
                </a>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="rounded-xl border border-navy-foreground/15 bg-navy-raised shadow-elegant"
            >
              <div className="flex items-center gap-1.5 border-b border-navy-foreground/10 px-4 py-3">
                <span className="size-2.5 rounded-full bg-navy-foreground/25" />
                <span className="size-2.5 rounded-full bg-navy-foreground/25" />
                <span className="size-2.5 rounded-full bg-highlight" />
                <span className="ml-3 font-mono text-xs text-navy-muted">profile.txt</span>
              </div>
              <dl className="grid gap-4 p-5 font-mono text-sm sm:p-6">
                {[
                  ["name", p.name],
                  ["program", p.education.program],
                  ["semester", p.education.semester],
                  ["interests", p.interests.join(", ").toLowerCase()],
                  ["status", "learning in progress"],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3">
                    <dt className="text-highlight">{k}</dt>
                    <dd className="text-navy-foreground">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* About */}
        <Section id="about" eyebrow={`${num()} / About me`} heading="A student at the start of the journey">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
            <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
              {p.about.map((para) => (
                <p key={para}>{para}</p>
              ))}
              <p>
                <Placeholder>Add a few sentences about what drew you to cyber security</Placeholder>
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-foreground">Interests</h3>
              <ul className="mt-4 grid gap-3">
                {p.interests.map((interest, i) => {
                  const Icon = interestIcons[i % interestIcons.length] ?? ShieldCheck;
                  return (
                    <li
                      key={interest}
                      className="flex items-center gap-4 rounded-lg border border-border bg-card p-4"
                    >
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-secondary text-primary">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="font-medium text-foreground">{interest}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </Section>

        {/* Education */}
        <Section id="education" eyebrow={`${num()} / Education`} heading="Education" tinted>
          <article className="grid gap-6 rounded-xl border border-border bg-card p-6 shadow-card sm:grid-cols-[auto_minmax(0,1fr)] sm:p-8">
            <span className="flex size-12 items-center justify-center rounded-lg bg-navy text-highlight">
              <GraduationCap className="size-6" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-2xl font-semibold text-foreground">
                {p.education.program}
              </h3>
              <p className="mt-1 font-medium text-primary">
                {p.education.semester} · In progress
              </p>
              <dl className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <dt className="text-sm text-muted-foreground">Institution</dt>
                  <dd className="mt-1 font-medium text-foreground">
                    {p.education.institution ?? <Placeholder>University name</Placeholder>}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground">Period</dt>
                  <dd className="mt-1 font-medium text-foreground">
                    {p.education.period ?? (
                      <Placeholder>Start year – expected graduation</Placeholder>
                    )}
                  </dd>
                </div>
              </dl>
            </div>
          </article>
        </Section>

        {/* Skills */}
        <Section
          id="skills"
          eyebrow={`${num()} / Technical skills`}
          heading="What I'm currently learning"
        >
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {p.skills.map((skill, i) => {
              const Icon = skillIcons[i % skillIcons.length] ?? Code2;
              return (
                <li key={skill.name} className="rounded-xl border border-border bg-card p-6">
                  <Icon className="size-6 text-primary" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
                    {skill.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{skill.note}</p>
                  <p className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-highlight-strong">
                    <span className="size-1.5 rounded-full bg-highlight-strong" aria-hidden="true" />
                    Currently learning
                  </p>
                </li>
              );
            })}
          </ul>
        </Section>

        {/* Projects */}
        <Section id="projects" eyebrow={`${num()} / Projects`} heading="Projects" tinted>
          <ul className="grid gap-6 md:grid-cols-2">
            {p.projects.map((project) => (
              <li key={project.title}>
                <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-card transition-all hover:-translate-y-1 hover:shadow-elegant">
                  <div
                    aria-hidden="true"
                    className="flex h-36 items-end bg-navy bg-grid p-5 font-mono text-sm text-highlight"
                  >
                    &lt;portfolio /&gt;
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-medium text-highlight-strong">{project.status}</p>
                    <h3 className="mt-2 font-display text-xl font-semibold text-foreground">
                      {project.title}
                    </h3>
                    <p className="mt-3 leading-relaxed text-muted-foreground">
                      {project.summary}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                    {project.link && (
                      <a
                        href={project.link.href}
                        className="mt-6 inline-flex items-center gap-2 self-start text-sm font-semibold text-primary underline-offset-4 hover:underline"
                      >
                        {project.link.label}
                        <ArrowUp className="size-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              </li>
            ))}
            <li>
              <div className="flex h-full min-h-64 flex-col items-center justify-center rounded-xl border-2 border-dashed border-border p-8 text-center">
                <span className="flex size-11 items-center justify-center rounded-full bg-card text-primary">
                  <Plus className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
                  Next project
                </h3>
                <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                  Placeholder — future coursework and practice projects will be added here.
                </p>
              </div>
            </li>
          </ul>
        </Section>

        {/* Certifications: rendered only when genuine details are supplied */}
        {hasCerts && (
          <Section
            id="certifications"
            eyebrow={`${num()} / Certifications`}
            heading="Certifications & achievements"
          >
            <ul className="grid gap-4 sm:grid-cols-2">
              {p.certifications.map((c) => (
                <li key={c.title} className="rounded-xl border border-border bg-card p-6">
                  <h3 className="font-display text-lg font-semibold text-foreground">{c.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {c.issuer} · {c.year}
                  </p>
                </li>
              ))}
            </ul>
          </Section>
        )}

        {/* Contact */}
        <Section id="contact" eyebrow={`${num()} / Contact`} heading="Get in touch">
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Instructors, classmates and internship reviewers are welcome to reach me through my
            public profiles. Private contact details are intentionally not shown on this site.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {p.contact.map((c) => (
              <li key={c.label} className="rounded-xl border border-border bg-card p-6">
                <h3 className="font-display text-lg font-semibold text-foreground">{c.label}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{c.hint}</p>
                <div className="mt-4">
                  {c.href ? (
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                    >
                      Open {c.label}
                      <ExternalLink className="size-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <Placeholder>Link to be added</Placeholder>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Section>
      </main>

      <footer className="bg-navy text-navy-muted">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            {p.name} · {p.education.program} student portfolio
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 font-medium text-navy-foreground underline-offset-4 hover:underline"
          >
            Back to top <ArrowUp className="size-4" aria-hidden="true" />
          </a>
        </div>
      </footer>
    </div>
  );
}
