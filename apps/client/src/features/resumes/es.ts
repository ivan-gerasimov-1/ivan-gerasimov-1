import type { TResumeDetails, TSectionTitle } from "./types.ts";
import type { TPageMeta } from "#app/i18n/types.ts";

export const meta: TPageMeta = {
	description:
		"Currículum de Ivan Gerasimov: experiencia en ingeniería de producto en Fundraise Up, Connio y ARM, competencias técnicas, formación y datos de contacto.",
	title: "Ivan Gerasimov | CV",
};

export const sectionTitle: TSectionTitle = {
	about: "Sobre mí",
	languages: "Idiomas",
	employmentHistory: "Experiencia profesional",
	skills: "Competencias",
	education: "Formación",
	additionalActivities: "Otras actividades",
};

export const content: TResumeDetails = {
	languages: [
		{
			name: "Ruso",
			level: "Nativo",
		},
		{
			name: "Inglés",
			level: "Competencia profesional",
		},
	],

	additionalActivities: [
		{
			company: "SPB Frontend",
			position: "Organizador de encuentros",
			years: "2019 — 2022",
			summary: `Como miembro del equipo de SPB Frontend, organicé más de cinco encuentros para desarrolladores frontend, con entre 100 y 200 asistentes por encuentro`,
		},
	],

	education: [
		{
			institution:
				"Universidad Estatal Aeroespacial de Samara, Matemáticas Aplicadas e Informática",
			years: "2009—2013",
		},
		{
			institution: "Liceo Estatal Aeroespacial de Samara",
			years: "2007—2009",
		},
	],
};
