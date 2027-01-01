export type TCommand = { id: string; label: string; keyword?: string };
export type TActions = {
	openThemes: () => void;
	toggleInspector: () => void;
	commands: { id: string; execute: () => void }[];
	reset: () => void;
};
