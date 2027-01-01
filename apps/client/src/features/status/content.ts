import type { TLocale } from "#app/i18n/types.ts";
import type { Badge } from "./achievements.ts";
import type { build } from "./build.ts";

export const statusContent = {
	en: {
		fields: {
			version: "version",
			framework: "framework",
			analytics: "analytics",
			languages: "languages",
			secrets: "secrets",
		},
		hints: {
			status: "Open status",
			cv: "Visit the CV",
			changelog: "Read the changelog",
			mom: "Try Mom Mode",
			inspect: "Enable developer mode",
			theme: "Pick a theme",
			offline: "Visit offline",
			eggs: "Find every surprise",
			terminal: "Try curl gerasimov.dev",
		},
		coffee: "Unlock code for ",
		title: "Site status",
		home: "Home",
		network: "Browser network",
		achievements: "Achievements",
		progress: "Progress stays in this browser.",
		code: "Code",
		secret: "Secret code",
		unlock: "Unlock",
		failure: "Try again",
	},
	de: {
		fields: {
			version: "Version",
			framework: "Framework",
			analytics: "Webanalyse",
			languages: "Sprachen",
			secrets: "Geheimnisse",
		},
		hints: {
			status: "Status öffnen",
			cv: "Lebenslauf ansehen",
			changelog: "Änderungsprotokoll lesen",
			mom: "Mama-Modus ausprobieren",
			inspect: "Entwicklermodus aktivieren",
			theme: "Design auswählen",
			offline: "Website offline aufrufen",
			eggs: "Alle Überraschungen finden",
			terminal: "curl gerasimov.dev ausprobieren",
		},
		coffee: "Freischaltcode für ",
		title: "Website-Status",
		home: "Startseite",
		network: "Netzwerkverbindung des Browsers",
		achievements: "Erfolge",
		progress: "Dein Fortschritt wird nur in diesem Browser gespeichert.",
		code: "Code",
		secret: "Geheimcode",
		unlock: "Freischalten",
		failure: "Noch mal versuchen",
	},
	fr: {
		fields: {
			version: "version",
			framework: "framework",
			analytics: "mesure d’audience",
			languages: "langues",
			secrets: "secrets",
		},
		hints: {
			status: "Consulter l’état du site",
			cv: "Consulter le CV",
			changelog: "Lire l’historique des modifications",
			mom: "Essayer le mode Maman",
			inspect: "Activer le mode développeur",
			theme: "Choisir un thème",
			offline: "Consulter le site hors ligne",
			eggs: "Trouver toutes les surprises",
			terminal: "Essayer curl gerasimov.dev",
		},
		coffee: "Code de déblocage pour ",
		title: "État du site",
		home: "Accueil",
		network: "Connexion réseau du navigateur",
		achievements: "Succès",
		progress: "Ta progression est enregistrée uniquement dans ce navigateur.",
		code: "Code",
		secret: "Code secret",
		unlock: "Débloquer",
		failure: "Réessayer",
	},
	sr: {
		fields: {
			version: "верзија",
			framework: "радни оквир",
			analytics: "аналитика",
			languages: "језици",
			secrets: "тајне",
		},
		hints: {
			status: "Отвори статус",
			cv: "Погледај биографију",
			changelog: "Прочитај историју измена",
			mom: "Испробај режим за маму",
			inspect: "Укључи режим за програмере",
			theme: "Изабери тему",
			offline: "Посети сајт без интернета",
			eggs: "Пронађи сва изненађења",
			terminal: "Пробај curl gerasimov.dev",
		},
		coffee: "Код за откључавање: ",
		title: "Статус сајта",
		home: "Почетна",
		network: "Мрежа прегледача",
		achievements: "Достигнућа",
		progress: "Напредак се чува само у овом прегледачу.",
		code: "Код",
		secret: "Тајни код",
		unlock: "Откључај",
		failure: "Покушај поново",
	},
	ru: {
		fields: {
			version: "Версия",
			framework: "Фреймворк",
			analytics: "Аналитика",
			languages: "Языки",
			secrets: "Пасхалки",
		},
		hints: {
			status: "Открыть статус",
			cv: "Открыть резюме",
			changelog: "Заглянуть в историю изменений",
			mom: "Включить режим для мамы",
			inspect: "Включить режим разработчика",
			theme: "Выбрать тему",
			offline: "Открыть сайт без сети",
			eggs: "Найти все пасхалки",
			terminal: "Попробовать curl gerasimov.dev",
		},
		coffee: "Код для коллекции на ",
		title: "Статус сайта",
		home: "На главную",
		network: "Сеть браузера",
		achievements: "Достижения",
		progress: "Прогресс хранится только в этом браузере.",
		code: "Код",
		secret: "Секретный код",
		unlock: "Проверить",
		failure: "Не тот код",
	},
} satisfies Record<
	TLocale,
	{ fields: Record<keyof typeof build, string>; hints: Record<Badge, string> } & Record<
		| "title"
		| "achievements"
		| "home"
		| "network"
		| "progress"
		| "code"
		| "secret"
		| "unlock"
		| "failure"
		| "coffee",
		string
	>
>;
