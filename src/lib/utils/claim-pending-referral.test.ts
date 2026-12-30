import { beforeEach, describe, expect, it, vi } from "vitest";

const mockRegister = vi.hoisted(() => vi.fn());

vi.mock("@/lib/api/billing/referral.api", () => ({
	referralApi: { register: mockRegister },
}));

import { claimPendingReferral } from "./claim-pending-referral";
import { getPendingReferral } from "./get-pending-referral";
import { savePendingReferral } from "./save-pending-referral";

describe("claimPendingReferral", () => {
	beforeEach(() => {
		localStorage.clear();
		mockRegister.mockReset();
	});

	it("registers the stored code once and clears it", async () => {
		mockRegister.mockResolvedValue(undefined);
		savePendingReferral("ABC123");

		await claimPendingReferral();

		expect(mockRegister).toHaveBeenCalledTimes(1);
		expect(mockRegister).toHaveBeenCalledWith("ABC123");
		expect(getPendingReferral()).toBeNull();
	});

	it("does nothing when there is no stored code", async () => {
		await claimPendingReferral();
		expect(mockRegister).not.toHaveBeenCalled();
	});

	it("never throws when the API rejects, and still clears the code", async () => {
		mockRegister.mockRejectedValue(new Error("422"));
		savePendingReferral("ABC123");

		await expect(claimPendingReferral()).resolves.toBeUndefined();
		expect(getPendingReferral()).toBeNull();
	});
});
