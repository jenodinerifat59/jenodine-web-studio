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
                <article className="glass-panel group h-full rounded-3xl p-4 transition duration-300 hover:-translate-y-2 hover:bg-foreground/10 hover:shadow-2xl hover:shadow-primary/20">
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
                  <span className="mt-3 inline-block rounded-full bg-foreground/10 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                    {project.stack}
                  </span>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
  );
}
