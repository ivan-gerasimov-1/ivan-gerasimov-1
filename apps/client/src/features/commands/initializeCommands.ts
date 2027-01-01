import { queryElement } from "#app/utils/queryElement.ts";

type TActions = {
	openThemes: () => void;
	toggleInspector: () => void;
	runEgg: (key: string) => void;
	reset: () => void;
};

export function initializeCommands({ openThemes, toggleInspector, runEgg, reset }: TActions) {
	let launcher = queryElement("#launcher", HTMLButtonElement);
	let palette = queryElement("#commands", HTMLDialogElement);
	let form = queryElement("form", HTMLFormElement, palette);
	let input = queryElement("input", HTMLInputElement, palette);
	let status = queryElement("p", HTMLParagraphElement, palette);
	let actions = [...palette.querySelectorAll<HTMLElement>("#actions > *")];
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
		if (["ArrowUp", "ArrowDown"].includes(event.key)) {
			event.preventDefault();
			let index = visible.findIndex((item) => item === document.activeElement);
			if (event.key === "ArrowUp" && index < 0) index = visible.length;
			let next = index + (event.key === "ArrowDown" ? 1 : -1);
			(visible[next] ?? input).focus();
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
	for (let button of palette.querySelectorAll<HTMLButtonElement>("[data-egg]")) {
		button.onclick = () => {
			let key = button.dataset.egg;
			if (!key) return;

			palette.close();
			if (key === "production") {
				reset();
				return;
			}
			runEgg(key);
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
		let query = input.value.trim().toLowerCase();
		for (let action of actions) {
			if (action.dataset.egg === "matrix") action.hidden = query !== "matrix";
			else action.hidden = !action.textContent.toLowerCase().includes(query);
		}
		status.textContent = actions.every((action) => action.hidden) ? empty : "";
	}
}
