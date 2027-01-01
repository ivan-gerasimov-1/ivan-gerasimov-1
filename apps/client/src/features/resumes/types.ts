export type TResumeProfile = {
	name: string;
	role: string;
	description: string;
	location: string;
	links: { url: string; title: string }[];
	contacts: { label: string; contact: string; url: string }[];
	skills: string[];
};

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

export type TCVContent = Omit<TResumeProfile, "role" | "description"> & {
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
