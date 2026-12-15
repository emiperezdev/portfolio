export type ProjectId = "promolu" | "zaperia" | "calzadomia";
export type WorkId = "cbqa" | "financial-solutions" | "imprenta-abc";
export type CredentialId = "english" | "certification" | "award";
/** Everything shown as a key fact in About: the credentials plus the years of experience. */
export type FactId = "experience" | CredentialId;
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
    projects: {
      title: string;
      subtitle: string;
      problem: string;
      solution: string;
      role: string;
      stack: string;
      caseStudy: string;
      visit: (host: string) => string;
      open: (host: string) => string;
      screenshotAlt: (name: string) => string;
      stackLabel: (name: string) => string;
    };
    aboutTitle: string;
    experienceTitle: string;
    skillsTitle: string;
    contactTitle: string;
  };
  profile: {
    role: string;
    city: string;
    remote: string;
    heroTitle: string;
    heroStack: string;
    /** `years` arrives pre-formatted (e.g. "3+") so every place that shows it stays consistent. */
    lede: (years: string) => string;
    openTo: string;
    /** Years arrive pre-formatted (e.g. "3+") so every place that shows them stays consistent. */
    experience: { label: string; value: (years: string) => string };
    credentials: Record<CredentialId, Fact>;
  };
  describeSite: (v: { role: string; stack: string[]; city: string; openTo: string }) => string;
  projects: Record<ProjectId, ProjectCopy>;
  works: Record<WorkId, WorkCopy>;
  skills: Record<SkillId, string>;
}
