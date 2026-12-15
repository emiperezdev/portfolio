import { Download, Mail, Moon, Sun } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SpotlightCard } from "@/components/spotlight-card";
import { profile } from "@/data/content";
import { useTheme } from "@/hooks/use-theme";

export const Sidebar = () => {
  const { theme, toggle } = useTheme();

  return (
    <SpotlightCard className="gap-0 p-6 lg:sticky lg:top-6">
      <div className="mb-5 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1.5 text-xs font-semibold text-accent-foreground">
          <span className="relative flex size-2">
            <span className="ping-soft absolute inline-flex size-full rounded-full bg-primary" />
            <span className="relative inline-flex size-2 rounded-full bg-primary" />
          </span>
          Open to remote roles
        </span>
        <Button variant="outline" size="icon" onClick={toggle} aria-label="Toggle dark mode" className="rounded-full">
          {theme === "dark" ? <Sun /> : <Moon />}
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <div className="rounded-2xl bg-gradient-to-br from-primary to-sky-400 p-[2px]">
          <img src={profile.photo} alt={profile.name} className="size-[76px] rounded-[14px] object-cover" />
        </div>
        <div>
          <h1 className="text-2xl font-bold leading-tight tracking-tight">{profile.name}</h1>
          <p className="mt-1 font-semibold text-primary">{profile.role}</p>
          <p className="text-sm text-muted-foreground">{profile.location}</p>
        </div>
      </div>

      <dl className="my-6 text-sm">
        {profile.facts.map((f) => (
          <div key={f.label} className="flex justify-between gap-3 border-b py-2.5 last:border-b-0">
            <dt className="text-muted-foreground">{f.label}</dt>
            <dd className="text-right font-medium">
              {f.value}
              {f.sub && <span className="block text-xs font-normal text-muted-foreground">{f.sub}</span>}
            </dd>
          </div>
        ))}
      </dl>

      <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Core stack</p>
      <div className="flex flex-wrap gap-1.5">
        {profile.coreStack.map((s) => (
          <Badge key={s} className="bg-accent text-accent-foreground hover:bg-accent">{s}</Badge>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-2">
        <Button asChild size="lg" className="col-span-2">
          <a href={profile.cv} target="_blank" rel="noopener noreferrer"><Download /> Download CV (PDF)</a>
        </Button>
        <Button asChild variant="outline">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><FaLinkedin /> LinkedIn</a>
        </Button>
        <Button asChild variant="outline">
          <a href={profile.github} target="_blank" rel="noopener noreferrer"><FaGithub /> GitHub</a>
        </Button>
        <Button asChild variant="outline" className="col-span-2">
          <a href={`mailto:${profile.email}`}><Mail /> {profile.email}</a>
        </Button>
      </div>
    </SpotlightCard>
  );
};
