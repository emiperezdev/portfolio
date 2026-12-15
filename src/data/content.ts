import cv from "../assets/Emiliano_Perez_Murillo_CV.pdf";
import photo from "../assets/emiliano.jpg";

export const profile = {
  name: "Emiliano Pérez Murillo",
  role: "Full Stack Engineer",
  location: "León, Mexico (Remote)",
  email: "emiperez.dev@gmail.com",
  linkedin: "https://www.linkedin.com/in/emiliano-perez-247985219/",
  github: "https://github.com/emiperezdev",
  cv,
  photo,
  coreStack: ["TypeScript", "React", "Node.js", "Python", "AWS"],
  facts: [
    { label: "Experience", value: "3 years" },
    { label: "Domain", value: "Fintech · SaaS" },
    { label: "Certification", value: "AWS Cloud Practitioner" },
    { label: "Education", value: "B.S. Software Eng.", sub: "La Salle Bajío · 2021–2025" },
    { label: "English", value: "C1" },
  ],
  about:
    "Full stack engineer with experience in fintech, building real-time dashboards for banks and brokerage firms. Also the founder of a SaaS that I built, run and sell on my own.",
};

export interface Project {
  name: string;
  badge: string;
  description: string;
  problem: string;
  solution: string;
  role: string;
  stack: string[];
  url: string;
  label: string;
}

export const projects: Project[] = [
  {
    name: "Promolu",
    badge: "Paying customers · LatAm & US",
    description:
      "SaaS for digital loyalty cards (stamps, points, memberships, coupons) that live in Apple Wallet and Google Wallet.",
    problem:
      "Businesses need to bring customers back, and paper cards get lost and can't reach anyone.",
    solution:
      "Wallet cards with automatic notifications by geolocation (200 m), birthday and inactivity, plus instant promotions.",
    role: "Creator and sole developer. I built and deployed it, and I sell it on my own.",
    stack: ["TypeScript", "Next.js", "React", "Fastify", "PostgreSQL", "Drizzle ORM", "Stripe", "Apple Wallet", "Google Wallet", "Cloudflare", "Railway"],
    url: "https://promolu.com",
    label: "promolu.com",
  },
  {
    name: "Zaperia",
    badge: "In production",
    description: "Sales system for shoe stores that sell by sample, without holding stock.",
    problem: "Stores selling from samples don't fit generic POS or inventory tools.",
    solution:
      "A sales system built around that workflow, with PostgreSQL Row-Level Security for data isolation.",
    role: "Creator and sole developer. I designed and built the whole system.",
    stack: ["TypeScript", "Next.js", "React", "Fastify", "PostgreSQL + RLS", "Drizzle ORM", "Cloudflare", "Railway"],
    url: "https://zaperia.com",
    label: "zaperia.com",
  },
  {
    name: "Calzado Mía",
    badge: "Landing page",
    description:
      "B2B landing page for a footwear manufacturer that sells wholesale to distributors and retail chains.",
    problem:
      "A footwear manufacturer needed a web presence that speaks to wholesale buyers.",
    solution:
      "A landing page presenting the company, its product lines and the reasons buyers choose it.",
    role: "Creator and sole developer. I designed and built the site.",
    stack: ["Astro", "shadcn/ui", "Cloudflare"],
    url: "https://calzadomia.com",
    label: "calzadomia.com",
  },
];

export const works = [
  {
    date: "Sep 2024 – Present",
    title: "Full Stack Developer",
    company: "CBQA",
    text: "Web and mobile apps in TypeScript, React and Node.js (Fastify, Express) on AWS Serverless. Android in-app purchases with Google services. Complex SQL stored procedures.",
  },
  {
    date: "Feb 2024 – Sep 2024",
    title: "Full Stack Developer",
    company: "Financial Solutions",
    text: "Real-time financial dashboards for banks and brokers. Python (Django REST Framework) backend, React frontend, SQL, Docker, AWS.",
  },
  {
    date: "Jan – Mar 2023",
    title: "Freelance",
    company: "Imprenta ABC",
    text: "Inventory and sales-control system that reduced losses and material theft.",
  },
];

export const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "SQL"] },
  { group: "Frontend", items: ["React", "Next.js", "shadcn/ui", "HTML", "CSS"] },
  { group: "Backend", items: ["Node.js", "Express", "Fastify", "Django REST Framework", "REST APIs", "Stripe"] },
  { group: "Data", items: ["PostgreSQL", "Drizzle ORM"] },
  { group: "Cloud & Tools", items: ["AWS Serverless", "Cloudflare", "Railway", "Docker", "Git", "GitHub", "Postman"] },
];
