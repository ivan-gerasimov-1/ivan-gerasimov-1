import { describeTarget } from "./describeTarget.ts";
import { unlock } from "../status/achievements.ts";
import { isShortcutBlocked } from "#app/utils/isShortcutBlocked.ts";
import { queryElement } from "#app/utils/queryElement.ts";

const VIEWPORT_MARGIN = 4;
const TARGET_GAP = 6;
const TARGETS = "[data-component], [data-inspectable], [data-inspect-actions] :is(a, button)";

function positionInfo(info: HTMLElement, rect: DOMRect) {
	info.style.left = "";
	let rightLimit = innerWidth - info.offsetWidth - VIEWPORT_MARGIN;
	let left = Math.max(VIEWPORT_MARGIN, Math.min(rect.left, rightLimit));
	info.style.left = `${left}px`;

	let top = rect.bottom + TARGET_GAP;
	if (top + info.offsetHeight + VIEWPORT_MARGIN >= innerHeight) {
		top = Math.max(VIEWPORT_MARGIN, rect.top - info.offsetHeight - TARGET_GAP);
	}
	info.style.top = `${top}px`;
}

export function initializeInspector() {
	let overlay = queryElement("#inspector", HTMLElement);
	let exit = queryElement("#exit-inspector", HTMLButtonElement);
	let box = queryElement("#bounds", HTMLElement, overlay);
	let info = queryElement("pre", HTMLPreElement, overlay);
	let target = queryElement("[data-inspect-start]", HTMLElement);
	let layer = queryElement("#layer", HTMLSelectElement);

	// Overlay layout
	function draw() {
		if (overlay.hidden) {
			return;
		}

		let rect = target.getBoundingClientRect();
		info.textContent = describeTarget(target, rect, layer, exit);
		Object.assign(box.style, {
			left: `${rect.left}px`,
			top: `${rect.top}px`,
			width: `${rect.width}px`,
			height: `${rect.height}px`,
		});
		positionInfo(info, rect);
	}

	// Visibility and input
	function toggle() {
		let isOpening = Boolean(overlay.hidden);
		exit.hidden = !isOpening;
		overlay.hidden = !isOpening;
		layer.hidden = !isOpening;

		document.body.classList.toggle("inspecting", isOpening);
		if (isOpening) {
			unlock("inspect");
		}
		draw();
	}

	function close() {
		if (!overlay.hidden) {
			toggle();
		}
	}

	layer.onchange = draw;
	exit.onclick = toggle;

	window.addEventListener("keydown", (event) => {
		if (event.repeat || event.metaKey || event.ctrlKey || event.altKey || isShortcutBlocked()) {
			return;
		}
		if (
			event.code === "Backquote" ||
			event.key === "~" ||
			(event.key === "Escape" && !overlay.hidden)
		) {
			toggle();
		}
	});

	window.addEventListener("pointermove", (event) => {
		if (overlay.hidden || !(event.target instanceof Element)) {
			return;
		}

		let node = event.target.closest<HTMLElement>(TARGETS);
		if (node && node !== target) {
			target = node;
			draw();
		}
	});

	document.addEventListener("focusin", (event) => {
		if (overlay.hidden || !(event.target instanceof HTMLElement)) {
			return;
		}

		let focused = event.target;
		if (!focused.closest("[data-inspect-region]") || focused === layer || focused === exit) {
			return;
		}

		target = focused;
		draw();
	});

	window.addEventListener("resize", draw);
	window.addEventListener("scroll", draw);
	return { toggle, close };
}
