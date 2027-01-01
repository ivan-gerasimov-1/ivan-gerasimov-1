import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";

export function buildOfflineCache({ dir }) {
	let hash = createHash("sha256");
	let paths = [];
	for (let file of readdirSync(dir, { recursive: true, withFileTypes: true })) {
		if (!file.isFile() || file.name === "_routes.json") continue;
		let path = join(file.parentPath, file.name);
		let url = "/" + relative(fileURLToPath(dir), path);
		if (!/^\/(assets\/|.*\.(html|pdf|svg|json)$)/.test(url)) continue;
		hash.update(url).update(readFileSync(path));
		paths.push(url.replace(/\/index\.html$/, "") || "/");
	}
	let worker = readFileSync(new URL("./worker.js", import.meta.url), "utf8");
	let version = hash.update(worker).digest("hex");
	writeFileSync(
		new URL("sw.js", dir),
		`const version='ivan-${version}', paths=${JSON.stringify(paths)};\n${worker}`,
	);
}
