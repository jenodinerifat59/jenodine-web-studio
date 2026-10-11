import { createFileRoute } from "@tanstack/react-router";
import { PortfolioHeader } from "@/components/portfolio/PortfolioHeader";
import { ProfileSection } from "@/components/portfolio/ProfileSection";
import { SkillsSection } from "@/components/portfolio/SkillsSection";
import { ProjectsSection } from "@/components/portfolio/ProjectsSection";
import { AboutSection } from "@/components/portfolio/AboutSection";
import { ContactSection } from "@/components/portfolio/ContactSection";
import { PortfolioFooter } from "@/components/portfolio/PortfolioFooter";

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

function Portfolio() {
  return (
    <div className="canvas-gradient relative min-h-screen w-full overflow-hidden font-[var(--font-body)] text-foreground">
      {/* Ambient gradient glows */}
      <div
        className="animate-drift pointer-events-none absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full blur-3xl"
        style={{ backgroundColor: "var(--glow-1)" }}
      />
      <div
        className="animate-drift pointer-events-none absolute top-40 right-[-120px] h-[460px] w-[460px] rounded-full blur-3xl"
        style={{ backgroundColor: "var(--glow-2)", animationDelay: "-6s" }}
      />
      <div
        className="animate-drift pointer-events-none absolute bottom-[-160px] left-1/3 h-[380px] w-[380px] rounded-full blur-3xl"
        style={{ backgroundColor: "var(--glow-3)", animationDelay: "-11s" }}
      />

      <div className="relative mx-auto max-w-6xl px-6 py-8">

        <PortfolioHeader />
        <ProfileSection />
        <SkillsSection />
        <ProjectsSection />
        <AboutSection />
        <ContactSection />
        <PortfolioFooter />
      </div>
    </div>
  );
}
