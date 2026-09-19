import { createFileRoute } from "@tanstack/react-router";
import portrait from "@/assets/portrait.jpg";
import projectNova from "@/assets/project-nova.jpg";
import projectPulse from "@/assets/project-pulse.jpg";
import projectLedgerly from "@/assets/project-ledgerly.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Md. Jenodine Islam Rifat — Frontend Developer" },
      {
        name: "description",
        content:
          "Portfolio of Md. Jenodine Islam Rifat, a frontend developer building fast, expressive interfaces with HTML, CSS, JavaScript, Tailwind, React, Next.js and TypeScript.",
      },
      { property: "og:title", content: "Md. Jenodine Islam Rifat — Frontend Developer" },
      {
        property: "og:description",
        content:
          "Frontend developer crafting fast, accessible, polished interfaces with modern web tech.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

type Skill = { name: string; level: number };

const skills: Skill[] = [
  { name: "HTML", level: 95 },
  { name: "CSS", level: 80 },
  { name: "JavaScript", level: 70 },
  { name: "Tailwind CSS", level: 70 },
  { name: "React", level: 65 },
  { name: "Bootstrap", level: 60 },
  { name: "TypeScript", level: 50 },
  { name: "Next.js", level: 50 },
];

type Project = {
  title: string;
  blurb: string;
  stack: string;
  image: string;
};

const projects: Project[] = [
  {
    title: "Nova Commerce",
    blurb:
      "A checkout-first storefront built in Next.js with an emphasis on speed.",
    stack: "Next.js",
    image: projectNova,
  },
  {
    title: "Pulse Analytics",
    blurb:
      "Realtime metrics dashboard with a component-driven React core.",
    stack: "React",
    image: projectPulse,
  },
  {
    title: "Ledgerly",
    blurb:
      "A personal-finance app styled with Tailwind and crafted microinteractions.",
    stack: "Tailwind",
    image: projectLedgerly,
  },
];

function Portfolio() {
  return (
    <div className="canvas-gradient relative min-h-screen w-full overflow-hidden font-[var(--font-body)] text-foreground">
      {/* Ambient gradient glows */}
      <div className="pointer-events-none absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full bg-primary/40 blur-3xl" />
      <div className="pointer-events-none absolute top-40 right-[-120px] h-[460px] w-[460px] rounded-full bg-accent/30 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-160px] left-1/3 h-[380px] w-[380px] rounded-full bg-fuchsia-500/25 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6 py-8">
        {/* NAV */}
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="glass-panel grid size-10 place-items-center rounded-xl font-[var(--font-display)] text-sm font-bold tracking-tight">
              JR
            </div>
            <span className="font-[var(--font-display)] text-sm font-semibold tracking-tight text-white/90">
              Jenodine&nbsp;Islam
            </span>
          </div>
          <div className="hidden items-center gap-8 text-sm text-white/60 md:flex">
            <a href="#work" className="transition hover:text-white">
              Work
            </a>
            <a href="#skills" className="transition hover:text-white">
              Skills
            </a>
            <a href="#about" className="transition hover:text-white">
              About
            </a>
            <a
              href="#contact"
              className="glass-panel rounded-full px-5 py-2 font-medium text-white transition hover:bg-white/20"
            >
              Hire me
            </a>
          </div>
        </nav>

        {/* HERO */}
        <section className="mt-20 grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div className="rise">
            <div className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-white/80">
              <span className="size-1.5 rounded-full bg-accent" /> Frontend Developer · Available
            </div>
            <h1 className="mt-6 font-[var(--font-display)] text-5xl font-bold leading-[1.02] tracking-tight md:text-6xl">
              Md. Jenodine
              <br />
              Islam Rifat
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-white/55">
              I build fast, expressive interfaces with modern web tech — turning
              ideas into polished, accessible products people enjoy using.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:bg-white/90"
              >
                View my work
              </a>
              <a
                href="#contact"
                className="glass-panel rounded-full px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                Download CV
              </a>
            </div>
          </div>
          <div className="rise glass-panel rounded-3xl p-3">
            <img
              src={portrait}
              alt="Md. Jenodine Islam Rifat"
              width={1088}
              height={1280}
              loading="eager"
              className="aspect-[4/5] w-full rounded-2xl object-cover"
            />
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="mt-20">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                Capabilities
              </p>
              <h2 className="mt-2 font-[var(--font-display)] text-3xl font-bold tracking-tight">
                Skills & proficiency
              </h2>
            </div>
            <span className="hidden text-sm text-white/40 sm:block">
              Measured across shipped projects
            </span>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="rise glass-panel rounded-2xl p-5"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-[var(--font-display)] text-lg font-semibold">
                    {skill.name}
                  </span>
                  <span className="text-sm font-medium text-accent">
                    {skill.level}%
                  </span>
                </div>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/15">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* WORK */}
        <section id="work" className="mt-20">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
              Selected work
            </p>
            <h2 className="mt-2 font-[var(--font-display)] text-3xl font-bold tracking-tight">
              Recent projects
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="rise glass-panel group rounded-3xl p-4 transition hover:-translate-y-1 hover:bg-white/15"
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl">
                  <img
                    src={project.image}
                    alt={project.title}
                    width={1024}
                    height={768}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-4 font-[var(--font-display)] text-lg font-semibold">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-white/50">{project.blurb}</p>
                <span className="mt-3 inline-block rounded-full bg-white/10 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-white/60">
                  {project.stack}
                </span>
              </article>
            ))}
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="mt-20">
          <div className="rise glass-panel rounded-3xl p-8 md:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
              About
            </p>
            <h2 className="mt-3 max-w-[20ch] font-[var(--font-display)] text-3xl font-bold tracking-tight md:text-4xl">
              Building the web, one component at a time.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/60">
              I'm a frontend developer based in Dhaka, Bangladesh, focused on
              turning design and product ideas into accessible, performant
              interfaces. I work most comfortably in React and Tailwind, and I
              care about the details that make a UI feel considered — layout,
              motion, and the small interactions in between.
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-white/40">
                  Location
                </dt>
                <dd className="mt-1.5 text-sm font-medium">Dhaka, BD</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-white/40">
                  Role
                </dt>
                <dd className="mt-1.5 text-sm font-medium">Frontend Developer</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-white/40">
                  Status
                </dt>
                <dd className="mt-1.5 text-sm font-medium">Open to work</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-white/40">
                  Focus
                </dt>
                <dd className="mt-1.5 text-sm font-medium">UI & UX</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mt-20">
          <div className="rise glass-panel flex flex-col items-start justify-between gap-6 rounded-3xl p-8 md:flex-row md:items-center md:p-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                Get in touch
              </p>
              <h2 className="mt-3 max-w-[20ch] font-[var(--font-display)] text-3xl font-bold tracking-tight md:text-4xl">
                Let's build something together.
              </h2>
              <p className="mt-3 max-w-md text-base text-white/55">
                Available for freelance and full-time frontend roles.
              </p>
            </div>
            <a
              href="mailto:hello@rifat.dev"
              className="inline-flex shrink-0 items-center rounded-full bg-white px-7 py-4 text-sm font-semibold text-ink transition hover:bg-white/90"
            >
              hello@rifat.dev
            </a>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/45 md:flex-row">
          <span>© 2026 Md. Jenodine Islam Rifat</span>
          <div className="flex gap-6">
            <a href="#" className="transition hover:text-white">
              GitHub
            </a>
            <a href="#" className="transition hover:text-white">
              LinkedIn
            </a>
            <a href="mailto:hello@rifat.dev" className="transition hover:text-white">
              Email
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
