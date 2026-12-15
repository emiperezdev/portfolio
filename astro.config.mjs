import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { DEFAULT_LOCALE, LOCALE_META, LOCALES } from "./src/i18n/config.ts";

export default defineConfig({
  site: "https://portfolio-two-henna-11.vercel.app",
  // English lives at "/", every other locale under "/<locale>/".
  i18n: { locales: [...LOCALES], defaultLocale: DEFAULT_LOCALE, routing: { prefixDefaultLocale: false } },
  integrations: [
    react(),
    sitemap({
      i18n: {
        defaultLocale: DEFAULT_LOCALE,
        locales: Object.fromEntries(LOCALES.map((l) => [l, LOCALE_META[l].sitemapTag])),
      },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
