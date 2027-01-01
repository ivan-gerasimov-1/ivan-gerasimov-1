import type { TResumeDetails, TSectionTitle } from "./types.ts";
import type { TPageMeta } from "#app/i18n/types.ts";

export const meta: TPageMeta = {
	description:
		"Ivan Gerasimov’s CV: product engineering experience at Fundraise Up, Connio and ARM, technical skills, education and contact details.",
	title: "Ivan Gerasimov | CV",
};

export const sectionTitle: TSectionTitle = {
	about: "About",
	languages: "Languages",
	employmentHistory: "Employment history",
	skills: "Skills",
	education: "Education",
	additionalActivities: "Additional activities",
};

export const content: TResumeDetails = {
	languages: [
		{
			name: "Russian",
			level: "Native",
		},
		{
			name: "English",
			level: "Professional working proficiency",
		},
	],

	additionalActivities: [
		{
			company: "SPB Frontend",
			position: "Meetup Organizer",
			years: "2019 — 2022",
			summary: `
				Organized more than 5 meetups for frontend developers as part
				of the SPB Frontend team. Each meetup attracted between
				100 and 200 participants
			`,
		},
	],

	education: [
		{
			institution: "Samara State Aerospace University, Applied Mathematics and Computer Science",
			years: "2009—2013",
		},
		{
			institution: "Samara State Aerospace Lyceum",
			years: "2007—2009",
		},
	],
};
