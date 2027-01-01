import type { TLocale } from "../types.ts";

export const languageLabels = {
	de: { title: "Sprache auswählen", search: "Sprache suchen…" },
	en: { title: "Choose language", search: "Find a language…" },
	es: { title: "Elegir idioma", search: "Buscar un idioma…" },
	fr: { title: "Choisir une langue", search: "Rechercher une langue…" },
	ja: { title: "言語を選択", search: "言語を検索…" },
	ru: { title: "Выбрать язык", search: "Найти язык…" },
	ar: { title: "اختر اللغة", search: "ابحث عن لغة…" },
	sr: { title: "Изабери језик", search: "Пронађи језик…" },
} satisfies Record<TLocale, { title: string; search: string }>;

export const links = [
	{
		id: "home",
		url: "/",
		label: {
			ar: "الرئيسية",
			en: "Home",
			de: "Startseite",
			es: "Inicio",
			fr: "Accueil",
			ja: "ホーム",
			ru: "Главная",
			sr: "Почетна",
		},
	},
	{
		id: "cv",
		url: "/cv",
		label: {
			ar: "السيرة الذاتية",
			en: "CV",
			de: "Lebenslauf",
			es: "CV",
			fr: "CV",
			ja: "職務経歴書",
			ru: "Резюме",
			sr: "Биографија",
		},
	},
] as const satisfies readonly { id: string; url: string; label: Record<TLocale, string> }[];
