import { describe, expect, test } from "bun:test";
import { LANGUAGE_KEY, THEME_KEY, readPreference, resolveLanguage, resolveTheme, savePreference } from "./preferences.ts";

describe("portfolio display preferences", () => {
  test("supports French and English independently of the browser language", () => {
    expect(resolveLanguage("fr", "en-US")).toBe("fr");
    expect(resolveLanguage("en", "fr-FR")).toBe("en");
    expect(resolveLanguage(null, "fr-MG")).toBe("fr");
    expect(resolveLanguage("de", "en-GB")).toBe("en");
  });
  test("supports light and dark themes with the existing dark default", () => {
    expect(resolveTheme("light")).toBe("light");
    expect(resolveTheme("dark")).toBe("dark");
    expect(resolveTheme(null)).toBe("dark");
  });
  test("keeps language and theme preferences separate and readable", () => {
    const values = new Map();
    globalThis.localStorage = { getItem: (key) => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) };
    savePreference(LANGUAGE_KEY, "fr");
    savePreference(THEME_KEY, "light");
    expect(readPreference(LANGUAGE_KEY)).toBe("fr");
    expect(readPreference(THEME_KEY)).toBe("light");
    delete globalThis.localStorage;
  });
  test("does not fail when visitor storage is unavailable", () => {
    globalThis.localStorage = { getItem: () => { throw new Error("blocked"); }, setItem: () => { throw new Error("blocked"); } };
    expect(readPreference(LANGUAGE_KEY)).toBe(null);
    expect(() => savePreference(LANGUAGE_KEY, "fr")).not.toThrow();
    delete globalThis.localStorage;
  });
});