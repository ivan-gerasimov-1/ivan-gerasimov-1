import assert from "node:assert/strict";
import { test } from "node:test";

import { createI18nLink, resolveLocale } from "./i18nLink.ts";

test("missing and unsupported locales fall back to English", () => {
	assert.equal(resolveLocale(), "en");
	assert.equal(resolveLocale("de"), "en");
	assert.equal(resolveLocale("ru"), "ru");
});

test("localized links use the deployed home and CV paths", () => {
	assert.equal(createI18nLink("/", "en"), "/");
	assert.equal(createI18nLink("/", "ru"), "/ru");
	assert.equal(createI18nLink("/cv", "en"), "/cv");
	assert.equal(createI18nLink("/cv", "ru"), "/ru/cv");
});
