import { describe, expect, it } from "vitest";
import type { CouponResponse } from "@/lib/schemas/billing/coupon.schema";
import { buildCouponUpdatePayload } from "./build-coupon-update-payload";

const coupon = {
	id: "c1",
	code: "SAVE10",
	type: "PERCENT",
	value: 10,
	currentUses: 0,
	maxUsesPerUser: 1,
	status: "ACTIVE",
	expiresAt: "2026-12-31T00:00:00",
} as CouponResponse;

describe("buildCouponUpdatePayload", () => {
	it("omits expiresAt when the date is unchanged", () => {
		const payload = buildCouponUpdatePayload(
			{ description: "x", status: "ACTIVE", expiresAt: "2026-12-31" },
			coupon,
		);
		expect(payload).toEqual({ description: "x", status: "ACTIVE" });
		expect("expiresAt" in payload).toBe(false);
	});

	it("sends a new date when changed", () => {
		const payload = buildCouponUpdatePayload(
			{ expiresAt: "2027-01-15" },
			coupon,
		);
		expect(payload.expiresAt).toBe("2027-01-15");
	});

	it("sends null when the date is cleared", () => {
		const payload = buildCouponUpdatePayload({ expiresAt: "" }, coupon);
		expect(payload.expiresAt).toBeNull();
	});

	it("keeps no expiry when none existed and none was set", () => {
		const payload = buildCouponUpdatePayload(
			{ expiresAt: "" },
			{ ...coupon, expiresAt: null },
		);
		expect("expiresAt" in payload).toBe(false);
	});
});
