import type { Dictionary } from "./types";

export const es: Dictionary = {
  ui: {
    nav: { label: "Principal", projects: "Proyectos", experience: "Experiencia", skills: "Habilidades", openMenu: "Abrir menú", closeMenu: "Cerrar menú" },
    downloadCv: "Descargar CV",
    emailMe: "Escríbeme",
    toggleTheme: "Cambiar modo oscuro",
    switchLanguage: "Cambiar idioma",
    projects: {
      title: "Proyectos en producción",
      subtitle: "Proyectos en vivo que diseñé, construí y lancé de principio a fin.",
      problem: "Problema",
      solution: "Solución",
      role: "Mi rol",
      stack: "Stack",
      caseStudy: "Caso de estudio",
      visit: (host) => `Visitar ${host}`,
      open: (host) => `Abrir ${host}`,
      screenshotAlt: (name) => `Captura del sitio de ${name}`,
      stackLabel: (name) => `Stack de ${name}`,
    },
    aboutTitle: "Sobre mí",
    experienceTitle: "Experiencia",
    skillsTitle: "Habilidades",
    contactTitle: "¿Buscas un ingeniero full stack?",
  },
  profile: {
    role: "Ingeniero Full Stack",
    city: "León, México",
    remote: "Remoto",
    heroTitle: "Construyo productos completos.",
    heroStack: "TypeScript, React, Node.js y Python.",
    lede: (years) =>
      `${years} años de experiencia, desde dashboards financieros en tiempo real para bancos y casas de bolsa hasta Promolu, el SaaS que construí y vendo yo solo.`,
    openTo: "Disponible para roles remotos con empresas de EE. UU. y equipos nearshore.",
    about:
      "Me hago cargo de cada función de principio a fin, de la base de datos al cliente. Así construí y opero Promolu y Zaperia yo solo.",
    credentials: {
      english: { label: "Inglés", value: "C1" },
      certification: { label: "Certificación", value: "AWS Certified Cloud Practitioner" },
      award: { label: "Reconocimiento", value: "World Educational Robotics 2019", sub: "1.º nacional · 3.º y 7.º internacional" },
    },
  },
  describeSite: ({ role, stack, city, openTo }) => `${role} (${stack.join(", ")}) en ${city}. ${openTo}`,
  projects: {
    promolu: {
      badge: "En producción · clientes que pagan",
      description:
        "SaaS de tarjetas de lealtad digitales (sellos, puntos, membresías, cuponera) en Apple Wallet y Google Wallet, usado por negocios en LatAm y EE. UU.",
      problem: "Los negocios necesitan que sus clientes regresen, y las tarjetas de papel se pierden y no pueden contactar a nadie.",
      solution:
        "Tarjetas en la wallet con notificaciones automáticas por geolocalización (200 m), cumpleaños e inactividad, además de promociones instantáneas.",
      role: "Creador y único desarrollador. Lo construí y lo desplegué, y lo vendo yo solo.",
    },
    zaperia: {
      badge: "En producción · cliente real",
      description: "Sistema de ventas para zapaterías que venden por muestra, sin tener stock.",
      problem: "Las tiendas que venden por muestra no encajan con los POS ni con las herramientas de inventario genéricas.",
      solution: "Un sistema de ventas pensado para ese flujo, con Row-Level Security de PostgreSQL para aislar los datos.",
      role: "Creador y único desarrollador. Diseñé y construí todo el sistema.",
    },
    calzadomia: {
      badge: "En producción · proyecto de cliente",
      description:
        "Landing page B2B hecha para un cliente, un fabricante de calzado que vende al mayoreo.",
      problem: "Un fabricante de calzado necesitaba una presencia web que le hablara a compradores mayoristas.",
      solution: "Una landing page que presenta la empresa, sus líneas de producto y las razones por las que los compradores la eligen.",
      role: "Único desarrollador. Encargo de un cliente: diseñé y construí el sitio.",
    },
  },
  works: {
    cbqa: {
      date: "Sep 2024 – Presente",
      title: "Desarrollador Full Stack",
      text: "Aplicaciones web y móviles en TypeScript, React y Node.js (Fastify, Express) sobre AWS Serverless. Compras dentro de la app en Android con servicios de Google. Stored procedures SQL complejos.",
    },
    "financial-solutions": {
      date: "Feb 2024 – Sep 2024",
      title: "Desarrollador Full Stack",
      text: "Dashboards financieros en tiempo real para bancos y casas de bolsa. Backend en Python (Django REST Framework), frontend en React, SQL, Docker y AWS.",
    },
    "imprenta-abc": {
      date: "Ene – Mar 2023",
      title: "Freelance",
      text: "Sistema de inventario y control de ventas que redujo pérdidas y robo de material.",
    },
  },
  skills: {
    languages: "Lenguajes",
    frontend: "Frontend",
    backend: "Backend",
    data: "Datos",
    cloud: "Nube y herramientas",
  },
};
