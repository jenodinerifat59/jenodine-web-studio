import { projects } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function ProjectsSection() {
  return (
    <section id="work" className="mt-20 scroll-mt-28">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
          Selected work
        </p>
        <h2 className="mt-2 font-[var(--font-display)] text-3xl font-bold tracking-tight">
          Recent projects
        </h2>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={i * 140}>
            <article className="glass-panel group flex h-full flex-col rounded-3xl p-4 transition duration-300 hover:-translate-y-2 hover:bg-foreground/10 hover:shadow-2xl hover:shadow-primary/20">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl">
                <img
                  src={project.image}
                  alt={project.title}
                  width={1024}
                  height={768}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110 group-hover:rotate-1"
                />
              </div>
              <h3 className="mt-4 font-[var(--font-display)] text-lg font-semibold">
                {project.title}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {project.blurb}
              </p>
              <span className="mt-3 inline-block self-start rounded-full bg-foreground/10 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                {project.stack}
              </span>
              {(project.liveUrl || project.githubUrl) && (
                <div className="mt-auto flex items-center gap-3 pt-4">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition hover:opacity-90"
                    >
                      Live
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass-panel rounded-full px-4 py-2 text-xs font-semibold text-foreground transition hover:bg-foreground/15"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
