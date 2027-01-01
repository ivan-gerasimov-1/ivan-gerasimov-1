import { build } from "#app/features/status/build.ts";

export function GET() {
	return Response.json(build);
}
