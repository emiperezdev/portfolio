import type { Dictionary } from "./types";

export const es: Dictionary = {
  ui: {
    nav: { label: "Principal", projects: "Proyectos", experience: "Experiencia", skills: "Habilidades", openMenu: "Abrir menú", closeMenu: "Cerrar menú" },
    downloadCv: "Descargar CV",
    emailMe: "Escríbeme",
    toggleTheme: "Cambiar modo oscuro",
    switchLanguage: "Cambiar idioma",
    atAGlance: "De un vistazo",
    projects: {
      title: "Proyectos en producción",
      subtitle: "Productos que diseñé, construí y lancé por mi cuenta.",
      problem: "Problema",
      solution: "Solución",
      role: "Mi rol",
      visit: (host) => `Visitar ${host}`,
      open: (host) => `Abrir ${host}`,
      screenshotAlt: (name) => `Captura del sitio de ${name}`,
      stackLabel: (name) => `Stack de ${name}`,
    },
    experienceTitle: "Experiencia",
    skillsTitle: "Habilidades",
    contactTitle: "¿Buscas un ingeniero full stack?",
  },
  profile: {
    role: "Ingeniero Full Stack",
    city: "León, México",
    remote: "Remoto",
    heroTitle: "Construyo y lanzo productos completos con TypeScript, React, Node.js y Python.",
    lede: (years) =>
      `${years} años de experiencia profesional, incluyendo dashboards financieros en tiempo real para bancos y casas de bolsa. También construí, opero y vendo Promolu, un SaaS con clientes que pagan en Latinoamérica y Estados Unidos.`,
    openTo: "Disponible para roles remotos con empresas de EE. UU. y equipos nearshore.",
    facts: ({ years, stack, location }) => [
      { label: "Experiencia", value: `${years} años` },
      { label: "Enfoque", value: "Full stack" },
      { label: "Stack principal", value: stack.join(" · ") },
      { label: "Ubicación", value: location },
      { label: "Inglés", value: "C1" },
      { label: "Certificación", value: "AWS Cloud Practitioner" },
      { label: "Educación", value: "Ingeniería de Software", sub: "La Salle Bajío · 2021–2025" },
    ],
  },
  describeSite: ({ role, stack, city, openTo }) => `${role} (${stack.join(", ")}) en ${city}. ${openTo}`,
  projects: {
    promolu: {
      badge: "Clientes que pagan · LatAm y EE. UU.",
      description:
        "SaaS de tarjetas de lealtad digitales (sellos, puntos, membresías, cuponera) que viven en Apple Wallet y Google Wallet.",
      problem: "Los negocios necesitan que sus clientes regresen, y las tarjetas de papel se pierden y no pueden contactar a nadie.",
      solution:
        "Tarjetas en la wallet con notificaciones automáticas por geolocalización (200 m), cumpleaños e inactividad, además de promociones instantáneas.",
      role: "Creador y único desarrollador. Lo construí y lo desplegué, y lo vendo yo solo.",
    },
    zaperia: {
      badge: "En producción",
      description: "Sistema de ventas para zapaterías que venden por muestra, sin tener stock.",
      problem: "Las tiendas que venden por muestra no encajan con los POS ni con las herramientas de inventario genéricas.",
      solution: "Un sistema de ventas pensado para ese flujo, con Row-Level Security de PostgreSQL para aislar los datos.",
      role: "Creador y único desarrollador. Diseñé y construí todo el sistema.",
    },
    calzadomia: {
      badge: "Landing page",
      description:
        "Landing page B2B para un fabricante de calzado que vende al mayoreo a distribuidores y cadenas comerciales.",
      problem: "Un fabricante de calzado necesitaba una presencia web que le hablara a compradores mayoristas.",
      solution: "Una landing page que presenta la empresa, sus líneas de producto y las razones por las que los compradores la eligen.",
      role: "Creador y único desarrollador. Diseñé y construí el sitio.",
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
