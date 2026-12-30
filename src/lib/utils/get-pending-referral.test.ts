import { beforeEach, describe, expect, it } from "vitest";
import { getPendingReferral } from "./get-pending-referral";

describe("getPendingReferral", () => {
	beforeEach(() => {
		localStorage.clear();
	});

	it("returns null when nothing was stored", () => {
		expect(getPendingReferral()).toBeNull();
	});
});
