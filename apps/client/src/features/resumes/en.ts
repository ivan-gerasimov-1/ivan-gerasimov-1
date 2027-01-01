import type { TCVContent, TSectionTitle } from "./types.ts";
import { content as profile } from "../profiles/en.ts";
import { experiences } from "../experiences/experiences.ts";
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

export const content: TCVContent = {
	name: profile.name,
	occupation: profile.role,
	about: profile.description,
	location: profile.location,
	links: profile.links,
	contacts: profile.contacts,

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

	skills: profile.skills,
	employmentHistory: experiences("en"),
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
