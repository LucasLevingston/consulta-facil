import { describe, expect, it } from "vitest";
import { getQueryClient } from "./get-query-client";

describe("getQueryClient", () => {
	it("returns the same client in the browser, so logout clears what the providers read", () => {
		expect(getQueryClient()).toBe(getQueryClient());
	});

	it("clear() removes cached data for the next user", () => {
		const client = getQueryClient();
		client.setQueryData(["professionals", "me"], { id: "prof-a" });
		client.clear();
		expect(client.getQueryData(["professionals", "me"])).toBeUndefined();
	});
});
