import { queryElement } from "#app/utils/queryElement.ts";

import { matchesCommand, nextCommand } from "./commands.ts";
import type { TActions } from "./types.ts";

export function initializeCommands({ openThemes, toggleInspector, commands, reset }: TActions) {
	let launcher = queryElement("#launcher", HTMLButtonElement);
	let palette = queryElement("#commands", HTMLDialogElement);
	let form = queryElement("form", HTMLFormElement, palette);
	let input = queryElement("input", HTMLInputElement, palette);
	let status = queryElement("p", HTMLParagraphElement, palette);
	let actions = [...palette.querySelectorAll<HTMLElement>("[data-command]")];
	let copy = queryElement("[data-copy]", HTMLButtonElement, palette);
	let { empty = "", success = "", failure = "" } = status.dataset;

	if (!/Mac|iPhone|iPad/.test(navigator.platform)) launcher.textContent = "Ctrl K";

	launcher.onclick = () => {
		input.value = "";
		filter();
		palette.showModal();
		input.focus();
	};
	input.oninput = filter;
	form.onsubmit = (event) => {
		if (event.submitter === null) event.preventDefault();
	};
	window.addEventListener("keydown", (event) => {
		if ((event.metaKey || event.ctrlKey) && event.code === "KeyK") {
			event.preventDefault();
			if (palette.open) palette.close();
			else if (!document.querySelector("dialog[open]")) launcher.click();
			return;
		}
		if (!palette.open) return;
		let visible = actions.filter((item) => !item.hidden);
		if (event.key === "Enter" && event.target === input) {
			event.preventDefault();
			visible[0]?.click();
		}
		if (event.key === "ArrowUp" || event.key === "ArrowDown") {
			event.preventDefault();
			let active = document.activeElement;
			let next = nextCommand(visible, active instanceof HTMLElement ? active : null, event.key);
			(next ?? input).focus();
		}
	});
	for (let link of palette.querySelectorAll("a")) link.onclick = () => palette.close();

	queryElement("#theme-command", HTMLButtonElement, palette).onclick = () => {
		palette.close();
		openThemes();
	};
	queryElement("#inspect-command", HTMLButtonElement, palette).onclick = () => {
		palette.close();
		toggleInspector();
	};
	queryElement("#reset-command", HTMLButtonElement, palette).onclick = () => {
		palette.close();
		reset();
	};
	for (let button of actions) {
		let command = commands.find(({ id }) => id === button.dataset.action);
		if (!command) continue;
		button.onclick = () => {
			palette.close();
			command.execute();
		};
	}

	copy.onclick = async () => {
		let email = copy.dataset.copy;
		if (!email) return;

		try {
			await navigator.clipboard.writeText(email);
			status.textContent = success;
		} catch {
			status.textContent = `${failure}: ${email}`;
		}
	};

	function filter() {
		for (let action of actions) {
			action.hidden = !matchesCommand(input.value, action.textContent, action.dataset.keyword);
		}
		status.textContent = actions.every((action) => action.hidden) ? empty : "";
	}
}
