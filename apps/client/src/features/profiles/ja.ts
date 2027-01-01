import { profileContacts } from "./contacts.ts";
import type { TProfile } from "./types.ts";
import type { TPageMeta } from "#app/i18n/types.ts";

export const meta: TPageMeta = {
	description:
		"TypeScript、React、Node.jsを使い、オフラインでも動くWebアプリを開発するプロダクトエンジニア、Ivan Gerasimovの職歴、プロジェクト、連絡先をご紹介します。",
	title: "Ivan Gerasimov | プロダクトエンジニア",
};

export const content: TProfile = {
	name: "Ivan Gerasimov",
	role: "プロダクトエンジニア",
	description: `オフラインでも使えるWebアプリを開発しています。業務の仕組みをドメインモデルで表現し、事業の方向性が変わっても柔軟に対応できるように設計します。フィンテック、IoT、非営利団体向けサービス、法人向けサービスの各分野で、スタートアップでの開発に<strong>10年</strong>携わってきました。主に使うのは<strong>TypeScript</strong>、<strong>React</strong>、<strong>Node.js</strong>。技術面でチームを率いるのも、一人で開発からリリースまで手がけるのも得意です。`,
	...profileContacts({
		linkedin: "LinkedInプロフィール",
		github: "GitHubプロフィール",
		telegram: "Telegram",
	}),
	cv: {
		link: "/ivan-gerasimov_product-engineer_cv.pdf",
		label: "職務経歴書をダウンロード（英語版PDF）",
	},
	location: "セルビア・ベオグラード",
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
