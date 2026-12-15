export type ProjectId = "promolu" | "zaperia" | "calzadomia";
export type WorkId = "cbqa" | "financial-solutions" | "imprenta-abc";
export type SkillId = "languages" | "frontend" | "backend" | "data" | "cloud";

export interface Fact {
  label: string;
  value: string;
  sub?: string;
}

export interface ProjectCopy {
  badge: string;
  description: string;
  problem: string;
  solution: string;
  role: string;
}

interface WorkCopy {
  date: string;
  title: string;
  text: string;
}

/** Everything that is translated. Non-translatable data (URLs, stacks, images) lives in src/data/shared.ts. */
export interface Dictionary {
  ui: {
    nav: { label: string; projects: string; experience: string; skills: string; openMenu: string; closeMenu: string };
    downloadCv: string;
    emailMe: string;
    toggleTheme: string;
    switchLanguage: string;
    atAGlance: string;
    projects: {
      title: string;
      subtitle: string;
      problem: string;
      solution: string;
      role: string;
      visit: (host: string) => string;
      open: (host: string) => string;
      screenshotAlt: (name: string) => string;
      stackLabel: (name: string) => string;
    };
    experienceTitle: string;
    skillsTitle: string;
    contactTitle: string;
  };
  profile: {
    role: string;
    city: string;
    remote: string;
    heroTitle: string;
    /** `years` arrives pre-formatted (e.g. "3+") so every place that shows it stays consistent. */
    lede: (years: string) => string;
    openTo: string;
    facts: (v: { years: string; stack: string[]; location: string }) => Fact[];
  };
  describeSite: (v: { role: string; stack: string[]; city: string; openTo: string }) => string;
  projects: Record<ProjectId, ProjectCopy>;
  works: Record<WorkId, WorkCopy>;
  skills: Record<SkillId, string>;
}
