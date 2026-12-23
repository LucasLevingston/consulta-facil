import Cookies from "js-cookie";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("js-cookie", () => ({
	default: { set: vi.fn(), remove: vi.fn() },
}));

vi.mock("@/config/api", () => ({
	api: { defaults: { headers: { common: {} } } },
}));

import { api } from "@/config/api";
import { setStoredToken } from "./set-stored-token";

describe("setStoredToken", () => {
	beforeEach(() => {
		localStorage.clear();
		vi.clearAllMocks();
		delete (api.defaults.headers.common as Record<string, string>)
			.Authorization;
	});

	afterEach(() => {
		vi.restoreAllMocks();
	});

	it("stores token in localStorage", () => {
		setStoredToken("my-token");
		expect(localStorage.getItem("authToken")).toBe("my-token");
	});

	it("sets token cookie via js-cookie", () => {
		setStoredToken("my-token");
		expect(Cookies.set).toHaveBeenCalledWith("token", "my-token");
	});

	it("sets Authorization header on api instance", () => {
		setStoredToken("my-token");
		expect(api.defaults.headers.common.Authorization).toBe("Bearer my-token");
	});

	it("removes token from localStorage when null", () => {
		localStorage.setItem("authToken", "old-token");
		setStoredToken(null);
		expect(localStorage.getItem("authToken")).toBeNull();
	});

	it("removes token cookie when null", () => {
		setStoredToken(null);
		expect(Cookies.remove).toHaveBeenCalledWith("token");
	});

	it("removes Authorization header when null", () => {
		(api.defaults.headers.common as Record<string, string>).Authorization =
			"Bearer old";
		setStoredToken(null);
		expect(api.defaults.headers.common.Authorization).toBeUndefined();
	});
});
