export type TMainContent = {
	name: string;
	role: string;
	description: string;
	email: {
		to: string;
		label: string;
	};
	cv: {
		link: string;
		label: string;
	};
	socialLinks: {
		linkedin: {
			link: string;
			label: string;
		};
		github: {
			link: string;
			label: string;
		};
	};
	companies: {
		id: (typeof ECompany)[keyof typeof ECompany];
		name: string;
		years: string;
	}[];
};

export const ECompany = {
	fundraiseUp: "fundraiseUp",
	connio: "connio",
	arm: "arm",
	efResearch: "efResearch",
	postcardAndTag: "postcardAndTag",
} as const;
