import { describe, expect, it } from "vitest";
import { validateCPF } from "./validate-cpf";

describe("validateCPF", () => {
	it("accepts a valid CPF (plain digits)", () => {
		expect(validateCPF("11144477735")).toBe(true);
	});

	it("accepts a valid CPF with formatting", () => {
		expect(validateCPF("111.444.777-35")).toBe(true);
	});

	it("rejects all-same-digit CPFs (000...0 through 999...9)", () => {
		for (let d = 0; d <= 9; d++) {
			expect(validateCPF(String(d).repeat(11))).toBe(false);
		}
	});

	it("rejects CPF with wrong first check digit", () => {
		expect(validateCPF("11144477745")).toBe(false);
	});

	it("rejects CPF with wrong second check digit", () => {
		expect(validateCPF("11144477736")).toBe(false);
	});

	it("rejects CPF shorter than 11 digits", () => {
		expect(validateCPF("1114447773")).toBe(false);
	});

	it("rejects CPF longer than 11 digits", () => {
		expect(validateCPF("111444777350")).toBe(false);
	});

	it("rejects empty string", () => {
		expect(validateCPF("")).toBe(false);
	});

	it("rejects string with only non-digits", () => {
		expect(validateCPF("...-.")).toBe(false);
	});

	it("accepts another valid CPF", () => {
		expect(validateCPF("52998224725")).toBe(true);
	});
});
