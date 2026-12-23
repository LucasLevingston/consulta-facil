import { describe, expect, it } from "vitest";
import { validateCNPJ } from "./validate-cnpj";

describe("validateCNPJ", () => {
	it("accepts a valid CNPJ (plain digits)", () => {
		expect(validateCNPJ("11222333000181")).toBe(true);
	});

	it("accepts a valid CNPJ with formatting", () => {
		expect(validateCNPJ("11.222.333/0001-81")).toBe(true);
	});

	it("rejects all-same-digit CNPJs", () => {
		for (let d = 0; d <= 9; d++) {
			expect(validateCNPJ(String(d).repeat(14))).toBe(false);
		}
	});

	it("rejects CNPJ with wrong first check digit", () => {
		expect(validateCNPJ("11222333000191")).toBe(false);
	});

	it("rejects CNPJ with wrong second check digit", () => {
		expect(validateCNPJ("11222333000182")).toBe(false);
	});

	it("rejects CNPJ shorter than 14 digits", () => {
		expect(validateCNPJ("1122233300018")).toBe(false);
	});

	it("rejects CNPJ longer than 14 digits", () => {
		expect(validateCNPJ("112223330001810")).toBe(false);
	});

	it("rejects empty string", () => {
		expect(validateCNPJ("")).toBe(false);
	});

	it("accepts another known valid CNPJ", () => {
		expect(validateCNPJ("45997418000153")).toBe(true);
	});
});
