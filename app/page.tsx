import { Record } from "@/components/Record";
import { Section } from "@/components/Section";
import { SideIndex } from "@/components/SideIndex";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  certifications,
  coursework,
  education,
  experience,
  projects,
  site,
  skills,
} from "@/lib/data";

export default function Page() {
  return (
    <>
      <a
        href="#intro"
        className="sr-only focus:not-sr-only focus:fixed focus:left-5 focus:top-4 focus:z-50 focus:rounded-md focus:bg-raised focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      <SideIndex />

      <header className="sticky top-0 z-20 flex justify-end bg-paper/75 px-4 py-3 backdrop-blur-sm md:px-8">
        <ThemeToggle />
      </header>

      <main className="mx-auto max-w-[54rem] px-6 pb-16 md:px-12">
        <Intro />

        <div className="mt-24 space-y-24 md:mt-32 md:space-y-32">
          <Work />
          <Projects />
          <Skills />
          <Education />
          <Contact />
        </div>

        <Footer />
      </main>
    </>
  );
}

/* -------------------------------------------------------------------------- */

function Intro() {
  const { github, linkedin, resume } = site.links;
  const elsewhere = [
    { label: "GitHub", url: github },
    { label: "LinkedIn", url: linkedin },
    { label: "Résumé", url: resume },
  ].filter((l) => l.url);

  return (
    <div id="intro" className="pt-10 md:pt-16">
      <h1
        className="settle font-display text-[clamp(3rem,11vw,5.75rem)] font-extrabold leading-[0.88] tracking-[-0.04em]"
        style={{ animationDelay: "40ms" }}
      >
        {site.name.split(" ").map((word) => (
          <span key={word} className="block">
            {word}
          </span>
        ))}
      </h1>

      <p
        className="settle mt-7 font-display text-xl tracking-[-0.01em] md:text-[1.375rem]"
        style={{ animationDelay: "140ms" }}
      >
        {site.role} in {site.location}
      </p>

      <p
        className="settle mt-6 max-w-[64ch] text-[1.0625rem] leading-[1.75]"
        style={{ animationDelay: "240ms" }}
      >
        {site.intro}
      </p>

      <ul
        className="settle mt-9 flex flex-wrap items-center gap-x-7 gap-y-2.5 text-[0.9375rem]"
        style={{ animationDelay: "340ms" }}
      >
        <li>
          <a className="link" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </li>
        {elsewhere.map((l) => (
          <li key={l.label}>
            <a
              className="link"
              href={l.url}
              target="_blank"
              rel="noreferrer noopener"
            >
              {l.label}
              <Ext />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Work() {
  return (
    <Section id="work" title="Work">
      <div className="divide-y divide-rule">
        {experience.map((role) => (
          <article key={role.company} className="py-10 first:pt-0 last:pb-0">
            <Record gutter={role.gutter}>
              <h3 className="font-display text-[1.0625rem] font-semibold tracking-[-0.01em]">
                {role.position}
              </h3>
              <p className="mt-0.5 text-[0.9375rem] text-ink-soft">
                {role.company}, {role.place}
              </p>
              <div className="mt-4 max-w-[66ch] space-y-3.5 leading-[1.75]">
                {role.points.map((point) => (
                  <p key={point}>{point}</p>
                ))}
              </div>
            </Record>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="divide-y divide-rule">
        {projects.map((project) => (
          <article key={project.title} className="py-10 first:pt-0 last:pb-0">
            <Record
              gutter={
                <ul className="flex flex-wrap gap-x-3 gap-y-0.5 md:block">
                  {project.stack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              }
            >
              <h3 className="font-display text-[1.0625rem] font-semibold tracking-[-0.01em]">
                {project.url ? (
                  <a
                    className="link"
                    href={project.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`${project.title} — ${project.urlLabel ?? "visit"}`}
                  >
                    {project.title}
                    <Ext />
                  </a>
                ) : (
                  project.title
                )}
              </h3>
              <p className="mt-0.5 text-[0.9375rem] text-ink-soft">
                {project.tagline}
              </p>
              <p className="mt-4 max-w-[66ch] leading-[1.75]">{project.body}</p>
            </Record>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="space-y-6">
        {skills.map((group) => (
          <Record key={group.label} gutter={group.label}>
            <p className="max-w-[62ch] leading-[1.75]">
              {group.items.join(", ")}
            </p>
          </Record>
        ))}
      </div>
    </Section>
  );
}

function Education() {
  return (
    <Section id="education" title="Education">
      <div className="space-y-10">
        {education.map((study) => (
          <Record key={study.institution} gutter={study.gutter}>
            <h3 className="font-display text-[1.0625rem] font-semibold tracking-[-0.01em]">
              {study.qualification}
            </h3>
            <p className="mt-0.5 text-[0.9375rem] text-ink-soft">
              {study.institution}, {study.place}
            </p>
          </Record>
        ))}

        <Record gutter="Coursework">
          <p className="max-w-[62ch] leading-[1.75]">
            {coursework.join(", ")}
          </p>
        </Record>

        <Record gutter="Certificates">
          <ul className="space-y-1 leading-[1.75]">
            {certifications.map((cert) => (
              <li key={cert.title}>
                {cert.url ? (
                  <a
                    className="link"
                    href={cert.url}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    {cert.title}
                    <Ext />
                  </a>
                ) : (
                  cert.title
                )}
                {cert.detail ? (
                  <span className="text-ink-soft"> — {cert.detail}</span>
                ) : null}
              </li>
            ))}
          </ul>
        </Record>
      </div>
    </Section>
  );
}

function Contact() {
  const { github, linkedin } = site.links;

  return (
    <Section id="contact" title="Contact">
      <div className="space-y-6">
        <Record gutter="Email">
          <a className="link" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </Record>
        <Record gutter="Phone">
          <a className="link" href={`tel:${site.phoneHref}`}>
            {site.phone}
          </a>
        </Record>
        {github || linkedin ? (
          <Record gutter="Elsewhere">
            <ul className="flex flex-wrap gap-x-6 gap-y-1.5">
              {github ? (
                <li>
                  <a
                    className="link"
                    href={github}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    GitHub
                    <Ext />
                  </a>
                </li>
              ) : null}
              {linkedin ? (
                <li>
                  <a
                    className="link"
                    href={linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    LinkedIn
                    <Ext />
                  </a>
                </li>
              ) : null}
            </ul>
          </Record>
        ) : null}
        <Record gutter="Status">
          <p className="max-w-[58ch] leading-[1.75]">{site.availability}</p>
        </Record>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="mt-20 border-t border-rule pt-7 md:mt-24">
      <p className="font-display text-[0.8125rem] leading-6 text-ink-soft">
        Built with Next.js, set in Bricolage Grotesque and Literata.
        <span className="block">
          © {new Date().getFullYear()} {site.name}
        </span>
      </p>
    </footer>
  );
}

/** Small external-link mark, kept out of the accessible name. */
function Ext() {
  return (
    <svg
      viewBox="0 0 12 12"
      aria-hidden="true"
      className="ml-1 inline-block size-[0.6em] -translate-y-[0.35em] opacity-55"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3.5 8.5 8.5 3.5M4 3.5h4.5V8" />
    </svg>
  );
}
