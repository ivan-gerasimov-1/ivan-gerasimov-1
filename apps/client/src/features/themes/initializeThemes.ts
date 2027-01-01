import { unlock } from "../status/achievements.ts";
import { isShortcutBlocked } from "#app/utils/isShortcutBlocked.ts";
import { queryElement } from "#app/utils/queryElement.ts";
import { createThemes, THEME_KEY } from "./themes.ts";

function readSavedTheme(storage: Storage | undefined) {
	try {
		return storage?.getItem(THEME_KEY) ?? null;
	} catch {
		return null;
	}
}

export function initializeThemes(storage: Storage | undefined, isPrismUnlocked: boolean) {
	let dialog = queryElement("#themes", HTMLDialogElement);
	let savedTheme = readSavedTheme(storage);
	let themes = createThemes(savedTheme, isPrismUnlocked, (theme) => {
		if (dialog.open) {
			dialog.close();
		}

		document.body.dataset.theme = theme;
		try {
			storage?.setItem(THEME_KEY, theme);
		} catch {}
	});

	let choices = [...dialog.querySelectorAll<HTMLButtonElement>("[data-choice]")];

	function open() {
		let current = themes.current();
		let available = themes.available();
		for (let choice of choices) {
			choice.hidden = !available.some((name) => name === choice.dataset.choice);
			choice.setAttribute("aria-pressed", String(choice.dataset.choice === current));
		}
		dialog.showModal();
	}

	for (let choice of choices) {
		choice.onclick = () => {
			let theme = themes.available().find((name) => name === choice.dataset.choice);
			if (!theme || choice.hidden) {
				return;
			}

			themes.select(theme);
			unlock("theme");
			dialog.close();
		};
	}

	window.addEventListener("keydown", (event) => {
		if (!themes.canUndo() || event.code !== "KeyZ" || event.shiftKey) {
			return;
		}
		if (!event.ctrlKey && !event.metaKey) {
			return;
		}
		if (isShortcutBlocked()) {
			return;
		}

		event.preventDefault();
		themes.undo();
	});

	return { ...themes, open };
}
