import { describe, expect, it } from "vitest";
import { paymentTimingSchema } from "./payment-timing.schema";

describe("paymentTimingSchema", () => {
	it("should parse AT_SCHEDULING", () => {
		const result = paymentTimingSchema.safeParse("AT_SCHEDULING");
		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data).toBe("AT_SCHEDULING");
		}
	});

	it("should parse AT_CONSULTATION", () => {
		const result = paymentTimingSchema.safeParse("AT_CONSULTATION");
		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data).toBe("AT_CONSULTATION");
		}
	});

	it("should reject invalid timing value", () => {
		const result = paymentTimingSchema.safeParse("INVALID_TIMING");
		expect(result.success).toBe(false);
	});

	it("should reject empty string", () => {
		const result = paymentTimingSchema.safeParse("");
		expect(result.success).toBe(false);
	});

	it("should reject null", () => {
		const result = paymentTimingSchema.safeParse(null);
		expect(result.success).toBe(false);
	});

	it("should reject undefined", () => {
		const result = paymentTimingSchema.safeParse(undefined);
		expect(result.success).toBe(false);
	});

	it("should reject number", () => {
		const result = paymentTimingSchema.safeParse(1);
		expect(result.success).toBe(false);
	});

	it("should reject lowercase variant", () => {
		const result = paymentTimingSchema.safeParse("at_scheduling");
		expect(result.success).toBe(false);
	});

	it("should reject partial match", () => {
		const result = paymentTimingSchema.safeParse("AT_SCHEDUL");
		expect(result.success).toBe(false);
	});
});
