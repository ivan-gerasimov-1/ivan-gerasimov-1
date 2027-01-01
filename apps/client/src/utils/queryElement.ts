export function queryElement<T extends Element>(
	selector: string,
	type: new () => T,
	root: ParentNode = document,
) {
	let element = root.querySelector(selector);

	if (!(element instanceof type)) {
		throw new Error(`Expected ${type.name} matching "${selector}"`);
	}

	return element;
}
