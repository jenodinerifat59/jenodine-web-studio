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
          <div className="flex shrink-0 flex-col items-stretch gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center justify-center rounded-full bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground transition duration-300 hover:scale-105 hover:opacity-90"
            >
              {profile.email}
            </a>
            {profile.whatsapp && (
              <a
                href={`https://wa.me/${profile.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-sm font-semibold text-foreground transition duration-300 hover:scale-105 hover:bg-foreground/15"
              >
                WhatsApp · {profile.whatsapp}
              </a>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
