import { useEffect, useRef, useState, type CSSProperties } from "react";
import { skills, type Skill } from "@/data/portfolio";

function SkillCard({ skill, delay }: { skill: Skill; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
      className={`reveal glass-panel rounded-2xl p-5 transition hover:-translate-y-1 hover:bg-foreground/10 ${visible ? "reveal-visible" : ""}`}
    >
      <div className="flex items-baseline justify-between">
        <span className="font-[var(--font-display)] text-lg font-semibold">
          {skill.name}
        </span>
        <span className="text-sm font-medium text-accent">{skill.level}%</span>
      </div>
      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-foreground/15">
        <div
          className="bar-fill h-full rounded-full bg-gradient-to-r from-primary to-accent"
          style={{ width: visible ? `${skill.level}%` : "0%" }}
        />
      </div>
    </div>
  );
}

export function SkillsSection() {
  return (
<section id="skills" className="mt-20 scroll-mt-28">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                Capabilities
              </p>
              <h2 className="mt-2 font-[var(--font-display)] text-3xl font-bold tracking-tight">
                Skills &amp; <span className="text-gradient">proficiency</span>
              </h2>
            </div>
            <span className="hidden text-sm text-muted-foreground sm:block">
              Measured across shipped projects
            </span>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((skill, i) => (
              <SkillCard key={skill.name} skill={skill} delay={i * 80} />
            ))}
          </div>
        </section>
  );
}
