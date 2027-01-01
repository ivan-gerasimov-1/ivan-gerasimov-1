import type { TLocale } from "#app/i18n/types.ts";

export const labelsByLocale = {
	en: {
		surprise: "Surprise me",
		lucky: "I'm feeling lucky",
		disableCss: "Disable CSS",
		restore: "Restore",
		prismUnlocked: " ✦ Prism theme unlocked!",
	},
	ar: {
		surprise: "فاجئني",
		lucky: "ضربة حظ",
		disableCss: "تعطيل CSS",
		restore: "استعادة",
		prismUnlocked: " ✦ أصبح مظهر Prism متاحًا!",
	},
	ja: {
		surprise: "びっくりさせて",
		lucky: "運試し",
		disableCss: "CSSを無効にする",
		restore: "元に戻す",
		prismUnlocked: " ✦ Prismテーマが使えるようになりました！",
	},
	es: {
		surprise: "Sorpréndeme",
		lucky: "Voy a tener suerte",
		disableCss: "Desactivar CSS",
		restore: "Restaurar",
		prismUnlocked: " ✦ ¡Tema Prisma desbloqueado!",
	},
	de: {
		surprise: "Überrasch mich",
		lucky: "Auf gut Glück",
		disableCss: "CSS deaktivieren",
		restore: "Wiederherstellen",
		prismUnlocked: " ✦ Prism-Design freigeschaltet!",
	},
	fr: {
		surprise: "Surprends-moi",
		lucky: "J’ai de la chance",
		disableCss: "Désactiver le CSS",
		restore: "Rétablir",
		prismUnlocked: " ✦ Thème Prism débloqué !",
	},
	sr: {
		surprise: "Изненади ме",
		lucky: "Осећам да имам среће",
		disableCss: "Искључи CSS",
		restore: "Врати",
		prismUnlocked: " ✦ Тема Prism је откључана!",
	},
	ru: {
		surprise: "Удиви меня",
		lucky: "Мне повезёт",
		disableCss: "Отключить CSS",
		restore: "Вернуться",
		prismUnlocked: " ✦ Открыта тема Prism!",
	},
} satisfies Record<
	TLocale,
	Record<"surprise" | "lucky" | "disableCss" | "restore" | "prismUnlocked", string>
>;
