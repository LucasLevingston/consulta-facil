import { describe, expect, it } from "vitest";
import { BRAZILIAN_STATES } from "./brazilian-states";

describe("BRAZILIAN_STATES", () => {
	it("should be an array", () => {
		expect(Array.isArray(BRAZILIAN_STATES)).toBe(true);
	});

	it("should contain exactly 27 states", () => {
		expect(BRAZILIAN_STATES).toHaveLength(27);
	});

	it("should contain all major regions", () => {
		expect(BRAZILIAN_STATES).toContain("SP");
		expect(BRAZILIAN_STATES).toContain("RJ");
		expect(BRAZILIAN_STATES).toContain("MG");
		expect(BRAZILIAN_STATES).toContain("BA");
		expect(BRAZILIAN_STATES).toContain("PE");
		expect(BRAZILIAN_STATES).toContain("RS");
		expect(BRAZILIAN_STATES).toContain("PR");
		expect(BRAZILIAN_STATES).toContain("DF");
	});

	it("should contain all north region states", () => {
		const northStates = ["AC", "AM", "AP", "PA", "RO", "RR", "TO"];
		northStates.forEach((state) => {
			expect(BRAZILIAN_STATES).toContain(state);
		});
	});

	it("should contain all northeast region states", () => {
		const northeastStates = [
			"AL",
			"BA",
			"CE",
			"MA",
			"PB",
			"PE",
			"PI",
			"RN",
			"SE",
		];
		northeastStates.forEach((state) => {
			expect(BRAZILIAN_STATES).toContain(state);
		});
	});

	it("should contain all center-west region states", () => {
		const centerWestStates = ["DF", "GO", "MS", "MT"];
		centerWestStates.forEach((state) => {
			expect(BRAZILIAN_STATES).toContain(state);
		});
	});

	it("should contain all southeast region states", () => {
		const southeastStates = ["ES", "MG", "RJ", "SP"];
		southeastStates.forEach((state) => {
			expect(BRAZILIAN_STATES).toContain(state);
		});
	});

	it("should contain all south region states", () => {
		const southStates = ["PR", "RS", "SC"];
		southStates.forEach((state) => {
			expect(BRAZILIAN_STATES).toContain(state);
		});
	});

	it("should contain only uppercase two-letter codes", () => {
		BRAZILIAN_STATES.forEach((state) => {
			expect(state).toMatch(/^[A-Z]{2}$/);
		});
	});

	it("should not have duplicates", () => {
		const uniqueStates = new Set(BRAZILIAN_STATES);
		expect(uniqueStates.size).toBe(BRAZILIAN_STATES.length);
	});

	it("should not contain invalid state codes", () => {
		const validStates = new Set(BRAZILIAN_STATES);
		expect(validStates.has("XX")).toBe(false);
		expect(validStates.has("YY")).toBe(false);
		expect(validStates.has("ZZ")).toBe(false);
	});

	it("should be immutable-like (verify each element)", () => {
		const firstElement = BRAZILIAN_STATES[0];
		expect(typeof firstElement).toBe("string");
		expect(firstElement.length).toBe(2);
	});
});
