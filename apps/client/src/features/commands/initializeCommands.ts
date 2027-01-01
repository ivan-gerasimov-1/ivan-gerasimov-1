import { queryElement } from "#app/utils/queryElement.ts";

import { matchesCommand, nextCommand } from "./commands.ts";
import type { TCommandHandler } from "./types.ts";

function bindCommands(
	palette: HTMLDialogElement,
	actions: HTMLElement[],
	commands: TCommandHandler[],
) {
	for (let link of palette.querySelectorAll("a")) {
		link.onclick = () => palette.close();
	}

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
	let form = queryElement("form", HTMLFormElement, palette);
	let input = queryElement("input", HTMLInputElement, palette);
	let status = queryElement("p", HTMLParagraphElement, palette);
	let actions = [...palette.querySelectorAll<HTMLElement>("[data-command]")];
	let copy = queryElement("[data-copy]", HTMLButtonElement, palette);
	let { empty = "", success = "", failure = "" } = status.dataset;

	if (!/Mac|iPhone|iPad/.test(navigator.platform)) {
		launcher.textContent = "Ctrl K";
	}

	// Palette controls
	launcher.onclick = () => {
		input.value = "";
		filterCommands();
		palette.showModal();
		input.focus();
	};
	input.oninput = filterCommands;
	form.onsubmit = (event) => {
		if (event.submitter === null) {
			event.preventDefault();
		}
	};

	window.addEventListener("keydown", handleKeydown);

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

	function handleKeydown(event: KeyboardEvent) {
		if ((event.metaKey || event.ctrlKey) && event.code === "KeyK") {
			event.preventDefault();
			togglePalette();
			return;
		}
		if (!palette.open) {
			return;
		}

		if (event.key === "Enter" && event.target === input) {
			event.preventDefault();
			actions.find(isVisible)?.click();
			return;
		}

		if (event.key !== "ArrowUp" && event.key !== "ArrowDown") {
			return;
		}

		event.preventDefault();
		let active = document.activeElement;
		let current = active instanceof HTMLElement ? active : null;
		let next = nextCommand(actions.filter(isVisible), current, event.key);
		(next ?? input).focus();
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

	function isVisible(action: HTMLElement) {
		return !action.hidden;
	}

	function filterCommands() {
		for (let action of actions) {
			action.hidden = !matchesCommand(input.value, action.textContent, action.dataset.keyword);
		}

		status.textContent = actions.some(isVisible) ? "" : empty;
	}
}
