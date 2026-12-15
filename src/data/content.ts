import type { ImageMetadata } from "astro";
import type { Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import type { Dictionary, Fact, ProjectCopy } from "@/i18n/types";
import { identity, projectsBase, skillsBase, worksBase } from "./shared";

export interface Project extends ProjectCopy {
  name: string;
  image: ImageMetadata;
  stack: string[];
  url: string;
}

interface Work {
  date: string;
  title: string;
  company: string;
  text: string;
}

interface SkillGroup {
  group: string;
  items: string[];
}

/** Language-independent contact data (everything in `identity` except what feeds the copy). */
type Contact = Omit<typeof identity, "stack" | "yearsOfExperience">;

export interface Content {
  locale: Locale;
  ui: Dictionary["ui"];
  /** Page <title> and meta description. */
  site: { title: string; description: string };
  profile: Contact & {
    role: string;
    location: string;
    heroTitle: string;
    lede: string;
    openTo: string;
    facts: Fact[];
  };
  projects: Project[];
  works: Work[];
  skills: SkillGroup[];
}

/** Merges language-independent data with the dictionary for one locale. */
export function getContent(locale: Locale): Content {
  const d = dictionaries[locale];
  const { stack, yearsOfExperience, ...contact } = identity;
  const years = `${yearsOfExperience}+`; // "3+": at least three years
  const { role, city, remote, openTo } = d.profile;
  const location = `${city} (${remote})`;

  return {
    locale,
    ui: d.ui,
    site: {
      title: `${contact.name} — ${role}`,
      description: d.describeSite({ role, stack, city, openTo }),
    },
    profile: {
      ...contact,
      role,
      location,
      heroTitle: d.profile.heroTitle,
      lede: d.profile.lede(years),
      openTo,
      facts: d.profile.facts({ years, stack, location }),
    },
    projects: projectsBase.map(({ id, ...base }) => ({ ...base, ...d.projects[id] })),
    works: worksBase.map(({ id, company }) => ({ company, ...d.works[id] })),
    skills: skillsBase.map(({ id, items }) => ({ group: d.skills[id], items })),
  };
}
