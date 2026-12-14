import { describe, expect, it } from "vitest";
import { analyticsKeys } from "./analytics-keys";

describe("analyticsKeys", () => {
	it("scopes every admin key under 'analytics' with period", () => {
		expect(analyticsKeys.financial("30d")).toEqual([
			"analytics",
			"financial",
			"30d",
		]);
		expect(analyticsKeys.users("30d")).toEqual(["analytics", "users", "30d"]);
		expect(analyticsKeys.appointments("30d")).toEqual([
			"analytics",
			"appointments",
			"30d",
		]);
		expect(analyticsKeys.referrals("30d")).toEqual([
			"analytics",
			"referrals",
			"30d",
		]);
		expect(analyticsKeys.subscriptions("30d")).toEqual([
			"analytics",
			"subscriptions",
			"30d",
		]);
	});

	it("keys admin analytics by period so each window is cached separately", () => {
		expect(analyticsKeys.financial("12m")).not.toEqual(
			analyticsKeys.financial("30d"),
		);
		expect(analyticsKeys.appointments("90d")).not.toEqual(
			analyticsKeys.appointments("30d"),
		);
	});

	it("keys professional analytics by period so each window is cached separately", () => {
		expect(analyticsKeys.professional("30d")).toEqual([
			"analytics",
			"professional",
			"30d",
		]);
		expect(analyticsKeys.professional("12m")).not.toEqual(
			analyticsKeys.professional("30d"),
		);
	});
});
