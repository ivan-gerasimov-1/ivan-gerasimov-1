import { ETheme, type TTheme } from "./types.ts";

export const THEMES = Object.values(ETheme);
export const THEME_KEY = "appearance";

export function createThemes(
	saved: string | null,
	unlocked: boolean,
	apply: (theme: TTheme) => void,
) {
	let current = available().find((name) => name === saved) ?? ETheme.Midnight;
	let previous: TTheme | undefined;
	apply(current);
	return {
		available,
		current: () => current,
		select,
		undo,
		canUndo: () => previous !== undefined,
		unlockPrism,
		reset,
	};

	function available() {
		return THEMES.filter((name) => name !== ETheme.Prism || unlocked);
	}

	function unlockPrism() {
		unlocked = true;
	}

	function select(name: TTheme) {
		if (!available().includes(name) || name === current) return;
		previous = current;
		current = name;
		apply(name);
	}

	function undo() {
		if (!previous) return;
		current = previous;
		previous = undefined;
		apply(current);
	}

	function reset() {
		select(ETheme.Midnight);
	}
}
