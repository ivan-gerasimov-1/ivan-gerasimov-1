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

export type TCVContent = {
	name: string;
	occupation: string;
	about: string;
	location: string;
	links: {
		url: string;
		title: string;
	}[];
	contacts: {
		label: string;
		contact: string;
		url: string;
	}[];
	languages: {
		name: string;
		level?: string;
	}[];
	skills: string[];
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
