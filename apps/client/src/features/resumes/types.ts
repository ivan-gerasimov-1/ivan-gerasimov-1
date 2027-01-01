import type { TProfile } from "../profiles/types.ts";

export type TResumeExperience = {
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
	employmentHistory: (TResumeExperience & { description: string })[];
	additionalActivities: Pick<TResumeExperience, "company" | "position" | "years" | "summary">[];
	education: {
		institution: string;
		years: string;
	}[];
};

export type TResumeDetails = Pick<TCVContent, "languages" | "additionalActivities" | "education">;

export type TSectionTitle = Record<
	"about" | "languages" | "employmentHistory" | "skills" | "education" | "additionalActivities",
	string
>;
