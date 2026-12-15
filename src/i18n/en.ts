import type { Dictionary } from "./types";

export const en: Dictionary = {
  ui: {
    nav: { label: "Main", projects: "Projects", experience: "Experience", skills: "Skills", openMenu: "Open menu", closeMenu: "Close menu" },
    downloadCv: "Download CV",
    emailMe: "Email me",
    toggleTheme: "Toggle dark mode",
    switchLanguage: "Switch language",
    projects: {
      title: "Projects in production",
      subtitle: "Live projects I designed, built and shipped end to end.",
      problem: "Problem",
      solution: "Solution",
      role: "My role",
      stack: "Stack",
      caseStudy: "Case study",
      visit: (host) => `Visit ${host}`,
      open: (host) => `Open ${host}`,
      screenshotAlt: (name) => `${name} website screenshot`,
      stackLabel: (name) => `${name} tech stack`,
    },
    aboutTitle: "About",
    experienceTitle: "Experience",
    skillsTitle: "Skills",
    contactTitle: "Hiring a full stack engineer?",
  },
  profile: {
    role: "Full Stack Engineer",
    city: "León, Mexico",
    remote: "Remote",
    heroTitle: "I build full products.",
    heroStack: "TypeScript, React, Node.js & Python.",
    lede: (years) =>
      `${years} years of experience, from real-time financial dashboards for banks and brokers to Promolu, the SaaS I built and sell on my own.`,
    openTo: "Open to remote roles with US companies and nearshore teams.",
    about:
      "I own features end to end, from the database to the customer. That's how I built and run Promolu and Zaperia on my own.",
    credentials: {
      english: { label: "English", value: "C1" },
      certification: { label: "Certification", value: "AWS Certified Cloud Practitioner" },
      award: { label: "Award", value: "World Educational Robotics 2019", sub: "1st national · 3rd and 7th international" },
    },
  },
  describeSite: ({ role, stack, city, openTo }) => `${role} (${stack.join(", ")}) based in ${city}. ${openTo}`,
  projects: {
    promolu: {
      badge: "In production · paying customers",
      description:
        "SaaS for digital loyalty cards (stamps, points, memberships, coupons) in Apple Wallet and Google Wallet, used by businesses in LatAm and the US.",
      problem: "Businesses need to bring customers back, and paper cards get lost and can't reach anyone.",
      solution:
        "Wallet cards with automatic notifications by geolocation (200 m), birthday and inactivity, plus instant promotions.",
      role: "Creator and sole developer. I built and deployed it, and I sell it on my own.",
    },
    zaperia: {
      badge: "In production · real client",
      description: "Sales system for shoe stores that sell by sample, without holding stock.",
      problem: "Stores selling from samples don't fit generic POS or inventory tools.",
      solution: "A sales system built around that workflow, with PostgreSQL Row-Level Security for data isolation.",
      role: "Creator and sole developer. I designed and built the whole system.",
    },
    calzadomia: {
      badge: "In production · client project",
      description:
        "B2B landing page built for a client, a footwear manufacturer that sells wholesale.",
      problem: "A footwear manufacturer needed a web presence that speaks to wholesale buyers.",
      solution: "A landing page presenting the company, its product lines and the reasons buyers choose it.",
      role: "Sole developer. Commissioned by a client; I designed and built the site.",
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
