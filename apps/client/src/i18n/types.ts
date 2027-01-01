export type TLocale = (typeof ELocale)[keyof typeof ELocale];

export type TPageMeta = {
	description: string;
	title: string;
};

export const ELocale = {
	English: "en",
	Russian: "ru",
} as const;
