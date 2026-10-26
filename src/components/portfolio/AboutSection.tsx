import portrait from "@/assets/image.png";
import { profile } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function AboutSection() {
  return (
    <section id="about" className="mt-20 scroll-mt-28">
      <Reveal>
        <div className="glass-panel grid items-center gap-10 rounded-3xl p-8 transition duration-300 hover:bg-foreground/5 md:p-12 lg:grid-cols-[1fr_1.3fr]">
          <div className="rise glass-panel rounded-3xl p-3">
            <img
              src={portrait}
              alt={profile.name}
              width={1088}
              height={1280}
              loading="lazy"
              className="animate-float aspect-[4/5] w-full rounded-2xl object-cover"
            />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
              About
            </p>
            <h2 className="mt-3 max-w-[20ch] font-[var(--font-display)] text-3xl font-bold tracking-tight md:text-4xl">
              Building the web, one component at a time.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
              I'm a frontend developer based in Dhaka, Bangladesh, focused on
              turning design and product ideas into accessible, performant
              interfaces. I work most comfortably in React and Tailwind, and I
              care about the details that make a UI feel considered — layout,
              motion, and the small interactions in between.
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-muted-foreground/70">
                  Location
                </dt>
                <dd className="mt-1.5 text-sm font-medium">{profile.location}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-muted-foreground/70">
                  Role
                </dt>
                <dd className="mt-1.5 text-sm font-medium">{profile.role}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-muted-foreground/70">
                  Status
                </dt>
                <dd className="mt-1.5 text-sm font-medium">{profile.status}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-muted-foreground/70">
                  Focus
                </dt>
                <dd className="mt-1.5 text-sm font-medium">{profile.focus}</dd>
              </div>
            </dl>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
