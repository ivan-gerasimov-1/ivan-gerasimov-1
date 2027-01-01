export const SECRETS = ["matrix", "css", "fact"] as const;
export type TSecret = (typeof SECRETS)[number];
export const EGG_ACTIONS = ["surprise", "fact", "css", "matrix"] as const satisfies readonly (
	| TSecret
	| "surprise"
)[];
export type TEggAction = (typeof EGG_ACTIONS)[number];
export const MATRIX_KEYWORD = "matrix";
