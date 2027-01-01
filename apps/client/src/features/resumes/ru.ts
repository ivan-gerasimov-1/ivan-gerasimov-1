import type { TResumeDetails, TSectionTitle } from "./types.ts";
import type { TPageMeta } from "#app/i18n/types.ts";

export const meta: TPageMeta = {
	description:
		"Резюме Ивана Герасимова, продуктового инженера. Опыт работы в Fundraise Up, Connio и ARM, технические навыки, образование и контакты.",
	title: "Иван Герасимов | Резюме",
};

export const sectionTitle: TSectionTitle = {
	about: "Обо мне",
	languages: "Языки",
	employmentHistory: "Опыт работы",
	skills: "Навыки",
	education: "Образование",
	additionalActivities: "Дополнительная активность",
};

export const content: TResumeDetails = {
	languages: [
		{
			name: "Русский",
		},
		{
			name: "Английский",
		},
	],

	additionalActivities: [
		{
			company: "SPB Frontend, Россия",
			position: "Организатор",
			years: "2019 — 2022",
			summary: `
				Организовал более 5 митапов для фронтенд-разработчиков в составе
				команды SPB Frontend. Каждый митап собирал от 100 до 200 участников.
			`,
		},
	],

	education: [
		{
			institution: `
				Самарский Государственный Аэрокосмический Университет,
				Прикладная математикаи информатика
			`,
			years: "2009—2013",
		},
		{
			institution: "Самарский Государственный Аэрокосмический Лицей",
			years: "2007—2009",
		},
	],
};
