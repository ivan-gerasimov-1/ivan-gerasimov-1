import assert from "node:assert/strict";
import { test } from "node:test";
import { matchesCommand, nextCommand } from "./commands.ts";

test("search ignores case and surrounding whitespace but secrets require an exact keyword", () => {
	assert.ok(matchesCommand(" ПОЧ ", "Скопировать почту"));
	for (let query of ["", "mat", "matrix!", "secret"]) {
		assert.ok(!matchesCommand(query, "Secret", "matrix"));
	}
	assert.ok(matchesCommand(" Matrix ", "Secret", "matrix"));
});
test("arrow navigation returns to the input at either end", () => {
	let visible = ["a", "c"];
	assert.equal(nextCommand(visible, null, "ArrowUp"), "c");
	assert.equal(nextCommand(visible, null, "ArrowDown"), "a");
	assert.equal(nextCommand(visible, "a", "ArrowDown"), "c");
	assert.equal(nextCommand(visible, "c", "ArrowDown"), undefined);
	assert.equal(nextCommand(visible, "a", "ArrowUp"), undefined);
	assert.equal(nextCommand([], null, "ArrowUp"), undefined);
});
