import type { ComponentType } from "react";
import { Database, Webhook } from "lucide-react";
import { FaAws } from "react-icons/fa";
import {
  SiCloudflare, SiCss, SiDjango, SiDocker, SiDrizzle, SiExpress, SiFastify, SiGit, SiGithub,
  SiHtml5, SiJavascript, SiNextdotjs, SiNodedotjs, SiPostgresql, SiPostman, SiPython, SiRailway,
  SiReact, SiShadcnui, SiStripe, SiTypescript,
} from "react-icons/si";

type Icon = ComponentType<{ className?: string }>;

/** Logo per skill, keyed by the exact name used in src/data/shared.ts. */
export const techIcons: Record<string, Icon> = {
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  Python: SiPython,
  SQL: Database,
  React: SiReact,
  "Next.js": SiNextdotjs,
  "shadcn/ui": SiShadcnui,
  HTML: SiHtml5,
  CSS: SiCss,
  "Node.js": SiNodedotjs,
  Express: SiExpress,
  Fastify: SiFastify,
  "Django REST Framework": SiDjango,
  "REST APIs": Webhook,
  Stripe: SiStripe,
  PostgreSQL: SiPostgresql,
  "Drizzle ORM": SiDrizzle,
  "AWS Serverless": FaAws,
  Cloudflare: SiCloudflare,
  Railway: SiRailway,
  Docker: SiDocker,
  Git: SiGit,
  GitHub: SiGithub,
  Postman: SiPostman,
};
