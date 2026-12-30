import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { GET } from "./route";

async function follow(slug: string) {
	const request = new NextRequest(`http://localhost:3000/ref/${slug}`);
	return GET(request, { params: Promise.resolve({ slug }) });
}

describe("GET /ref/[slug]", () => {
	it("redirects to the register page with the code as ref", async () => {
		const response = await follow("ABC123");
		expect(response.status).toBe(307);
		const location = new URL(response.headers.get("location") ?? "");
		expect(location.pathname).toBe("/auth/register");
		expect(location.searchParams.get("ref")).toBe("ABC123");
	});

	it("keeps the code intact even when it has unusual characters", async () => {
		const response = await follow("a%20b");
		const location = new URL(response.headers.get("location") ?? "");
		expect(location.searchParams.get("ref")).toBe("a%20b");
	});
});
