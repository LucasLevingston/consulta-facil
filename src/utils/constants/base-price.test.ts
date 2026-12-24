import { describe, expect, it } from "vitest";
import { BASE_PRICE } from "./base-price";

describe("BASE_PRICE constant", () => {
	it("should be defined", () => {
		expect(BASE_PRICE).toBeDefined();
	});

	it("should be a number", () => {
		expect(typeof BASE_PRICE).toBe("number");
	});

	it("should equal 700", () => {
		expect(BASE_PRICE).toBe(700);
	});

	it("should be positive", () => {
		expect(BASE_PRICE).toBeGreaterThan(0);
	});

	it("should be an integer", () => {
		expect(Number.isInteger(BASE_PRICE)).toBe(true);
	});

	it("should be used for price calculation", () => {
		const quantity = 2;
		const total = BASE_PRICE * quantity;
		expect(total).toBe(1400);
	});

	it("should work with decimal quantities", () => {
		const quantity = 1.5;
		const total = BASE_PRICE * quantity;
		expect(total).toBe(1050);
	});

	it("should be consistent when imported multiple times", () => {
		const BASE_PRICE_COPY = 700;
		expect(BASE_PRICE).toBe(BASE_PRICE_COPY);
	});

	it("should maintain value in arithmetic operations", () => {
		expect(BASE_PRICE + 50).toBe(750);
		expect(BASE_PRICE - 100).toBe(600);
		expect(BASE_PRICE / 2).toBe(350);
	});
});
