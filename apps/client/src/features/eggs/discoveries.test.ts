import assert from "node:assert/strict";
import { test } from "node:test";
import { loadDiscoveries } from "./discoveryStorage.ts";
import { createDiscoveries } from "./discoveries.ts";

test("surprise prefers unseen secrets and completion unlocks the reward only once", () => {
	let progress = createDiscoveries([], () => {});
	assert.equal(progress.discover("unknown"), undefined);
	progress.discover("matrix");
	assert.equal(progress.discover("matrix")?.progress, "1/3");
	progress.discover("css");
	assert.equal(progress.surprise(), "fact");
	assert.equal(progress.discover("fact")?.unlocked, true);
	assert.equal(progress.discover("css")?.unlocked, false);
});
test("discoveries survive a reload", () => {
	let data = new Map<string, string>();
	let storage = {
		getItem(key: string) {
			return data.get(key) ?? null;
		},
		setItem(key: string, value: string) {
			data.set(key, value);
		},
	};
	let progress = loadDiscoveries(storage);
	for (let key of ["matrix", "css", "fact"]) {
		progress.discover(key);
	}
	assert.ok(loadDiscoveries(storage).complete());
});

test("discoveries still work in memory when storage is unavailable", () => {
	function denied(): never {
		throw new Error("Storage access denied");
	}

	for (let storage of [undefined, { getItem: denied, setItem: denied }]) {
		let progress = loadDiscoveries(storage);
		assert.equal(progress.discover("matrix")?.progress, "1/3");
		assert.equal(progress.discover("css")?.progress, "2/3");
		assert.equal(progress.discover("fact")?.unlocked, true);
	}
});
