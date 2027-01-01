self.oninstall = (event) =>
	event.waitUntil(caches.open(version).then((cache) => cache.addAll(paths)));
self.onactivate = (event) =>
	event.waitUntil(
		(async () => {
			for (let key of await caches.keys()) {
				if (key.startsWith("ivan-") && key !== version) await caches.delete(key);
			}
			await self.clients.claim();
		})(),
	);
self.onfetch = (event) => {
	let { request } = event;
	let url = new URL(request.url);
	let path = url.pathname.replace(/\/$/, "") || "/";
	if (request.method !== "GET" || url.origin !== self.location.origin || !paths.includes(path))
		return;
	event.respondWith(
		(async () => {
			let cached = await caches.match(path, { cacheName: version });
			if (request.mode === "navigate") {
				try {
					return await fetch(request);
				} catch {
					/* Offline navigation */
				}
			}
			return cached || fetch(request);
		})(),
	);
};
