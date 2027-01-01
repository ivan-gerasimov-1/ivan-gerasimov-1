import { unlock } from "../status/achievements.ts";
import { isShortcutBlocked } from "#app/utils/isShortcutBlocked.ts";
import { queryElement } from "#app/utils/queryElement.ts";
import { readPreference, savePreference } from "#app/utils/preferences.ts";
import type { TTheme } from "./types.ts";
import { createThemes, THEME_KEY } from "./themes.ts";

export function initializeThemes(storage: Storage | undefined, isPrismUnlocked: boolean) {
	let dialog = queryElement("#themes", HTMLDialogElement);
	let savedTheme = readPreference(storage, THEME_KEY);
	let themes = createThemes(savedTheme, isPrismUnlocked, applyTheme);
	let choices = dialog.querySelectorAll<HTMLButtonElement>("[data-choice]");

	function applyTheme(theme: TTheme) {
		if (dialog.open) {
			dialog.close();
		}

		document.body.dataset.theme = theme;
		savePreference(storage, THEME_KEY, theme);
	}

	function themeFor(choice: HTMLButtonElement, available: TTheme[]) {
		return available.find((name) => name === choice.dataset.choice);
	}

	function open() {
		let current = themes.current();
		let available = themes.available();
		for (let choice of choices) {
			choice.hidden = !themeFor(choice, available);
			choice.setAttribute("aria-pressed", String(choice.dataset.choice === current));
		}
		dialog.showModal();
	}

	for (let choice of choices) {
		choice.onclick = () => {
			let theme = themeFor(choice, themes.available());
			if (!theme || choice.hidden) {
				return;
			}

			themes.select(theme);
			unlock("theme");
			dialog.close();
		};
	}

	window.addEventListener("keydown", (event) => {
		let isUndo = event.code === "KeyZ" && !event.shiftKey && (event.ctrlKey || event.metaKey);
		if (!isUndo || !themes.canUndo() || isShortcutBlocked()) {
			return;
		}

		event.preventDefault();
		themes.undo();
	});

	return { ...themes, open };
}
