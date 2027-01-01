import { queryElement } from "#app/utils/queryElement.ts";
import type { TEggAction } from "./types.ts";
import { type createDiscoveries, pick } from "./discoveries.ts";

export function initializeEggs(
	discoveries: ReturnType<typeof createDiscoveries>,
	onComplete: () => void,
) {
	let restore = queryElement("#restore-view", HTMLButtonElement);
	let discovery = queryElement("#discovery", HTMLDialogElement);
	let message = queryElement("p", HTMLParagraphElement, discovery);
	let facts = Array.from(
		discovery.querySelectorAll<HTMLElement>("[data-fact]"),
		(item) => item.dataset.fact,
	);
	let disabled: StyleSheet[] = [];

	restore.onclick = reset;
	window.addEventListener("keydown", (event) => {
		if (event.key === "Escape" && !document.querySelector("dialog[open]")) reset();
	});

	return { run, reset };

	function run(action: TEggAction) {
		reset();
		let result = discoveries.discover(action === "surprise" ? discoveries.surprise() : action);
		if (!result) return;
		let { key, unlocked, progress } = result;
		let text = "";
		if (key === "fact") {
			text = pick(facts)?.trim() ?? "";
		} else {
			restore.hidden = false;
			if (key === "matrix") document.body.classList.add("matrix");
			if (key === "css") disableStyles();
		}

		if (unlocked) {
			onComplete();
			text += discovery.dataset.unlocked ?? "";
		}
		if (!text) return;

		message.textContent = `${text} · ${progress}`;
		discovery.showModal();
	}

	function disableStyles() {
		disabled = [...document.styleSheets].filter((sheet) => !sheet.disabled);
		for (let sheet of disabled) sheet.disabled = true;
		restore.focus();
	}

	function reset() {
		for (let sheet of disabled) sheet.disabled = false;
		disabled = [];
		document.body.classList.remove("matrix");
		restore.hidden = true;
	}
}
