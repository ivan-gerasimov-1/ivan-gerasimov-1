import type { TLocale } from "./types.ts";

export const ui = {
	en: {
		close: "Close",
		copyEmail: "Copy email",
		changelog: "Changelog",
		appearance: "Appearance",
		copied: "Copied ✓",
		copyManually: "Please copy manually",
		achievement: "Achievement",
		offline: "You're offline. This site still works. That's my thing.",
		dependencies: "Dependencies",
	},
	ar: {
		close: "إغلاق",
		copyEmail: "نسخ عنوان البريد الإلكتروني",
		changelog: "سجل التغييرات",
		appearance: "المظهر",
		copied: "تم النسخ ✓",
		copyManually: "يرجى النسخ يدويًا",
		achievement: "إنجاز",
		offline: "انقطع الاتصال بالإنترنت، لكن الموقع لا يزال يعمل. هذا اختصاصي!",
		dependencies: "الاعتماديات",
	},
	ja: {
		close: "閉じる",
		copyEmail: "メールアドレスをコピー",
		changelog: "変更履歴",
		appearance: "外観",
		copied: "コピーしました ✓",
		copyManually: "手動でコピーしてください",
		achievement: "実績",
		offline: "オフラインです。でも、このサイトは動きます。こういうのが得意なんです。",
		dependencies: "依存パッケージ",
	},
	es: {
		close: "Cerrar",
		copyEmail: "Copiar correo electrónico",
		changelog: "Historial de cambios",
		appearance: "Apariencia",
		copied: "Copiado ✓",
		copyManually: "Cópialo a mano",
		achievement: "Logro",
		offline: "No tienes conexión. Esta web sigue funcionando. Es mi especialidad.",
		dependencies: "Dependencias",
	},
	de: {
		close: "Schließen",
		copyEmail: "E-Mail-Adresse kopieren",
		changelog: "Änderungsprotokoll",
		appearance: "Darstellung",
		copied: "Kopiert ✓",
		copyManually: "Bitte von Hand kopieren",
		achievement: "Erfolg",
		offline: "Du bist offline. Die Seite funktioniert trotzdem. Genau das ist mein Ding.",
		dependencies: "Abhängigkeiten",
	},
	fr: {
		close: "Fermer",
		copyEmail: "Copier l’adresse e-mail",
		changelog: "Historique des modifications",
		appearance: "Apparence",
		copied: "Adresse copiée ✓",
		copyManually: "Copie l’adresse manuellement",
		achievement: "Succès",
		offline: "Tu es hors ligne. Le site fonctionne quand même. C’est ma spécialité.",
		dependencies: "Dépendances",
	},
	sr: {
		close: "Затвори",
		copyEmail: "Копирај имејл адресу",
		changelog: "Историја измена",
		appearance: "Изглед",
		copied: "Копирано ✓",
		copyManually: "Копирај адресу ручно",
		achievement: "Достигнуће",
		offline: "Нема интернета. Сајт и даље ради. То ми је специјалност.",
		dependencies: "Зависности",
	},
	ru: {
		close: "Закрыть",
		copyEmail: "Скопировать почту",
		changelog: "История изменений",
		appearance: "Оформление",
		copied: "Скопировано ✓",
		copyManually: "Скопируй адрес вручную",
		achievement: "Достижение",
		offline: "Нет сети. Сайт доступен офлайн. Это моя специальность.",
		dependencies: "Зависимости",
	},
} satisfies Record<
	TLocale,
	Record<
		| "close"
		| "copyEmail"
		| "changelog"
		| "appearance"
		| "copied"
		| "copyManually"
		| "achievement"
		| "offline"
		| "dependencies",
		string
	>
>;
