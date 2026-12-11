import en from "./en";
import type { Lang } from "./profile";
import pt, { type Dictionary } from "./pt";

const dictionaries: Record<Lang, Dictionary> = { pt, en };

export function getDictionary(lang: Lang): Dictionary {
  return dictionaries[lang];
}

export const localePath: Record<Lang, string> = { pt: "/", en: "/en" };
export const htmlLang: Record<Lang, string> = { pt: "pt-BR", en: "en" };
export const ogLocale: Record<Lang, string> = { pt: "pt_BR", en: "en_US" };

export type { Dictionary };
export * from "./profile";
