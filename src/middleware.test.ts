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

describe("middleware login page", () => {
	it("keeps /auth/login reachable for a visitor without a session (no redirect loop)", () => {
		const response = middleware(request("/auth/login"));
		expect(response.headers.get("location")).toBeNull();
	});

	it("still sends a protected route without a session to the login page with a redirect param", () => {
		const response = middleware(request("/dashboard"));
		const location = new URL(response.headers.get("location") ?? "");
		expect(location.pathname).toBe("/auth/login");
		expect(location.searchParams.get("redirect")).toBe("/dashboard");
	});
});

describe("middleware referral links", () => {
	it("lets an anonymous visitor reach /ref/{code} without a login redirect", () => {
		const response = middleware(request("/ref/ABC123"));
		expect(response.headers.get("location")).toBeNull();
	});
});

describe("middleware flows that finish for a signed-in browser", () => {
	it.each([
		"/auth/reset-password",
		"/auth/magic-link/verify",
		"/auth/google-callback",
	])("does not send a signed-in user from %s to the dashboard", (path) => {
		const response = middleware(request(path, true));
		expect(response.headers.get("location")).toBeNull();
	});

	it("still sends a signed-in user from /auth/login to the dashboard", () => {
		const response = middleware(request("/auth/login", true));
		expect(new URL(response.headers.get("location") ?? "").pathname).toBe(
			"/dashboard",
		);
	});
});
