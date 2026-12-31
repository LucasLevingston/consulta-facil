import { describe, expect, it } from "vitest";
import { parseBrlAmount } from "./parse-brl-amount";

describe("parseBrlAmount", () => {
	it.each([
		["1.500", 1500],
		["1.500,50", 1500.5],
		["1.500.000,00", 1500000],
		["12,5", 12.5],
		["150", 150],
		["150,00", 150],
	])("reads %s as %d", (raw, expected) => {
		expect(parseBrlAmount(raw)).toBe(expected);
	});

	it.each(["", "abc", "1.5.00"])("returns NaN for %j", (raw) => {
		expect(Number.isNaN(parseBrlAmount(raw))).toBe(true);
	});
});
