import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { middleware } from "./middleware";

function request(path: string, withToken = false) {
	const headers: Record<string, string> = withToken
		? { cookie: "token=abc" }
		: {};
	return new NextRequest(`http://localhost:3000${path}`, { headers });
}

describe("middleware /auth root", () => {
	it("redirects a visitor without a session from /auth to the login page", () => {
		const response = middleware(request("/auth"));
		expect(response.status).toBe(307);
		expect(new URL(response.headers.get("location") ?? "").pathname).toBe(
			"/auth/login",
		);
	});

	it("sends a signed-in user from /auth to the dashboard", () => {
		const response = middleware(request("/auth", true));
		expect(new URL(response.headers.get("location") ?? "").pathname).toBe(
			"/dashboard",
		);
	});
});

describe("middleware referral links", () => {
	it("lets an anonymous visitor reach /ref/{code} without a login redirect", () => {
		const response = middleware(request("/ref/ABC123"));
		expect(response.headers.get("location")).toBeNull();
	});
});
