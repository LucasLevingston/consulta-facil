import { describe, expect, it } from "vitest";
import { paymentMethodSchema } from "./payment-method.schema";

describe("paymentMethodSchema", () => {
	it("should parse valid MERCADOPAGO payment method", () => {
		const result = paymentMethodSchema.safeParse("MERCADOPAGO");
		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data).toBe("MERCADOPAGO");
		}
	});

	it("should parse valid PIX payment method", () => {
		const result = paymentMethodSchema.safeParse("PIX");
		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data).toBe("PIX");
		}
	});

	it("should parse valid CREDIT_CARD payment method", () => {
		const result = paymentMethodSchema.safeParse("CREDIT_CARD");
		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data).toBe("CREDIT_CARD");
		}
	});

	it("should parse valid DEBIT_CARD payment method", () => {
		const result = paymentMethodSchema.safeParse("DEBIT_CARD");
		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data).toBe("DEBIT_CARD");
		}
	});

	it("should parse valid CASH payment method", () => {
		const result = paymentMethodSchema.safeParse("CASH");
		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data).toBe("CASH");
		}
	});

	it("should reject invalid payment method", () => {
		const result = paymentMethodSchema.safeParse("INVALID_METHOD");
		expect(result.success).toBe(false);
	});

	it("should reject empty string", () => {
		const result = paymentMethodSchema.safeParse("");
		expect(result.success).toBe(false);
	});

	it("should reject null value", () => {
		const result = paymentMethodSchema.safeParse(null);
		expect(result.success).toBe(false);
	});

	it("should reject case-insensitive variation", () => {
		const result = paymentMethodSchema.safeParse("mercadopago");
		expect(result.success).toBe(false);
	});

	it("should reject partial payment method name", () => {
		const result = paymentMethodSchema.safeParse("PIX_TRANSFER");
		expect(result.success).toBe(false);
	});
});
