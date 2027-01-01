import assert from "node:assert/strict";
import { test } from "node:test";

import { languages, alternatives, defaultLocale } from "./locales.ts";
import { getStaticPaths } from "./pagePaths.ts";
import { createI18nLink, resolveLocale, pagePath } from "./i18nLink.ts";

for (let locale of languages) {
	test(locale + ": static paths and links round-trip", () => {
		assert.equal(resolveLocale(locale), locale);
		assert.deepEqual(
			getStaticPaths().map(({ params }) => params.lang ?? defaultLocale),
			languages,
		);
		assert.deepEqual(
			alternatives(locale),
			languages.filter((other) => other !== locale),
		);
		for (let path of ["/", "/cv", "/changelog", "/status"]) {
			let url = createI18nLink(path, locale);
			assert.equal(pagePath(url), path);
			assert.equal(pagePath(url === "/" ? url : url + "/"), path);
		}
	});
}

test("missing and unsupported locales fall back to English", () => {
	assert.equal(resolveLocale(), "en");
	assert.equal(resolveLocale("not-a-locale"), "en");
	assert.equal(resolveLocale("ru"), "ru");
});

test("localized links use the deployed home and CV paths", () => {
	assert.equal(createI18nLink("/", "en"), "/");
	assert.equal(createI18nLink("/", "ru"), "/ru");
	assert.equal(createI18nLink("/cv", "en"), "/cv");
	assert.equal(createI18nLink("/cv", "ru"), "/ru/cv");
});
