export type TCompanyId = (typeof ECompany)[keyof typeof ECompany];

export type TJobDescriptions = Record<
	TCompanyId,
	{
		country: string;
		position: string;
		summary: string;
		description: string;
		additional?: string;
		achievements?: string[];
		skills?: string;
	}
>;

export const ECompany = {
	fundraiseUp: "fundraiseUp",
	connio: "connio",
	arm: "arm",
	efResearch: "efResearch",
	postcardAndTag: "postcardAndTag",
} as const;
