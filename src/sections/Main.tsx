import { ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Reveal } from "@/components/motion";
import { SpotlightCard } from "@/components/spotlight-card";
import { profile, projects, skills, works, type Project } from "@/data/content";

const SectionTitle = ({ children }: { children: string }) => (
  <h2 className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">{children}</h2>
);

const ProjectCard = ({ p, index }: { p: Project; index: number }) => (
  <Reveal delay={index * 0.05}>
    <SpotlightCard className="gap-0 p-0">
      {/* TODO: replace this placeholder with a real screenshot: <img src={...} className="w-full" /> */}
      <div className="relative flex aspect-[21/8] items-center justify-center overflow-hidden border-b bg-gradient-to-br from-accent via-secondary to-accent text-center text-sm text-muted-foreground">
        <div className="absolute inset-0 opacity-60 [background:radial-gradient(circle_at_1px_1px,currentColor_1px,transparent_0)_0_0/18px_18px]" />
        <div className="relative rounded-xl border bg-background/80 px-5 py-3 backdrop-blur">
          Screenshot placeholder · <span className="font-semibold text-foreground">{p.name}</span>
        </div>
      </div>

      <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-3 px-6 pt-6 md:px-8">
        <div>
          <CardTitle className="text-3xl font-bold tracking-tight md:text-4xl">{p.name}</CardTitle>
          <p className="mt-2 max-w-prose text-muted-foreground">{p.description}</p>
        </div>
        <Badge className="bg-accent text-accent-foreground hover:bg-accent">{p.badge}</Badge>
      </CardHeader>

      <CardContent className="px-6 pb-6 md:px-8 md:pb-8">
        <div className="mt-2 grid gap-3 md:grid-cols-3">
          {[["Problem", p.problem], ["Solution", p.solution], ["My role", p.role]].map(([h, t]) => (
            <div key={h} className="rounded-xl border bg-background/60 p-4 text-sm">
              <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-widest text-primary">{h}</p>
              <p>{t}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 flex-1 flex-wrap gap-1.5">
            {p.stack.map((s) => <Badge key={s} variant="outline" className="font-normal">{s}</Badge>)}
          </div>
          <Button asChild>
            <a href={p.url} target="_blank" rel="noopener noreferrer">{p.label} <ArrowUpRight /></a>
          </Button>
        </div>
      </CardContent>
    </SpotlightCard>
  </Reveal>
);

export const Main = () => (
  <main className="grid min-w-0 gap-10">
    <Reveal>
      <section id="about">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">{profile.location}</p>
        <h2 className="mt-3 text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
          I build <span className="text-gradient">fintech dashboards</span> and SaaS products.
        </h2>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground md:text-xl">{profile.about}</p>
      </section>
    </Reveal>

    <section id="projects">
      <SectionTitle>Projects · shipped & live</SectionTitle>
      <div className="grid gap-6">
        {projects.map((p, i) => <ProjectCard key={p.name} p={p} index={i} />)}
      </div>
    </section>

    <section id="experience">
      <SectionTitle>Experience</SectionTitle>
      <div className="relative ml-2 border-l">
        {works.map((w, i) => (
          <Reveal key={w.company} delay={i * 0.05} className="relative pb-10 pl-7 last:pb-0">
            <span className="absolute -left-[5px] top-2 size-2.5 rounded-full bg-primary ring-4 ring-background" />
            <p className="text-sm text-muted-foreground">{w.date}</p>
            <h3 className="text-xl font-semibold">{w.title} · <span className="text-primary">{w.company}</span></h3>
            <p className="mt-1.5 max-w-2xl text-muted-foreground">{w.text}</p>
          </Reveal>
        ))}
      </div>
    </section>

    <section id="skills">
      <SectionTitle>Skills</SectionTitle>
      <Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {skills.map((s) => (
            <SpotlightCard key={s.group} className={`gap-3 p-5 ${s.group === "Cloud & Tools" ? "sm:col-span-2" : ""}`}>
              <h3 className="text-sm font-semibold">{s.group}</h3>
              <div className="flex flex-wrap gap-1.5">
                {s.items.map((i) => <Badge key={i} variant="secondary" className="font-normal">{i}</Badge>)}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </Reveal>
    </section>

    <section id="contact">
      <Reveal>
        <SpotlightCard className="items-start gap-5 bg-gradient-to-br from-accent/60 to-card p-8 md:p-10">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Let's build something together.</h2>
          <a href={`mailto:${profile.email}`} className="break-all text-lg font-semibold text-primary hover:underline md:text-xl">{profile.email}</a>
          <div className="flex flex-wrap gap-2">
            <Button asChild><a href={`mailto:${profile.email}`}><Mail /> Email me</a></Button>
            <Button asChild variant="outline"><a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><FaLinkedin /> LinkedIn</a></Button>
            <Button asChild variant="outline"><a href={profile.github} target="_blank" rel="noopener noreferrer"><FaGithub /> GitHub</a></Button>
          </div>
        </SpotlightCard>
      </Reveal>
    </section>

    <footer className="text-center text-sm text-muted-foreground">
      © {new Date().getFullYear()} {profile.name}
    </footer>
  </main>
);
