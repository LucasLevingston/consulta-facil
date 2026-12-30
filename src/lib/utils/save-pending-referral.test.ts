import { beforeEach, describe, expect, it } from "vitest";
import { getPendingReferral } from "./get-pending-referral";
import { savePendingReferral } from "./save-pending-referral";

describe("savePendingReferral", () => {
	beforeEach(() => {
		localStorage.clear();
	});

	it("saves and reads back the code", () => {
		savePendingReferral("ABC123");
		expect(getPendingReferral()).toBe("ABC123");
	});

	it("trims whitespace and ignores empty codes", () => {
		savePendingReferral("  XYZ  ");
		expect(getPendingReferral()).toBe("XYZ");
		savePendingReferral("   ");
		expect(getPendingReferral()).toBe("XYZ");
	});

	it("does not throw when storage is unavailable", () => {
		const original = Storage.prototype.setItem;
		Storage.prototype.setItem = () => {
			throw new Error("quota");
		};
		expect(() => savePendingReferral("ABC123")).not.toThrow();
		Storage.prototype.setItem = original;
	});
});
