import type { ImageMetadata } from "astro";
import type { CredentialId, ProjectId, SkillId, WorkId } from "@/i18n/types";
import photo from "../assets/emiliano.jpg";
import calzadomiaDesktop from "../assets/projects/calzadomia-desktop.jpg";
import calzadomiaMobile from "../assets/projects/calzadomia-mobile.jpg";
import promoluDesktop from "../assets/projects/promolu-desktop.jpg";
import promoluMobile from "../assets/projects/promolu-mobile.jpg";
import zaperiaDesktop from "../assets/projects/zaperia-desktop.jpg";
import zaperiaMobile from "../assets/projects/zaperia-mobile.jpg";

/** Language-independent data. Anything a visitor reads in prose lives in src/i18n. */

/** Credentials that link out to their source. */
export const credentialLinks: Partial<Record<CredentialId, string>> = {
  award: "https://www.wermexico.com/wer2019",
};

export const identity = {
  name: "Emiliano Pérez Murillo",
  email: "emiperez.dev@gmail.com",
  linkedin: "https://www.linkedin.com/in/emiliano-perez-247985219/",
  github: "https://github.com/emiperezdev",
  cv: "/Emiliano_Perez_Murillo_CV.pdf",
  photo,
  yearsOfExperience: 3,
  credentialLinks,
  stack: ["TypeScript", "React", "Node.js", "Python", "AWS"],
};

interface Shots {
  desktop: ImageMetadata;
  mobile: ImageMetadata;
}

export const projectsBase: { id: ProjectId; name: string; shots: Shots; brand: string; stack: string[]; url: string }[] = [
  {
    id: "promolu",
    name: "Promolu",
    shots: { desktop: promoluDesktop, mobile: promoluMobile },
    /** Tints the card background behind the screenshots. */
    brand: "#7c3aed",
    stack: ["TypeScript", "Next.js", "React", "Fastify", "PostgreSQL", "Drizzle ORM", "Stripe", "Apple Wallet", "Google Wallet", "Cloudflare", "Railway"],
    url: "https://promolu.com",
  },
  {
    id: "zaperia",
    name: "Zaperia",
    shots: { desktop: zaperiaDesktop, mobile: zaperiaMobile },
    /** Tints the card background behind the screenshots. */
    brand: "#2f8de0",
    stack: ["TypeScript", "Next.js", "React", "Fastify", "PostgreSQL + RLS", "Drizzle ORM", "Cloudflare", "Railway"],
    url: "https://zaperia.com",
  },
  {
    id: "calzadomia",
    name: "Calzado Mía",
    shots: { desktop: calzadomiaDesktop, mobile: calzadomiaMobile },
    /** Tints the card background behind the screenshots. */
    brand: "#e11d5a",
    stack: ["Astro", "shadcn/ui", "Cloudflare"],
    url: "https://calzadomia.com",
  },
];

export const worksBase: { id: WorkId; company: string; current?: boolean }[] = [
  { id: "cbqa", company: "CBQA", current: true },
  { id: "financial-solutions", company: "Financial Solutions" },
  { id: "imprenta-abc", company: "Imprenta ABC" },
];

export const skillsBase: { id: SkillId; items: string[] }[] = [
  { id: "languages", items: ["TypeScript", "JavaScript", "Python", "SQL"] },
  { id: "frontend", items: ["React", "Next.js", "shadcn/ui", "HTML", "CSS"] },
  { id: "backend", items: ["Node.js", "Express", "Fastify", "Django REST Framework", "REST APIs", "Stripe"] },
  { id: "data", items: ["PostgreSQL", "Drizzle ORM"] },
  { id: "cloud", items: ["AWS Serverless", "Cloudflare", "Railway", "Docker", "Git", "GitHub", "Postman"] },
];
