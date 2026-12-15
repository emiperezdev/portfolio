import type { Locale } from "./config";
import { en } from "./en";
import { es } from "./es";
import type { Dictionary } from "./types";

export const dictionaries: Record<Locale, Dictionary> = { en, es };
