import type { TProfile } from "../profiles/types.ts";

export type TExperience = {
	company: string;
	position: string;
	years: string;
	summary: string;
	description?: string;
	additional?: string;
	achievements?: string[];
	skills?: string;
};

export type TCVContent = Pick<TProfile, "name" | "location" | "links" | "contacts" | "skills"> & {
	occupation: string;
	about: string;
	languages: {
		name: string;
		level?: string;
	}[];
	employmentHistory: (TExperience & { description: string })[];
	additionalActivities: Pick<TExperience, "company" | "position" | "years" | "summary">[];
	education: {
		institution: string;
		years: string;
	}[];
};

export type TSectionTitle = Record<
	"about" | "languages" | "employmentHistory" | "skills" | "education" | "additionalActivities",
	string
>;
