import { describe, expect, it } from "vitest";
import { PAYMENT_METHOD_LABELS } from "./payment-method-labels";

describe("PAYMENT_METHOD_LABELS", () => {
	it("should have exactly 5 payment method labels", () => {
		const keys = Object.keys(PAYMENT_METHOD_LABELS);
		expect(keys).toHaveLength(5);
	});

	it("should contain MERCADOPAGO label", () => {
		expect(PAYMENT_METHOD_LABELS.MERCADOPAGO).toBe("MercadoPago");
	});

	it("should contain PIX label", () => {
		expect(PAYMENT_METHOD_LABELS.PIX).toBe("Pix");
	});

	it("should contain CREDIT_CARD label", () => {
		expect(PAYMENT_METHOD_LABELS.CREDIT_CARD).toBe("Cartão de Crédito");
	});

	it("should contain DEBIT_CARD label", () => {
		expect(PAYMENT_METHOD_LABELS.DEBIT_CARD).toBe("Cartão de Débito");
	});

	it("should contain CASH label", () => {
		expect(PAYMENT_METHOD_LABELS.CASH).toBe("Dinheiro");
	});

	it("should map all payment methods to non-empty strings", () => {
		Object.values(PAYMENT_METHOD_LABELS).forEach((label) => {
			expect(typeof label).toBe("string");
			expect(label.length).toBeGreaterThan(0);
		});
	});

	it("should have portuguese labels for all payment methods", () => {
		expect(PAYMENT_METHOD_LABELS.CREDIT_CARD).toMatch(/Cartão/);
		expect(PAYMENT_METHOD_LABELS.DEBIT_CARD).toMatch(/Cartão/);
		expect(PAYMENT_METHOD_LABELS.CASH).toMatch(/Dinheiro/);
		expect(PAYMENT_METHOD_LABELS.PIX).toMatch(/Pix/);
	});

	it("should use proper capitalization", () => {
		expect(PAYMENT_METHOD_LABELS.MERCADOPAGO[0]).toBe("M");
		expect(PAYMENT_METHOD_LABELS.PIX[0]).toBe("P");
		expect(PAYMENT_METHOD_LABELS.CREDIT_CARD[0]).toBe("C");
		expect(PAYMENT_METHOD_LABELS.DEBIT_CARD[0]).toBe("C");
		expect(PAYMENT_METHOD_LABELS.CASH[0]).toBe("D");
	});

	it("should return correct type for each key", () => {
		const methods: Array<keyof typeof PAYMENT_METHOD_LABELS> = [
			"MERCADOPAGO",
			"PIX",
			"CREDIT_CARD",
			"DEBIT_CARD",
			"CASH",
		];

		methods.forEach((method) => {
			expect(PAYMENT_METHOD_LABELS[method]).toBeDefined();
			expect(typeof PAYMENT_METHOD_LABELS[method]).toBe("string");
		});
	});

	it("should not have extra properties beyond payment methods", () => {
		const allowedKeys = [
			"MERCADOPAGO",
			"PIX",
			"CREDIT_CARD",
			"DEBIT_CARD",
			"CASH",
		];
		const actualKeys = Object.keys(PAYMENT_METHOD_LABELS);

		expect(actualKeys.sort()).toEqual(allowedKeys.sort());
	});

	it("should distinguish between credit and debit cards", () => {
		expect(PAYMENT_METHOD_LABELS.CREDIT_CARD).not.toBe(
			PAYMENT_METHOD_LABELS.DEBIT_CARD,
		);
		expect(PAYMENT_METHOD_LABELS.CREDIT_CARD).toContain("Crédito");
		expect(PAYMENT_METHOD_LABELS.DEBIT_CARD).toContain("Débito");
	});

	it("should use consistent formatting for card payments", () => {
		expect(PAYMENT_METHOD_LABELS.CREDIT_CARD).toContain("Cartão");
		expect(PAYMENT_METHOD_LABELS.DEBIT_CARD).toContain("Cartão");
	});
});
