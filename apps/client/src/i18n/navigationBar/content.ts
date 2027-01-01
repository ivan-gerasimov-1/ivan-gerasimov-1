import type { TLocale } from "../types.ts";

export const languageLabels = {
	de: { title: "Sprache auswählen", search: "Sprache suchen…" },
	en: { title: "Choose language", search: "Find a language…" },
	ru: { title: "Выбрать язык", search: "Найти язык…" },
	sr: { title: "Изабери језик", search: "Пронађи језик…" },
} satisfies Record<TLocale, { title: string; search: string }>;

export const links = [
	{ id: "home", url: "/", label: { en: "Home", de: "Startseite", ru: "Главная", sr: "Почетна" } },
	{ id: "cv", url: "/cv", label: { en: "CV", de: "Lebenslauf", ru: "Резюме", sr: "Биографија" } },
] as const satisfies readonly { id: string; url: string; label: Record<TLocale, string> }[];
