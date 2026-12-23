import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getStoredToken } from "./get-stored-token";

describe("getStoredToken", () => {
	beforeEach(() => {
		localStorage.clear();
	});

	afterEach(() => {
		vi.restoreAllMocks();
	});

	it("returns token from localStorage when present", () => {
		localStorage.setItem("authToken", "my-jwt-token");
		expect(getStoredToken()).toBe("my-jwt-token");
	});

	it("returns null when token not in localStorage", () => {
		expect(getStoredToken()).toBeNull();
	});

	it("returns null when window is undefined (SSR)", () => {
		const originalWindow = globalThis.window;
		vi.stubGlobal("window", undefined);
		expect(getStoredToken()).toBeNull();
		vi.stubGlobal("window", originalWindow);
	});
});
