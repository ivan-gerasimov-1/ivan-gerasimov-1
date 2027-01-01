type Preferences = Pick<Storage, "getItem" | "setItem"> | undefined;

/** Browser privacy settings can block access to localStorage or individual operations. */
export function getStorage() {
	try {
		return window.localStorage;
	} catch {
		return undefined;
	}
}

export function readPreference(storage: Preferences, key: string) {
	try {
		return storage?.getItem(key) ?? null;
	} catch {
		return null;
	}
}

export function savePreference(storage: Preferences, key: string, value: string) {
	try {
		storage?.setItem(key, value);
	} catch {}
}
