import type { TResumeDetails, TSectionTitle } from "./types.ts";
import type { TPageMeta } from "#app/i18n/types.ts";

export const meta: TPageMeta = {
	description:
		"Биографија Ивана Герасимова: рад у компанијама Fundraise Up, Connio и ARM, техничке вештине, образовање и контакти.",
	title: "Иван Герасимов — Биографија",
};

export const sectionTitle: TSectionTitle = {
	about: "О мени",
	languages: "Језици",
	employmentHistory: "Радно искуство",
	skills: "Вештине",
	education: "Образовање",
	additionalActivities: "Додатне активности",
};

export const content: TResumeDetails = {
	languages: [
		{
			name: "Руски",
			level: "Матерњи језик",
		},
		{
			name: "Енглески",
			level: "Напредни ниво за пословну комуникацију",
		},
	],

	additionalActivities: [
		{
			company: "SPB Frontend",
			position: "Организатор сусрета",
			years: "2019 — 2022",
			summary:
				"Као члан тима SPB Frontend организовао сам више од пет сусрета за фронтенд програмере. Сваки је окупио између 100 и 200 учесника.",
		},
	],

	education: [
		{
			institution:
				"Државни ваздухопловно-космички универзитет у Самари, примењена математика и информатика",
			years: "2009—2013",
		},
		{
			institution: "Државни ваздухопловно-космички лицеј у Самари",
			years: "2007—2009",
		},
	],
};
