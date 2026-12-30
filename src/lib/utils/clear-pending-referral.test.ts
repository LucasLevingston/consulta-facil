import { beforeEach, describe, expect, it } from "vitest";
import { clearPendingReferral } from "./clear-pending-referral";
import { getPendingReferral } from "./get-pending-referral";
import { savePendingReferral } from "./save-pending-referral";

describe("clearPendingReferral", () => {
	beforeEach(() => {
		localStorage.clear();
	});

	it("clears the stored code", () => {
		savePendingReferral("ABC123");
		clearPendingReferral();
		expect(getPendingReferral()).toBeNull();
	});
});
