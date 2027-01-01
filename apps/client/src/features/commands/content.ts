import type { TLocale } from "#app/i18n/types.ts";

export const labelsByLocale = {
	en: {
		commands: "Commands",
		search: "Find a command…",
		viewJson: "View as JSON",
		production: "Enable production mode",
		developerMode: "Developer mode",
		noMatches: "No matches",
		copyFailed: "Copy failed",
	},
	ar: {
		commands: "الأوامر",
		search: "ابحث عن أمر…",
		viewJson: "عرض بصيغة JSON",
		production: "تفعيل وضع الإنتاج",
		developerMode: "وضع المطوّر",
		noMatches: "لا توجد نتائج مطابقة",
		copyFailed: "تعذّر النسخ",
	},
	ja: {
		commands: "コマンド",
		search: "コマンドを検索…",
		viewJson: "JSONで表示",
		production: "本番モードに切り替える",
		developerMode: "開発者モード",
		noMatches: "該当するコマンドがありません",
		copyFailed: "コピーできませんでした",
	},
	es: {
		commands: "Comandos",
		search: "Buscar un comando…",
		viewJson: "Ver en JSON",
		production: "Activar el modo de producción",
		developerMode: "Modo de desarrollador",
		noMatches: "Sin resultados",
		copyFailed: "No se ha podido copiar",
	},
	de: {
		commands: "Befehle",
		search: "Befehl suchen…",
		viewJson: "Als JSON anzeigen",
		production: "Produktionsmodus aktivieren",
		developerMode: "Entwicklermodus",
		noMatches: "Keine Treffer",
		copyFailed: "Kopieren fehlgeschlagen",
	},
	fr: {
		commands: "Commandes",
		search: "Rechercher une commande…",
		viewJson: "Afficher au format JSON",
		production: "Activer le mode production",
		developerMode: "Mode développeur",
		noMatches: "Aucun résultat",
		copyFailed: "Échec de la copie",
	},
	sr: {
		commands: "Команде",
		search: "Пронађи команду…",
		viewJson: "Прикажи као JSON",
		production: "Укључи продукциони режим",
		developerMode: "Режим за програмере",
		noMatches: "Нема резултата",
		copyFailed: "Копирање није успело",
	},
	ru: {
		commands: "Команды",
		search: "Найти команду…",
		viewJson: "Посмотреть JSON",
		production: "Обычный режим",
		developerMode: "Режим разработчика",
		noMatches: "Ничего не найдено",
		copyFailed: "Не удалось скопировать",
	},
} satisfies Record<
	TLocale,
	Record<
		| "commands"
		| "search"
		| "viewJson"
		| "production"
		| "developerMode"
		| "noMatches"
		| "copyFailed",
		string
	>
>;
