/** Shared by the pre-paint inline script (via define:vars) and the toggle button. */
export const THEME_KEY = "theme";
export const THEME_DARK = "dark";
export const THEME_LIGHT = "light";
/** Class on <html> that Tailwind's `dark:` variant keys off (see @custom-variant in index.css). */
export const DARK_CLASS = THEME_DARK;
/** Set on <html> once JS runs, so reveal animations never hide content without JS. */
export const JS_CLASS = "js";
