import { queryElement } from "#app/utils/queryElement.ts";

import { initializePalette } from "./initializePalette.ts";
import type { TCommandHandler } from "./types.ts";

function bindCommands(
	palette: HTMLDialogElement,
	actions: HTMLElement[],
	commands: TCommandHandler[],
) {
	for (let button of actions) {
		let command = commands.find(({ id }) => id === button.dataset.action);
		if (!command) {
			continue;
		}

		button.onclick = () => {
			palette.close();
			command.execute();
		};
	}
}

export function initializeCommands(commands: TCommandHandler[]) {
	let launcher = queryElement("#launcher", HTMLButtonElement);
	let palette = queryElement("#commands", HTMLDialogElement);
	let { actions, status } = initializePalette(launcher, palette);
	let copy = queryElement("[data-copy]", HTMLButtonElement, palette);
	let { success = "", failure = "" } = status.dataset;

	if (!/Mac|iPhone|iPad/.test(navigator.platform)) {
		launcher.textContent = "Ctrl K";
	}

	window.addEventListener("keydown", (event) => {
		if ((event.metaKey || event.ctrlKey) && event.code === "KeyK") {
			event.preventDefault();
			togglePalette();
		}
	});

	// Keyboard navigation
	function togglePalette() {
		if (palette.open) {
			palette.close();
			return;
		}

		if (!document.querySelector("dialog[open]")) {
			launcher.click();
		}
	}

	// Command actions
	bindCommands(palette, actions, commands);

	copy.onclick = async () => {
		let email = copy.dataset.copy;
		if (!email) {
			return;
		}

		try {
			await navigator.clipboard.writeText(email);
			status.textContent = success;
		} catch {
			status.textContent = `${failure}: ${email}`;
		}
	};
}
