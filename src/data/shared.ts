import type { ImageMetadata } from "astro";
import type { ProjectId, SkillId, WorkId } from "@/i18n/types";
import photo from "../assets/emiliano.jpg";
import calzadomiaShot from "../assets/projects/calzadomia.png";
import promoluShot from "../assets/projects/promolu.png";
import zaperiaShot from "../assets/projects/zaperia.png";

/** Language-independent data. Anything a visitor reads in prose lives in src/i18n. */
export const identity = {
  name: "Emiliano Pérez Murillo",
  shortName: "Emiliano Pérez",
  email: "emiperez.dev@gmail.com",
  linkedin: "https://www.linkedin.com/in/emiliano-perez-247985219/",
  github: "https://github.com/emiperezdev",
  cv: "/Emiliano_Perez_Murillo_CV.pdf",
  photo,
  yearsOfExperience: 3,
  stack: ["TypeScript", "React", "Node.js", "Python", "AWS"],
};

export const projectsBase: { id: ProjectId; name: string; image: ImageMetadata; stack: string[]; url: string }[] = [
  {
    id: "promolu",
    name: "Promolu",
    image: promoluShot,
    stack: ["TypeScript", "Next.js", "React", "Fastify", "PostgreSQL", "Drizzle ORM", "Stripe", "Apple Wallet", "Google Wallet", "Cloudflare", "Railway"],
    url: "https://promolu.com",
  },
  {
    id: "zaperia",
    name: "Zaperia",
    image: zaperiaShot,
    stack: ["TypeScript", "Next.js", "React", "Fastify", "PostgreSQL + RLS", "Drizzle ORM", "Cloudflare", "Railway"],
    url: "https://zaperia.com",
  },
  {
    id: "calzadomia",
    name: "Calzado Mía",
    image: calzadomiaShot,
    stack: ["Astro", "shadcn/ui", "Cloudflare"],
    url: "https://calzadomia.com",
  },
];

export const worksBase: { id: WorkId; company: string }[] = [
  { id: "cbqa", company: "CBQA" },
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
