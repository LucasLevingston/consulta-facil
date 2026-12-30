import { beforeEach, describe, expect, it } from "vitest";
import {
	clearPendingReferral,
	getPendingReferral,
	savePendingReferral,
} from "./pending-referral";

describe("pending referral storage", () => {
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

	it("clears the stored code", () => {
		savePendingReferral("ABC123");
		clearPendingReferral();
		expect(getPendingReferral()).toBeNull();
	});

	it("returns null when nothing was stored", () => {
		expect(getPendingReferral()).toBeNull();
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
