import type { TPageMeta, TLocale } from "#app/i18n/types.ts";

type TContent = {
	title: string;
	description: string;
	action: string;
	copyright: string;
};

const metaRu: TPageMeta = {
	description: "Страница, которую вы ищете, не найдена",
	title: "Иван Герасимов | Страница не найдена",
};

const metaEn: TPageMeta = {
	description: "The page you are looking for was not found",
	title: "Ivan Gerasimov | Page not found",
};

const contentRu: TContent = {
	title: "Страница не найдена",
	description: "Я потерявшийся компонент. Не могу найти родителя. Проводишь меня на главную?",
	action: "Вернуться на главную",
	copyright: `© Иван Герасимов, ${new Date().getFullYear()}`,
};

const contentEn: TContent = {
	title: "Page not found",
	description: "I'm a lost component. I can't find my parent. Can you take me home?",
	action: "Return home",
	copyright: `© Ivan Gerasimov, ${new Date().getFullYear()}`,
};

export const notFound = {
	ar: {
		meta: {
			description: "لم نعثر على الصفحة التي تبحث عنها.",
			title: "إيفان غيراسيموف | الصفحة غير موجودة",
		},
		content: {
			title: "الصفحة غير موجودة",
			description: "أنا مكوّن تائه، ولا أجد المكوّن الأب. هل تعيدني إلى الصفحة الرئيسية؟",
			action: "العودة إلى الرئيسية",
			copyright: `© إيفان غيراسيموف، ${new Date().getFullYear()}`,
		},
	},
	ja: {
		meta: {
			description: "お探しのページが見つかりませんでした。",
			title: "Ivan Gerasimov | ページが見つかりません",
		},
		content: {
			title: "ページが見つかりません",
			description:
				"ぼくは迷子のコンポーネント。親コンポーネントが見つからないんだ。ホームまで連れていってくれる？",
			action: "ホームに戻る",
			copyright: contentEn.copyright,
		},
	},
	es: {
		meta: {
			description: "No se ha encontrado la página que buscas.",
			title: "Ivan Gerasimov | Página no encontrada",
		},
		content: {
			title: "Página no encontrada",
			description: "Soy un componente y me he perdido. No encuentro a mi padre. ¿Me llevas a casa?",
			action: "Volver al inicio",
			copyright: `© Ivan Gerasimov, ${new Date().getFullYear()}`,
		},
	},
	de: {
		meta: {
			description: "Die gesuchte Seite wurde nicht gefunden.",
			title: "Ivan Gerasimov | Seite nicht gefunden",
		},
		content: {
			title: "Seite nicht gefunden",
			description:
				"Ich bin eine Komponente und habe mich verlaufen. Ich finde meine Elternkomponente nicht mehr. Bringst du mich nach Hause?",
			action: "Zurück zur Startseite",
			copyright: contentEn.copyright,
		},
	},
	fr: {
		meta: {
			description: "La page que tu cherches est introuvable.",
			title: "Ivan Gerasimov | Page introuvable",
		},
		content: {
			title: "Page introuvable",
			description:
				"Je suis un composant perdu. Je ne retrouve plus mon parent. Tu me ramènes à l’accueil ?",
			action: "Retour à l’accueil",
			copyright: contentEn.copyright,
		},
	},
	sr: {
		meta: {
			description: "Страница коју тражиш није пронађена",
			title: "Иван Герасимов | Страница није пронађена",
		},
		content: {
			title: "Страница није пронађена",
			description:
				"Ја сам изгубљена компонента. Не могу да нађем родитеља. Можеш ли да ме вратиш на почетну страницу?",
			action: "Назад на почетну",
			copyright: contentRu.copyright,
		},
	},
	en: { meta: metaEn, content: contentEn },
	ru: { meta: metaRu, content: contentRu },
} satisfies Record<TLocale, { meta: TPageMeta; content: TContent }>;
