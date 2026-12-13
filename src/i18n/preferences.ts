export type Language = "fr" | "en";
export type Theme = "light" | "dark";
export const LANGUAGE_KEY = "portfolio-language";
export const THEME_KEY = "portfolio-theme";
export function resolveLanguage(value: string | null, browserLanguage = "en"): Language {
  return value === "fr" || value === "en" ? value : browserLanguage.toLowerCase().startsWith("fr") ? "fr" : "en";
}
export function resolveTheme(value: string | null): Theme {
  return value === "light" ? "light" : "dark";
}
export function readPreference(key: string): string | null {
  try { return localStorage.getItem(key); } catch { return null; }
}
export function savePreference(key: string, value: string) {
  try { localStorage.setItem(key, value); } catch { /* Preferences still work without storage. */ }
}
