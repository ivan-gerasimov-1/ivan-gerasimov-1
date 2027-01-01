export type TTheme = (typeof ETheme)[keyof typeof ETheme];

export const ETheme = {
	Midnight: "Midnight",
	Graphite: "Graphite",
	Aurora: "Aurora",
	Ember: "Ember",
	Paper: "Paper",
	Terminal: "Terminal",
	Prism: "Prism",
} as const;
