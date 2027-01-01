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
	en: { meta: metaEn, content: contentEn },
	ru: { meta: metaRu, content: contentRu },
} satisfies Record<TLocale, { meta: TPageMeta; content: TContent }>;
