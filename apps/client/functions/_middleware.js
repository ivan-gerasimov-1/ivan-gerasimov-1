export async function onRequest({ request, env, next }) {
	let url = new URL(request.url);
	let route = /^\/(?:(ru)(?:\/|$))?(cv|help|coffee|status)?\/?$/.exec(url.pathname);
	if (
		!route ||
		request.method !== "GET" ||
		!/^curl\//i.test(request.headers.get("user-agent") || "")
	) {
		return next();
	}

	let [, lang = "en", page = "home"] = route;
	url.pathname = "/terminal/" + lang + "/" + page + ".txt";
	let asset = await env.ASSETS.fetch(url.href);
	if (!asset.ok) {
		return asset;
	}
	return new Response(asset.body, {
		status: page === "coffee" ? 418 : 200,
		headers: {
			"Content-Type": "text/plain; charset=utf-8",
			"Cache-Control": "no-store",
			Vary: "User-Agent",
		},
	});
}
