import { profile } from "@/data/portfolio";

export function PortfolioFooter() {
 return (
        <footer className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-foreground/10 pt-8 text-sm text-muted-foreground md:flex-row">
          <span>© 2026 {profile.name}</span>
          <div className="flex gap-6">
            <a href={profile.githubUrl} className="transition hover:text-foreground">
              GitHub
            </a>
            <a href={profile.linkedinUrl} className="transition hover:text-foreground">
              LinkedIn
            </a>
            <a href={`mailto:${profile.email}`} className="transition hover:text-foreground">
              Email
            </a>
          </div>
        </footer>
 );
}
