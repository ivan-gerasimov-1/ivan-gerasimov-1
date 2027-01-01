import type { TResumeDetails, TSectionTitle } from "./types.ts";
import type { TPageMeta } from "#app/i18n/types.ts";

export const meta: TPageMeta = {
	description:
		"Lebenslauf von Ivan Gerasimov: Erfahrung in der Produktentwicklung bei Fundraise Up, Connio und ARM, technische Kenntnisse, Ausbildung und Kontaktdaten.",
	title: "Ivan Gerasimov | Lebenslauf",
};

export const sectionTitle: TSectionTitle = {
	about: "Über mich",
	languages: "Sprachen",
	employmentHistory: "Berufserfahrung",
	skills: "Kenntnisse",
	education: "Ausbildung",
	additionalActivities: "Weiteres Engagement",
};

export const content: TResumeDetails = {
	languages: [
		{
			name: "Russisch",
			level: "Muttersprache",
		},
		{
			name: "Englisch",
			level: "Fließend im Berufsalltag",
		},
	],

	additionalActivities: [
		{
			company: "SPB Frontend",
			position: "Meetup-Organisator",
			years: "2019 — 2022",
			summary:
				"Im Team von SPB Frontend habe ich mehr als fünf Meetups für Frontend-Entwickler mit jeweils 100 bis 200 Teilnehmern organisiert.",
		},
	],

	education: [
		{
			institution:
				"Staatliche Universität für Luft- und Raumfahrt Samara, Angewandte Mathematik und Informatik",
			years: "2009—2013",
		},
		{
			institution: "Staatliches Lyzeum für Luft- und Raumfahrt Samara",
			years: "2007—2009",
		},
	],
};
