const MAX_LABEL_LENGTH = 80;
const BYTES_PER_KIB = 1024;

export function describeTarget(
	target: HTMLElement,
	rect: DOMRect,
	layer: HTMLSelectElement,
	exit: HTMLButtonElement,
) {
	if (layer.value === "performance") {
		return performanceInfo();
	}
	if (layer.value === "accessibility") {
		return accessibilityInfo();
	}
	if (layer.value === "html") {
		let clone = target.cloneNode(false);
		return clone instanceof Element ? clone.outerHTML : "";
	}

	let name = target.dataset.component ?? target.localName;
	let size = `${Math.round(rect.width)} × ${Math.round(rect.height)}`;
	if (layer.value === "components") {
		return `<${name} />\n${size}`;
	}

	let style = getComputedStyle(target);
	return [
		`<${name} />  ${size}`,
		`padding: ${style.padding}`,
		`margin: ${style.margin}`,
		`${style.fontFamily.split(",")[0]} ${style.fontSize}`,
		style.color,
	].join("\n");

	function pageTabOrder() {
		let elements = document.querySelectorAll<HTMLElement>("a[href],button,input,select,[tabindex]");
		return [...elements].filter(
			(element) =>
				element.tabIndex >= 0 &&
				element.getClientRects().length &&
				element !== layer &&
				element !== exit,
		);
	}

	function accessibilityInfo() {
		let tabOrder = pageTabOrder();
		let label =
			target.ariaLabel ||
			target.getAttribute("alt") ||
			target.innerText.trim().slice(0, MAX_LABEL_LENGTH);

		return [
			`element: ${target.localName}`,
			`role: ${target.role || "implicit"}`,
			`label: ${label}`,
			`Tab: ${tabOrder.indexOf(target) + 1 || "—"}`,
		].join("\n");
	}
}

function performanceInfo() {
	let navigation = performance.getEntriesByType("navigation")[0];
	if (
		typeof PerformanceNavigationTiming === "undefined" ||
		!(navigation instanceof PerformanceNavigationTiming)
	) {
		return "Performance data unavailable";
	}

	let resources = performance.getEntriesByType("resource");
	let bytes = navigation.transferSize;
	for (let entry of resources) {
		if (entry instanceof PerformanceResourceTiming) {
			bytes += entry.transferSize;
		}
	}
	return [
		`DOM ready: ${Math.round(navigation.domContentLoadedEventEnd)} ms`,
		`${resources.length} resources`,
		`Transferred: ${Math.round(bytes / BYTES_PER_KIB)} KiB`,
	].join("\n");
}
