import type { Dictionary } from "./types";

export const en: Dictionary = {
  ui: {
    nav: { label: "Main", projects: "Projects", experience: "Experience", skills: "Skills", openMenu: "Open menu", closeMenu: "Close menu" },
    downloadCv: "Download CV",
    emailMe: "Email me",
    toggleTheme: "Toggle dark mode",
    switchLanguage: "Switch language",
    atAGlance: "At a glance",
    projects: {
      title: "Projects in production",
      subtitle: "Products I designed, built and launched myself.",
      problem: "Problem",
      solution: "Solution",
      role: "My role",
      visit: (host) => `Visit ${host}`,
      open: (host) => `Open ${host}`,
      screenshotAlt: (name) => `${name} website screenshot`,
      stackLabel: (name) => `${name} tech stack`,
    },
    experienceTitle: "Experience",
    skillsTitle: "Skills",
    contactTitle: "Hiring a full stack engineer?",
  },
  profile: {
    role: "Full Stack Engineer",
    city: "León, Mexico",
    remote: "Remote",
    heroTitle: "I build and ship full products with TypeScript, React, Node.js and Python.",
    lede: (years) =>
      `${years} years of professional experience, including real-time financial dashboards for banks and brokerage firms. I also built, run and sell Promolu, a SaaS with paying customers in Latin America and the US.`,
    openTo: "Open to remote roles with US companies and nearshore teams.",
    facts: ({ years, stack, location }) => [
      { label: "Experience", value: `${years} years` },
      { label: "Focus", value: "Full stack" },
      { label: "Core stack", value: stack.join(" · ") },
      { label: "Location", value: location },
      { label: "English", value: "C1" },
      { label: "Certification", value: "AWS Cloud Practitioner" },
      { label: "Education", value: "B.S. Software Engineering", sub: "La Salle Bajío · 2021–2025" },
    ],
  },
  describeSite: ({ role, stack, city, openTo }) => `${role} (${stack.join(", ")}) based in ${city}. ${openTo}`,
  projects: {
    promolu: {
      badge: "Paying customers · LatAm & US",
      description:
        "SaaS for digital loyalty cards (stamps, points, memberships, coupons) that live in Apple Wallet and Google Wallet.",
      problem: "Businesses need to bring customers back, and paper cards get lost and can't reach anyone.",
      solution:
        "Wallet cards with automatic notifications by geolocation (200 m), birthday and inactivity, plus instant promotions.",
      role: "Creator and sole developer. I built and deployed it, and I sell it on my own.",
    },
    zaperia: {
      badge: "In production",
      description: "Sales system for shoe stores that sell by sample, without holding stock.",
      problem: "Stores selling from samples don't fit generic POS or inventory tools.",
      solution: "A sales system built around that workflow, with PostgreSQL Row-Level Security for data isolation.",
      role: "Creator and sole developer. I designed and built the whole system.",
    },
    calzadomia: {
      badge: "Landing page",
      description:
        "B2B landing page for a footwear manufacturer that sells wholesale to distributors and retail chains.",
      problem: "A footwear manufacturer needed a web presence that speaks to wholesale buyers.",
      solution: "A landing page presenting the company, its product lines and the reasons buyers choose it.",
      role: "Creator and sole developer. I designed and built the site.",
    },
  },
  works: {
    cbqa: {
      date: "Sep 2024 – Present",
      title: "Full Stack Developer",
      text: "Web and mobile apps in TypeScript, React and Node.js (Fastify, Express) on AWS Serverless. Android in-app purchases with Google services. Complex SQL stored procedures.",
    },
    "financial-solutions": {
      date: "Feb 2024 – Sep 2024",
      title: "Full Stack Developer",
      text: "Real-time financial dashboards for banks and brokers. Python (Django REST Framework) backend, React frontend, SQL, Docker, AWS.",
    },
    "imprenta-abc": {
      date: "Jan – Mar 2023",
      title: "Freelance",
      text: "Inventory and sales-control system that reduced losses and material theft.",
    },
  },
  skills: {
    languages: "Languages",
    frontend: "Frontend",
    backend: "Backend",
    data: "Data",
    cloud: "Cloud & Tools",
  },
};
