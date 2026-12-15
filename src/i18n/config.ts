/** Single source of truth for locales; also read by astro.config.mjs. */
export const LOCALES = ["en", "es"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_META: Record<Locale, { label: string; ogLocale: string; sitemapTag: string }> = {
  en: { label: "English", ogLocale: "en_US", sitemapTag: "en-US" },
  es: { label: "Español", ogLocale: "es_MX", sitemapTag: "es-MX" },
};
