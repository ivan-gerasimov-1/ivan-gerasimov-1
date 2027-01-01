import { profileContacts } from "./contacts.ts";
import type { TProfile } from "./types.ts";
import type { TPageMeta } from "#app/i18n/types.ts";

export const meta: TPageMeta = {
	description:
		"Иван Герасимов, продуктовый инженер. Разрабатываю веб-приложения с поддержкой офлайн-работы на TypeScript, React и Node.js. Опыт, резюме и контакты.",
	title: "Иван Герасимов | Продуктовый инженер",
};

export const content: TProfile = {
	name: "Иван Герасимов",
	role: "Product Engineer",
	description: `
		<strong>Продуктовый инженер</strong> с <strong>10-летним опытом разработки
		</strong> веб-приложений на <strong>TypeScript</strong>, <strong>React
		</strong> и <strong>Node.js</strong>. Специализируюсь на архитектуре,
		сложной клиентской логике и local-first приложениях. Есть опыт управления
		командой, улучшения инженерных процессов и работы на стыке команд в крупных
		продуктовых командах.
	`,
	...profileContacts({
		linkedin: "Профиль LinkedIn",
		github: "Профиль GitHub",
		telegram: "Телеграм",
	}),
	cv: {
		link: "/ivan-gerasimov_cv_senior-product-engineer_ru.pdf",
		label: "Скачать резюме",
	},
	location: "Белград, Сербия",
	skills: [
		"JavaScript",
		"TypeScript",
		"React",
		"TanStack Query",
		"TanStack Router",
		"Zustand",
		"Redux",
		"Vue",
		"Vuex",
		"Node.js",
		"Express",
		"Fastify",
		"Hono",
		"Vite",
		"Webpack",
		"Vitest",
		"Jest",
		"Mocha",
		"Chai",
		"Sinon",
		"Docker",
		"git",
		"GitHub",
		"GitHub Actions",
		"GitLab",
		"GitLab CI",
		"Cloudflare",
		"Linux",
		"Hetzner",
		"MongoDB",
		"Clean Architecture",
		"Domain Driven Design",
		"Local-First",
		"Frontend",
		"Fullstack",
		"CI/CD",
		"AI Agents",
		"Claude",
		"Claude Code",
		"Codex",
	],
};
