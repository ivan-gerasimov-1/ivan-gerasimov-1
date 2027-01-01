import type { TResumeDetails, TSectionTitle } from "./types.ts";
import type { TPageMeta } from "#app/i18n/types.ts";

export const meta: TPageMeta = {
	description:
		"CV d’Ivan Gerasimov : expérience en ingénierie produit chez Fundraise Up, Connio et ARM, compétences techniques, formation et coordonnées.",
	title: "Ivan Gerasimov | CV",
};

export const sectionTitle: TSectionTitle = {
	about: "Profil",
	languages: "Langues",
	employmentHistory: "Expérience professionnelle",
	skills: "Compétences",
	education: "Formation",
	additionalActivities: "Autres activités",
};

export const content: TResumeDetails = {
	languages: [
		{
			name: "Russe",
			level: "Langue maternelle",
		},
		{
			name: "Anglais",
			level: "Niveau professionnel",
		},
	],

	additionalActivities: [
		{
			company: "SPB Frontend",
			position: "Organisateur de rencontres",
			years: "2019 — 2022",
			summary: `Avec l’équipe de SPB Frontend, j’ai organisé plus de cinq rencontres entre développeurs front-end. Chacune a réuni entre 100 et 200 participants.`,
		},
	],

	education: [
		{
			institution:
				"Université d’État d’aérospatiale de Samara, mathématiques appliquées et informatique",
			years: "2009—2013",
		},
		{
			institution: "Lycée d’État d’aérospatiale de Samara",
			years: "2007—2009",
		},
	],
};
