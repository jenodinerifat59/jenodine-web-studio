import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/portfolio";

export function DownloadCV() {
  const className = "glass-panel h-auto rounded-full px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-foreground/15";
  if (!profile.cvUrl) {
    return <Button variant="ghost" className={className} disabled title="CV not yet provided"><Download /> Download CV</Button>;
  }
  return <Button asChild variant="ghost" className={className}><a href={profile.cvUrl} download><Download /> Download CV</a></Button>;
}
