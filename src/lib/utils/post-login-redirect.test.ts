import { beforeEach, describe, expect, it } from "vitest";
import { POST_LOGIN_REDIRECT_KEY } from "@/constants/post-login-redirect";
import { savePostLoginRedirect } from "./save-post-login-redirect";
import { takePostLoginRedirect } from "./take-post-login-redirect";

describe("post-login redirect (Google round trip)", () => {
	beforeEach(() => {
		sessionStorage.clear();
	});

	it("keeps a same-site path and returns it once", () => {
		savePostLoginRedirect("/agenda?dia=2");
		expect(takePostLoginRedirect()).toBe("/agenda?dia=2");
		expect(takePostLoginRedirect()).toBe("/dashboard");
	});

	it("does not store an external URL", () => {
		savePostLoginRedirect("https://evil.example/phish");
		expect(sessionStorage.getItem(POST_LOGIN_REDIRECT_KEY)).toBe("/dashboard");
	});

	it("ignores a tampered value left in sessionStorage", () => {
		sessionStorage.setItem(POST_LOGIN_REDIRECT_KEY, "//evil.example");
		expect(takePostLoginRedirect()).toBe("/dashboard");
	});

	it("falls back to the dashboard when nothing was saved", () => {
		expect(takePostLoginRedirect()).toBe("/dashboard");
	});
});
