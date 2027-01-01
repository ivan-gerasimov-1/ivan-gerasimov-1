import assert from "node:assert/strict";
import test from "node:test";
import { onRequest } from "../../functions/_middleware.js";

function visit(path: string, agent = "curl/8") {
	return onRequest({
		request: new Request("https://example.com" + path, { headers: { "user-agent": agent } }),
		next: () => new Response("pass"),
		env: { ASSETS: { fetch: (url: string) => new Response(new URL(url).pathname) } },
	});
}

test("terminal routes preserve locale and leave browsers and API clients alone", async () => {
	assert.equal(await (await visit("/")).text(), "/terminal/en/home.txt");
	assert.equal(await (await visit("/ru/cv/")).text(), "/terminal/ru/cv.txt");
	assert.equal(await (await visit("/status", "Mozilla")).text(), "pass");
	assert.equal(await (await visit("/api/status.json")).text(), "pass");
	assert.equal((await visit("/coffee")).status, 418);
});
