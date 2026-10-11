import { profile } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function ContactSection() {
  return (
<section id="contact" className="mt-20 scroll-mt-28">
          <Reveal>
            <div className="glass-panel flex flex-col items-start justify-between gap-6 rounded-3xl p-8 transition duration-300 hover:bg-foreground/5 md:flex-row md:items-center md:p-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                Get in touch
              </p>
              <h2 className="mt-3 max-w-[20ch] font-[var(--font-display)] text-3xl font-bold tracking-tight md:text-4xl">
                Let's build something together.
              </h2>
              <p className="mt-3 max-w-md text-base text-muted-foreground">
                {profile.availability}
              </p>
            </div>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex shrink-0 items-center rounded-full bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground transition duration-300 hover:scale-105 hover:opacity-90"
            >
              {profile.email}
            </a>
            </div>
          </Reveal>
        </section>
  );
}
