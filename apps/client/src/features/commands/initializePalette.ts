import { queryElement } from "#app/utils/queryElement.ts";
import { matchesCommand, nextCommand } from "./commands.ts";

export function initializePalette(launcher: HTMLButtonElement, palette: HTMLDialogElement) {
	let form = queryElement("form", HTMLFormElement, palette);
	let input = queryElement("input", HTMLInputElement, palette);
	let status = queryElement("p", HTMLParagraphElement, palette);
	let actions = [...palette.querySelectorAll<HTMLElement>("[data-command]")];

	let empty = status.dataset.empty ?? "";
	for (let link of palette.querySelectorAll("a")) {
		link.onclick = () => palette.close();
	}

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

	palette.addEventListener("keydown", (event) => {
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
	});
	return { actions, status };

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
