import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import ui from "./ui.json";
import projects from "./projects.json";
import { LANGUAGE_KEY, readPreference, resolveLanguage, savePreference, type Language } from "./preferences";

const translations: Record<string, Record<Language, string>> = { ...ui, ...projects };
export function translate(text: string, language: Language): string {
  return translations[text]?.[language] ?? text;
}

const LanguageContext = createContext<{
  language: Language;
  setLanguage: (language: Language) => void;
  t: (text: string) => string;
} | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => resolveLanguage(readPreference(LANGUAGE_KEY), navigator.language));
  useEffect(() => {
    const fontLink = document.createElement("link");
    fontLink.rel = "stylesheet";
    fontLink.href = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap";
    document.head.appendChild(fontLink);
    return () => fontLink.remove();
  }, []);
  useEffect(() => {
    document.documentElement.lang = language;
    savePreference(LANGUAGE_KEY, language);
    const description = language === "fr"
      ? "Découvrez le portfolio, les projets et le parcours d’Arnaud RAKOTONIRINA."
      : "Explore Arnaud RAKOTONIRINA’s portfolio, projects, and background.";
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
  }, [language]);
  return <LanguageContext.Provider value={{ language, setLanguage, t: (text) => translate(text, language) }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage requires LanguageProvider");
  return context;
}