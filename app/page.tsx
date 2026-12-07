import { Section } from "@/components/Section";
import { Texture, cardTextures } from "@/components/Texture";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  certifications,
  coursework,
  education,
  experience,
  focus,
  projects,
  sections,
  site,
  skills,
} from "@/lib/data";

export default function Page() {
  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-5 focus:top-4 focus:z-50 focus:bg-raised focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      <div id="top" className="mx-auto max-w-[1100px] px-5 pt-8 pb-20 md:px-8 md:pt-32 md:pb-40">
        <TopBar />
        <main>
          <Intro />
          <Focus />
          <Journey />
          <Projects />
          <Skills />
        </main>
      </div>

      <Footer />
    </>
  );
}

/* -------------------------------------------------------------------------- */

function TopBar() {
  return (
    <div className="flex h-9 items-center justify-between gap-6">
      <a href="#top" className="eyebrow link-underline tracking-[0.1em]">
        {site.name}
      </a>
      <div className="flex items-center gap-4">
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-6">
            {sections
              .filter((s) => s.id !== "about")
              .map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="eyebrow link-underline">
                    {s.label}
                  </a>
                </li>
              ))}
          </ul>
        </nav>
        <ThemeToggle />
      </div>
    </div>
  );
}

function Intro() {
  const { github, linkedin, resume } = site.links;
  const elsewhere = [
    { label: "GitHub", url: github },
    { label: "LinkedIn", url: linkedin },
    { label: "Résumé", url: resume },
  ].filter((l) => l.url);

  return (
    <section id="about" aria-labelledby="about-heading" className="pt-6 md:pt-8">
      <div className="panel p-6 sm:p-10 md:p-12">
        <Texture src="/textures/header.png" opacity={0.8} className="object-right" />
        <div className="relative max-w-[42rem]">
          <p className="meta settle">
            {site.role} · {site.location}
          </p>
          <h1
            id="about-heading"
            className="settle serif mt-3 text-[clamp(2.5rem,8vw,3.75rem)] leading-[1] text-ink"
            style={{ animationDelay: "60ms" }}
          >
            {site.name}
          </h1>
          <p
            className="settle mt-4 text-[1.0625rem] leading-7 text-ink-soft md:text-lg"
            style={{ animationDelay: "140ms" }}
          >
            {site.intro}
          </p>
          <ul
            className="settle mt-8 flex flex-wrap items-center gap-x-6 gap-y-3"
            style={{ animationDelay: "220ms" }}
          >
            <li>
              <a href={`mailto:${site.email}`} className="eyebrow link-underline">
                Get in touch <Arrow />
              </a>
            </li>
            {elsewhere.map((l) => (
              <li key={l.label}>
                <a
                  href={l.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-xs font-normal uppercase leading-4 tracking-[0.05em] text-ink-muted link-underline hover:text-accent"
                >
                  {l.label} <Arrow />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Focus() {
  return (
    <Section
      id="focus"
      title="What I own end to end"
      description="Web applications from the database to the interface to the deploy."
      ruled={false}
    >
      <ol className="hairline-grid md:grid-cols-3">
        {focus.map((item, i) => (
          <li key={item.title} className="bg-raised p-7 md:p-9">
            <CellNumber n={i + 1} />
            <h3 className="serif text-2xl leading-[2.0625rem] text-ink">{item.title}</h3>
            <p className="mt-3 text-base leading-6 text-ink-soft">{item.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

type Step = {
  title: string;
  org: string;
  when: string;
  kind: "Study" | "Work";
  points: string[];
};

function Journey() {
  // Oldest first, as a timeline reads.
  const steps: Step[] = [
    ...[...education].reverse().map(
      (s): Step => ({
        title: s.qualification,
        org: `${s.institution} · ${s.place}`,
        when: s.gutter,
        kind: "Study",
        points: [],
      }),
    ),
    ...[...experience].reverse().map(
      (r): Step => ({
        title: r.position,
        org: `${r.company} · ${r.place}`,
        when: r.period,
        kind: "Work",
        points: r.points,
      }),
    ),
  ];

  return (
    <Section
      id="journey"
      title="Journey"
      description="Study and work, in the order it happened."
    >
      <ol className="relative pl-10">
        <span
          aria-hidden="true"
          className="absolute top-6 bottom-6 left-[15px] w-[2px] bg-rule-strong"
        />
        {steps.map((step, i) => (
          <li key={step.title + step.when} className={`relative ${i ? "mt-8" : ""}`}>
            <span
              aria-hidden="true"
              className="absolute top-[22px] -left-[35px] grid size-5 place-items-center"
            >
              <img src="/textures/marker.png" alt="" width={10} height={10} className="size-[10px]" />
            </span>
            <article className="panel p-6 md:p-8">
              <Texture src={cardTextures[i % cardTextures.length]} className="object-right" />
              <div className="relative flex flex-col-reverse gap-2 md:flex-row md:items-start md:justify-between md:gap-8">
                <div className="max-w-[36rem]">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="serif text-2xl leading-8 text-ink">{step.title}</h3>
                    <span className="tag">{step.kind}</span>
                  </div>
                  <p className="mt-1 text-[0.9375rem] leading-6 font-normal text-ink-muted">
                    {step.org}
                  </p>
                  {step.points.length ? (
                    <div className="mt-3 space-y-2 text-base leading-6 text-ink-soft">
                      {step.points.map((point) => (
                        <p key={point}>{point}</p>
                      ))}
                    </div>
                  ) : null}
                </div>
                <p className="meta shrink-0 md:pt-2">{step.when}</p>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Projects() {
  return (
    <Section
      id="projects"
      title="Projects"
      description="Client platforms, SaaS tools, and a machine-learning model put in front of users."
    >
      <div className="space-y-8">
        {projects.map((project, i) => (
          <article key={project.title} className="panel p-6 md:p-8">
            <Texture
              src={cardTextures[(i + 2) % cardTextures.length]}
              className="object-right"
            />
            <div className="relative max-w-[42rem]">
              <p className="meta">{project.tagline}</p>
              <h3 className="serif mt-2 text-2xl leading-8 text-ink">
                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`${project.title} (${project.urlLabel ?? "visit"})`}
                    className="link-underline hover:text-accent"
                  >
                    {project.title} <Arrow />
                  </a>
                ) : (
                  project.title
                )}
              </h3>
              <p className="mt-3 text-base leading-6 text-ink-soft">{project.body}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Built with">
                {project.stack.map((item) => (
                  <li key={item} className="tag">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section
      id="skills"
      title="Skills"
      description="Grouped by where they sit in the stack."
    >
      <ol className="hairline-grid sm:grid-cols-2 md:grid-cols-3">
        {skills.map((group, i) => (
          <li key={group.label} className="bg-raised p-7 md:p-9">
            <CellNumber n={i + 1} />
            <h3 className="serif text-2xl leading-[2.0625rem] text-ink">{group.label}</h3>
            <p className="mt-3 text-base leading-6 text-ink-soft">
              {group.items.join(" · ")}
            </p>
          </li>
        ))}
      </ol>

      <div className="hairline-grid mt-8 md:grid-cols-2">
        <div className="bg-raised p-7 md:p-9">
          <h3 className="serif text-2xl leading-[2.0625rem] text-ink">Certificates</h3>
          <ul className="mt-4 space-y-3">
            {certifications.map((cert) => (
              <li key={cert.title} className="text-base leading-6 text-ink-soft">
                {cert.url ? (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="link-underline hover:text-accent"
                  >
                    {cert.title} <Arrow />
                  </a>
                ) : (
                  cert.title
                )}
                {cert.detail ? <span className="meta mt-1 block">{cert.detail}</span> : null}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-raised p-7 md:p-9">
          <h3 className="serif text-2xl leading-[2.0625rem] text-ink">Coursework</h3>
          <ul className="mt-4 space-y-3">
            {coursework.map((item) => (
              <li key={item} className="text-base leading-6 text-ink-soft">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

function Footer() {
  const { github, linkedin, resume } = site.links;
  const connect = [
    { label: "GitHub", url: github },
    { label: "LinkedIn", url: linkedin },
    { label: "Résumé", url: resume },
  ].filter((l) => l.url);

  const footerLink =
    "text-xs font-normal uppercase leading-4 tracking-[0.05em] text-ink-muted link-underline hover:text-accent";

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden border-t border-rule-strong bg-sunken"
    >
      <Texture src="/textures/footer.png" opacity={0.7} mobile className="object-bottom" />
      <div className="relative mx-auto max-w-[1100px] px-5 pt-16 pb-16 md:px-8 md:pt-20 md:pb-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <h2
              id="contact-heading"
              className="serif text-3xl leading-9 font-medium text-ink"
            >
              {site.name}
            </h2>
            <p className="mt-4 max-w-[28rem] text-base leading-6 text-ink-muted">
              {site.summary} {site.availability}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-6 md:pl-8">
            <div>
              <p className="text-[0.625rem] leading-[0.9375rem] font-bold tracking-[0.1em] uppercase text-ink-muted">
                Directory
              </p>
              <ul className="mt-3 space-y-2.5">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className={footerLink}>
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[0.625rem] leading-[0.9375rem] font-bold tracking-[0.1em] uppercase text-ink-muted">
                Connect
              </p>
              <ul className="mt-3 space-y-2.5">
                {connect.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className={footerLink}
                    >
                      {l.label} <Arrow />
                    </a>
                  </li>
                ))}
                <li>
                  <a href={`tel:${site.phoneHref}`} className={footerLink}>
                    {site.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.email}`} className="eyebrow link-underline tracking-[0.05em]">
                    Email <Arrow />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-rule-strong pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.6875rem] leading-[1.03rem] font-normal tracking-[0.05em] uppercase text-ink-muted">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <a href="#top" className="text-[0.6875rem] leading-[1.03rem] font-normal tracking-[0.05em] uppercase text-ink-muted link-underline hover:text-accent">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

/* -------------------------------------------------------------------------- */

/** Two-digit cell number, e.g. "01". */
function CellNumber({ n }: { n: number }) {
  return (
    <span aria-hidden="true" className="eyebrow block pb-4">
      {String(n).padStart(2, "0")}
    </span>
  );
}

/** External-link arrow, kept out of the accessible name. */
function Arrow() {
  return <span aria-hidden="true">↗</span>;
}
