import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/config/api", () => ({
	api: {
		post: vi.fn().mockResolvedValue({}),
		defaults: { headers: { common: {} } },
	},
}));

import { getQueryClient } from "@/lib/query/get-query-client";
import { useAuthStore } from "./auth.store";

describe("auth store logout", () => {
	beforeEach(() => {
		useAuthStore.setState({ token: "jwt", isAuthenticated: true });
	});

	it("clears the query cache on every logout", () => {
		const clear = vi.spyOn(getQueryClient(), "clear");
		useAuthStore.getState().logout();
		expect(clear).toHaveBeenCalledTimes(1);
		expect(useAuthStore.getState().isAuthenticated).toBe(false);
	});
});
