export type TProfile = {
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
	skills: string[];
};
