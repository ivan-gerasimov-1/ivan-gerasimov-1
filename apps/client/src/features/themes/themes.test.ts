import assert from "node:assert/strict";
import { test } from "node:test";
import { createThemes } from "./themes.ts";

test("restoring a theme enforces availability just like selecting it", () => {
	for (let saved of ["obsolete", "Prism", null]) {
		let themes = createThemes(saved, false, () => {});
		themes.select("Prism");
		assert.equal(themes.current(), "Midnight");
		assert.equal(themes.canUndo(), false);
		themes.unlockPrism();
		themes.select("Prism");
		assert.equal(themes.current(), "Prism");
	}
	assert.equal(createThemes("Prism", true, () => {}).current(), "Prism");
});
test("undo restores the previous distinct choice exactly once", () => {
	let applied: string[] = [];
	let themes = createThemes("Paper", false, (name) => applied.push(name));
	themes.select("Ember");
	themes.select("Ember");
	themes.undo();
	themes.undo();
	assert.deepEqual(applied, ["Paper", "Ember", "Paper"]);
	assert.equal(themes.canUndo(), false);
	themes.reset();
	assert.equal(themes.current(), "Midnight");
});
