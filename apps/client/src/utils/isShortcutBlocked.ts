export function isShortcutBlocked() {
	return Boolean(
		document.querySelector("dialog[open],input:focus,textarea:focus,[contenteditable]:focus"),
	);
}
