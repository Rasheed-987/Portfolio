/* ---------------------------------------------------------------------------
   All site content lives in this one file. Edit here, nowhere else.

   >>> THINGS TO FILL IN <<<
   Every `url: ""` below is a link I did not have. Paste the real URL between
   the quotes and the link appears on the site automatically. Leave it as ""
   and the site simply renders that item without a link — nothing breaks.
--------------------------------------------------------------------------- */

export const site = {
  name: "Abdul Rasheed",
  role: "Full-stack developer",
  location: "Islamabad, Pakistan",
  // Large gradient line under the name in the hero.
  headline: "Full-stack developer building AI-powered web products.",
  // One sentence under the headline in the hero.
  summary:
    "I build web applications end to end, from the database to the interface to the deploy, and increasingly wire language models into them.",
  // Shown in the hero's code card.
  featuredStack: ["React", "Next.js", "Node.js", "PostgreSQL"],
  // Shown in the About section. Keep it to two or three short sentences.
  intro:
    "I build web applications end to end — the APIs and data models underneath, the interfaces on top, and the pipelines that put them in production. Most of my recent work wires language models into that stack: retrieval over a company’s own documents, extraction from messy files, and generation that holds up in a product.",
  availability: "Open to full-stack and frontend roles.",
  email: "abdulrasheeddev1@gmail.com",
  phone: "+92 331 586 9214",
  // Keep in E.164 form, no spaces — used for the tel: link.
  phoneHref: "+923315869214",
  links: {
    github: "https://github.com/Rasheed-987",
    linkedin: "", // e.g. "https://www.linkedin.com/in/your-handle"
    resume: "", // e.g. "/Abdul_Rasheed_CV.pdf" after putting the PDF in /public
  },
};

export type Role = {
  company: string;
  position: string;
  place: string;
  period: string;
  /** When it began, as "YYYY" or "YYYY-MM". Orders the Journey timeline. */
  start: string;
  /** Short label for the left gutter, e.g. "2025 – now" */
  gutter: string;
  points: string[];
};

export const experience: Role[] = [
  {
    company: "Mative",
    position: "Full-stack developer",
    place: "Islamabad",
    period: "August 2025 – present",
    start: "2025-08",
    gutter: "2025 – now",
    points: [
      "Build and maintain full-stack web applications with retrieval-augmented AI features, so users can search, ask questions of, and generate content from a product’s own data instead of a generic model.",
      "Design the backend APIs, data models, and frontend interfaces together, with attention to how data moves between them, where it is validated, and what happens under load.",
      "Own deployment end to end: containerised builds, CI/CD, environment configuration across staging and production, and monitoring once a release is live.",
    ],
  },
  {
    company: "NCAI",
    position: "Web developer intern",
    place: "Peshawar",
    period: "June 2024 – September 2024",
    start: "2024-06",
    gutter: "2024",
    points: [
      "Built an interactive React application from scratch over the course of the internship, taking it from empty repository to working product.",
      "Worked through component composition and state management on a real codebase rather than a tutorial, which is where most of what I know about structuring a frontend comes from.",
    ],
  },
];

export type Project = {
  title: string;
  /** One line that says what it is, in plain words. */
  tagline: string;
  stack: string[];
  body: string;
  url: string;
  /** Text for the link, e.g. "Visit the site" or "View on GitHub" */
  urlLabel?: string;
};

export const projects: Project[] = [
  {
    title: "Health Hire Portal",
    tagline: "Recruitment platform for healthcare hiring",
    stack: ["React", "Node.js", "Express", "PostgreSQL", "Generative AI"],
    body:
      "A production SaaS recruitment platform. I led a large refactor of the existing codebase, shipped new features on top of it, and added AI-driven workflows and web scraping that find and structure job listings automatically instead of leaving it to manual entry.",
    url: "",
    urlLabel: "Visit the site",
  },
  {
    title: "Invoice Studio",
    tagline: "Invoices in, spreadsheets out",
    stack: ["React", "Node.js", "Express", "MongoDB", "Google AI Genkit"],
    body:
      "A full-stack SaaS tool that reads uploaded invoices, pulls the line items and totals out of them, and returns clean data ready to drop into Excel. The work was mostly in the extraction layer: getting structured, trustworthy output from documents that arrive in no fixed format.",
    url: "",
    urlLabel: "Visit the site",
  },
  {
    title: "UAE Government Leaders Programme",
    tagline: "Bilingual government leadership platform",
    stack: ["Next.js", "Tailwind CSS", "Framer Motion", "OIDC"],
    body:
      "A bilingual English and Arabic platform built on the Next.js App Router, with locale-based routing and full right-to-left support rather than a mirrored afterthought. It also meant art-directed responsive rendering with separate desktop and mobile assets, optimised image delivery, viewport-triggered animation, and a multi-step form with client-side validation wired to an external OIDC provider.",
    url: "",
    urlLabel: "Visit the site",
  },
  {
    title: "Human Saucer",
    tagline: "Corporate site for a Dubai creative agency",
    stack: ["Next.js", "MongoDB", "Framer Motion"],
    body:
      "A high-end marketing site for a creative agency, which meant holding onto intricate UI and scroll-driven motion without letting the page get slow. Interactive transitions and layouts that hold together from phone to desktop.",
    url: "",
    urlLabel: "Visit the site",
  },
  {
    title: "Honey Adulteration Detection",
    tagline: "Machine learning model served as a web app",
    stack: ["Flask", "React", "Python", "AWS EC2", "Vercel"],
    body:
      "A trained model that judges whether a honey sample has been adulterated, wrapped in something a person can actually use. Flask serves the model on an EC2 instance, a React frontend on Vercel takes the inputs and shows the prediction.",
    url: "",
    urlLabel: "View on GitHub",
  },
];

