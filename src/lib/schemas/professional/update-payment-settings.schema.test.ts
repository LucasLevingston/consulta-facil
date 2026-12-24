import { describe, expect, it } from "vitest";
import { updatePaymentSettingsSchema } from "./update-payment-settings.schema";

describe("updatePaymentSettingsSchema", () => {
	it("accepts valid payment settings with single method", () => {
		const result = updatePaymentSettingsSchema.safeParse({
			paymentTiming: "AT_SCHEDULING",
			acceptedPaymentMethods: ["PIX"],
		});
		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.paymentTiming).toBe("AT_SCHEDULING");
			expect(result.data.acceptedPaymentMethods).toContain("PIX");
		}
	});

	it("accepts payment at consultation timing", () => {
		const result = updatePaymentSettingsSchema.safeParse({
			paymentTiming: "AT_CONSULTATION",
			acceptedPaymentMethods: ["MERCADOPAGO"],
		});
		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.paymentTiming).toBe("AT_CONSULTATION");
		}
	});

	it("accepts multiple payment methods", () => {
		const result = updatePaymentSettingsSchema.safeParse({
			paymentTiming: "AT_SCHEDULING",
			acceptedPaymentMethods: ["PIX", "CREDIT_CARD", "DEBIT_CARD"],
		});
		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.acceptedPaymentMethods).toHaveLength(3);
		}
	});

	it("accepts all payment methods", () => {
		const result = updatePaymentSettingsSchema.safeParse({
			paymentTiming: "AT_CONSULTATION",
			acceptedPaymentMethods: [
				"MERCADOPAGO",
				"PIX",
				"CREDIT_CARD",
				"DEBIT_CARD",
				"CASH",
			],
		});
		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.acceptedPaymentMethods).toHaveLength(5);
		}
	});

	it("rejects empty payment methods array", () => {
		const result = updatePaymentSettingsSchema.safeParse({
			paymentTiming: "AT_SCHEDULING",
			acceptedPaymentMethods: [],
		});
		expect(result.success).toBe(false);
		expect(
			result.error?.flatten().fieldErrors.acceptedPaymentMethods,
		).toBeDefined();
	});

	it("rejects invalid payment timing", () => {
		const result = updatePaymentSettingsSchema.safeParse({
			paymentTiming: "INVALID_TIMING" as unknown,
			acceptedPaymentMethods: ["PIX"],
		});
		expect(result.success).toBe(false);
		expect(result.error?.flatten().fieldErrors.paymentTiming).toBeDefined();
	});

	it("rejects invalid payment method", () => {
		const result = updatePaymentSettingsSchema.safeParse({
			paymentTiming: "AT_SCHEDULING",
			acceptedPaymentMethods: ["INVALID_METHOD" as unknown],
		});
		expect(result.success).toBe(false);
		expect(
			result.error?.flatten().fieldErrors.acceptedPaymentMethods,
		).toBeDefined();
	});

	it("rejects missing payment timing", () => {
		const result = updatePaymentSettingsSchema.safeParse({
			acceptedPaymentMethods: ["PIX"],
		});
		expect(result.success).toBe(false);
		expect(result.error?.flatten().fieldErrors.paymentTiming).toBeDefined();
	});

	it("rejects missing payment methods array", () => {
		const result = updatePaymentSettingsSchema.safeParse({
			paymentTiming: "AT_SCHEDULING",
		});
		expect(result.success).toBe(false);
		expect(
			result.error?.flatten().fieldErrors.acceptedPaymentMethods,
		).toBeDefined();
	});

	it("accepts CASH payment method", () => {
		const result = updatePaymentSettingsSchema.safeParse({
			paymentTiming: "AT_CONSULTATION",
			acceptedPaymentMethods: ["CASH"],
		});
		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.acceptedPaymentMethods[0]).toBe("CASH");
		}
	});
});
