import type { TLocale } from "../types.ts";

export const links = [
	{ id: "home", url: "/", label: { en: "Home", ru: "Главная" } },
	{ id: "cv", url: "/cv", label: { en: "CV", ru: "Резюме" } },
] as const satisfies readonly { id: string; url: string; label: Record<TLocale, string> }[];
