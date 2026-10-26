import portrait from "@/assets/image.png";
import { profile } from "@/data/portfolio";
import { DownloadCV } from "./DownloadCV";

export function ProfileSection() {
  return (
<section className="mt-20 grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div className="rise">
            <div className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-foreground/80">
              <span className="size-1.5 rounded-full bg-accent" /> Frontend Developer · Available
            </div>
            <h1 className="mt-6 font-[var(--font-display)] text-5xl font-bold leading-[1.02] tracking-tight md:text-6xl">
              {profile.firstLine}
              <br />
              <span className="text-gradient">{profile.secondLine}</span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
              {profile.introduction}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
              >
                View my work
              </a>
              <DownloadCV />
            </div>
          </div>
          <div className="rise glass-panel rounded-3xl p-3">
            <img
              src={portrait}
              alt={profile.name}
              width={1088}
              height={1280}
              loading="eager"
              className="animate-float aspect-[4/5] w-full rounded-2xl object-cover"
            />
          </div>
        </section>
  );
}
