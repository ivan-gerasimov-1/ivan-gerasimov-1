import type { TLocale } from "../types.ts";

export const links = [
	{ id: "home", url: "/", label: { en: "Home", ru: "Главная", sr: "Почетна" } },
	{ id: "cv", url: "/cv", label: { en: "CV", ru: "Резюме", sr: "Биографија" } },
] as const satisfies readonly { id: string; url: string; label: Record<TLocale, string> }[];
