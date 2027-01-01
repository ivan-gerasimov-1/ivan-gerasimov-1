import type { TPageMeta } from "#app/i18n/types.ts";

type TContent = {
	title: string;
	description: string;
	action: {
		text: string;
		link: string;
	};
	copyright: string;
};

export const metaRu: TPageMeta = {
	description: "Страница, которую вы ищете, не найдена",
	title: "Иван Герасимов | Страница не найдена",
};

export const metaEn: TPageMeta = {
	description: "The page you are looking for was not found",
	title: "Ivan Gerasimov | Page not found",
};

export const contentRu: TContent = {
	title: "Страница не найдена",
	description: "Я потерявшийся компонент. Не могу найти родителя. Проводишь меня на главную?",
	action: {
		text: "Вернуться на главную",
		link: "/",
	},
	copyright: `© Иван Герасимов, ${new Date().getFullYear()}`,
};

export const contentEn: TContent = {
	title: "Page not found",
	description: "I'm a lost component. I can't find my parent. Can you take me home?",
	action: {
		text: "Return home",
		link: "/",
	},
	copyright: `© Ivan Gerasimov, ${new Date().getFullYear()}`,
};
