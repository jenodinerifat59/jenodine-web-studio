import { Link } from "@tanstack/react-router";
import { useState } from "react";
import type { MouseEvent } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "@/data/portfolio";
import { ThemeToggle } from "./ThemeToggle";

const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About" },
];

export function PortfolioHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  const goHome = (e: MouseEvent<HTMLAnchorElement>) => {
    // On "/" there is nothing to navigate — scroll to top and clear any #anchor.
    // Elsewhere, let the Link do the navigation.
    if (window.location.pathname !== "/") return;
    e.preventDefault();
    if (window.location.hash) window.history.replaceState(null, "", "/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-transparent">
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
        <div className="flex items-center gap-3 sm:gap-5">
          <div className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="transition hover:text-foreground">
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="glass-panel rounded-full px-5 py-2 font-medium text-foreground transition hover:bg-foreground/15"
            >
              Hire me
            </a>
          </div>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="glass-panel grid size-10 place-items-center rounded-xl text-foreground transition hover:bg-foreground/15 md:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {menuOpen && (
        <div className="px-6 pb-4 md:hidden">
          <div className="glass-panel flex flex-col gap-1 rounded-2xl p-3 text-sm text-muted-foreground">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="rounded-xl px-4 py-2.5 text-foreground/90 transition hover:bg-foreground/10"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={closeMenu}
              className="rounded-xl px-4 py-2.5 font-medium text-foreground transition hover:bg-foreground/10"
            >
              Hire me
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
