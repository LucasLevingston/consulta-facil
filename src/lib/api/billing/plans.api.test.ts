import { beforeEach, describe, expect, it, vi } from "vitest";

const patch = vi.fn();

vi.mock("@/config/api", () => ({
	api: { patch: (...args: unknown[]) => patch(...args) },
}));

import { plansApi } from "./plans.api";

describe("plansApi.adminUpdate", () => {
	beforeEach(() => {
		patch.mockReset();
		patch.mockResolvedValue({ data: {} });
	});

	it("does not send slug, tier or billingPeriod in the PATCH body", async () => {
		await plansApi.adminUpdate("plan-1", {
			name: "Pro",
			price: 99,
			slug: "pro",
			tier: "PRO",
			billingPeriod: "ANNUAL",
		} as Parameters<typeof plansApi.adminUpdate>[1]);

		expect(patch).toHaveBeenCalledWith("/admin/plans/plan-1", {
			name: "Pro",
			price: 99,
		});
	});
});
