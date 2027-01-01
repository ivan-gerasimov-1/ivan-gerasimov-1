export function matchesCommand(input: string, label: string, keyword?: string) {
	let query = input.trim().toLowerCase();
	if (keyword !== undefined) {
		return query === keyword.toLowerCase();
	}
	return label.toLowerCase().includes(query);
}

export function nextCommand<T>(visible: T[], active: T | null, direction: "ArrowDown" | "ArrowUp") {
	let index = visible.findIndex((item) => item === active);
	if (direction === "ArrowDown") {
		return visible[index + 1];
	}
	if (index < 0) {
		return visible.at(-1);
	}
	return visible[index - 1];
}
