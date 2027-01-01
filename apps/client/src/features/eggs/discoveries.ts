const SECRETS = ["matrix", "css", "fact"] as const;

export function createDiscoveries(storage: Pick<Storage, "getItem" | "setItem"> | undefined) {
	let found = new Set<string>();
	for (let key of SECRETS) {
		try {
			if (storage?.getItem("egg:" + key)) found.add(key);
		} catch {}
	}
	return { discover, surprise, complete };

	function complete() {
		return found.size === SECRETS.length;
	}
	function surprise() {
		let missing = SECRETS.filter((key) => !found.has(key));
		return pick(missing.length ? missing : SECRETS);
	}
	function discover(value: string) {
		let key = SECRETS.find((secret) => secret === value);
		if (!key) return;
		let isNew = !found.has(key);
		found.add(key);
		try {
			storage?.setItem("egg:" + key, "1");
		} catch {}
		return { key, unlocked: isNew && complete(), progress: found.size + "/" + SECRETS.length };
	}
}

export function pick<T>(items: readonly T[]) {
	return items[Math.floor(Math.random() * items.length)];
}
