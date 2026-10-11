import { Link } from "@tanstack/react-router";
import type { MouseEvent } from "react";
import { profile } from "@/data/portfolio";
import { ThemeToggle } from "./ThemeToggle";

export function PortfolioHeader() {
  const goHome = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // On "/" there is nothing to navigate — scroll to top and clear any #anchor.
    // Elsewhere, let the Link do the navigation.
    if (window.location.pathname !== "/") return;
    e.preventDefault();
    if (window.location.hash) window.history.replaceState(null, "", "/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          to="/"
          onClick={goHome}
          aria-label={`${profile.name} — home`}
          className="flex items-center gap-3 rounded-xl outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
        >
          <div className="glass-panel grid size-10 place-items-center rounded-xl font-[var(--font-display)] text-sm font-bold tracking-tight">
            {profile.initials}
          </div>
          <span className="font-[var(--font-display)] text-sm font-semibold tracking-tight text-foreground/90">
            {profile.navigationName}
          </span>
        </Link>
        <div className="flex items-center gap-5">
          <div className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
            <a href="#work" className="transition hover:text-foreground">
              Work
            </a>
            <a href="#skills" className="transition hover:text-foreground">
              Skills
            </a>
            <a href="#about" className="transition hover:text-foreground">
              About
            </a>
            <a
              href="#contact"
              className="glass-panel rounded-full px-5 py-2 font-medium text-foreground transition hover:bg-foreground/15"
            >
              Hire me
            </a>
          </div>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
