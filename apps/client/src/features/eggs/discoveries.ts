import { SECRETS, type TSecret } from "./types.ts";

export function createDiscoveries(saved: TSecret[], save: (key: TSecret) => void) {
	let found = new Set(saved);
	return { discover, surprise, complete };

	function complete() {
		return found.size === SECRETS.length;
	}

	function surprise() {
		let missing = SECRETS.filter((key) => !found.has(key));
		return pick(missing.length ? missing : SECRETS) ?? SECRETS[0];
	}

	function discover(value: string) {
		let key = SECRETS.find((secret) => secret === value);
		if (!key) {
			return;
		}

		let isNew = !found.has(key);
		found.add(key);
		if (isNew) {
			save(key);
		}
		return { key, unlocked: isNew && complete(), progress: found.size + "/" + SECRETS.length };
	}
}

export function pick<T>(items: readonly T[]) {
	return items[Math.floor(Math.random() * items.length)];
}
