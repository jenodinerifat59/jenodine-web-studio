import { profile } from "@/data/portfolio";
import { ThemeToggle } from "./ThemeToggle";

export function PortfolioHeader() {
 return (
<nav className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="glass-panel grid size-10 place-items-center rounded-xl font-[var(--font-display)] text-sm font-bold tracking-tight">
              {profile.initials}
            </div>
            <span className="font-[var(--font-display)] text-sm font-semibold tracking-tight text-foreground/90">
              {profile.navigationName}
            </span>
          </div>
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
 );
}
