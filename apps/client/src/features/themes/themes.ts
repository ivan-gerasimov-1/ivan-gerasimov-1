import { ETheme, type TTheme } from "./types.ts";

export const THEMES = Object.values(ETheme);
export const THEME_KEY = "appearance";

export function createThemes(
	saved: string | null,
	isPrismUnlocked: boolean,
	apply: (theme: TTheme) => void,
) {
	let current = available().find((name) => name === saved) ?? ETheme.Midnight;
	let previous: TTheme | undefined;
	apply(current);
	return {
		available,
		current: () => current,
		select,
		selectByName,
		undo,
		canUndo: () => previous !== undefined,
		unlockPrism,
		reset,
	};

	function available() {
		return THEMES.filter((name) => name !== ETheme.Prism || isPrismUnlocked);
	}

	function unlockPrism() {
		isPrismUnlocked = true;
	}

	function selectByName(name?: string) {
		let options = available();
		let requested = name?.toLowerCase();
		let option = options.find((item) => item.toLowerCase() === requested);
		if (!option) {
			return options;
		}

		select(option);
		return option;
	}

	function select(name: TTheme) {
		if (!available().includes(name) || name === current) {
			return;
		}

		previous = current;
		current = name;
		apply(name);
	}

	function undo() {
		if (!previous) {
			return;
		}

		current = previous;
		previous = undefined;
		apply(current);
	}

	function reset() {
		select(ETheme.Midnight);
	}
}