export type SkillGroup = { label: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    label: "Languages",
    items: ["JavaScript", "Python", "C++", "SQL"],
  },
  {
    label: "Frontend",
    items: [
      "React",
      "Next.js",
      "Redux",
      "Tailwind CSS",
      "Framer Motion",
      "Bootstrap",
    ],
  },
  {
    label: "Backend & data",
    items: [
      "Node.js",
      "Express.js",
      "Flask",
      "PostgreSQL",
      "MongoDB",
      "Firebase",
    ],
  },
  {
    label: "AI engineering",
    items: [
      "Retrieval-augmented generation",
      "LLM integration",
      "Google AI Genkit",
      "Document extraction",
    ],
  },
  {
    label: "Infrastructure",
    items: [
      "AWS EC2",
      "Vercel",
      "Google Cloud",
      "Docker",
      "CI/CD",
      "Linux",
      "Git & GitHub",
    ],
  },
  {
    label: "Also",
    items: ["Power BI", "WordPress"],
  },
];

export const coursework = [
  "Object-oriented programming",
  "Data structures & algorithms",
  "Database management",
  "Computer organisation & architecture",
];

export type Study = {
  institution: string;
  qualification: string;
  place: string;
  gutter: string;
  /** When it began, as "YYYY" or "YYYY-MM". Orders the Journey timeline. */
  start: string;
};

export const education: Study[] = [
  {
    institution: "University of Engineering and Technology",
    qualification: "BSc, Computer Systems Engineering",
    place: "Peshawar",
    gutter: "2021 – 2025",
    start: "2021",
  },
  {
    institution: "HCCS Educational System",
    qualification: "Pre-engineering",
    place: "Rawalpindi",
    gutter: "2020 – 2021",
    start: "2020",
  },
];

export type Certificate = { title: string; detail?: string; url: string };

export const certifications: Certificate[] = [
  { title: "Advanced React", url: "" },
  { title: "React Basics", url: "" },
  { title: "Programming with JavaScript", url: "" },
  { title: "Version Control", url: "" },
  { title: "WordPress", url: "" },
  {
    title: "Full Stack Development",
    detail: "Saylani, September 2023 – September 2024",
    url: "",
  },
];

export type JourneyStep = {
  start: string;
  title: string;
  org: string;
  when: string;
  kind: "Study" | "Course" | "Work";
  points: string[];
};

/**
 * Everything above on one timeline, newest first (reverse chronological). Courses that belong on the
 * timeline but aren't a degree or a job go in `courses`.
 */
const courses: JourneyStep[] = [
  {
    start: "2023-09",
    title: "Full Stack Development",
    org: "Saylani",
    when: "September 2023 – September 2024",
    kind: "Course",
    points: [],
  },
];

export const journey: JourneyStep[] = [
  ...education.map(
    (s): JourneyStep => ({
      start: s.start,
      title: s.qualification,
      org: `${s.institution} · ${s.place}`,
      when: s.gutter,
      kind: "Study",
      points: [],
    }),
  ),
  ...experience.map(
    (r): JourneyStep => ({
      start: r.start,
      title: r.position,
      org: `${r.company} · ${r.place}`,
      when: r.period,
      kind: "Work",
      points: r.points,
    }),
  ),
  ...courses,
].sort((a, b) => b.start.localeCompare(a.start));

export type Focus = { title: string; body: string };

/** The numbered three-column grid near the top of the page. */
export const focus: Focus[] = [
  {
    title: "Frontend & interfaces",
    body:
      "React and Next.js interfaces that hold together from phone to desktop: component structure, state management, right-to-left layouts, and motion that doesn’t make the page slow.",
  },
  {
    title: "Backend & AI features",
    body:
      "APIs and data models in Node.js, Express, and Flask over PostgreSQL and MongoDB, with retrieval, document extraction, and generation built into the product instead of bolted on.",
  },
  {
    title: "Infrastructure & deploys",
    body:
      "Containerised builds, CI/CD, staging and production environments on AWS EC2, Vercel, and Google Cloud, and monitoring once a release is live.",
  },
];

export const sections = [
  { id: "about", label: "About" },
  { id: "journey", label: "Journey" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;
