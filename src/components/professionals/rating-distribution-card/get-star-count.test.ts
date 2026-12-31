import { describe, expect, it } from "vitest";
import { getStarCount } from "./get-star-count";

describe("getStarCount", () => {
	it("returns the count stored under the star key", () => {
		expect(getStarCount({ "5": 8, "4": 2 }, 5)).toBe(8);
	});

	it("returns 0 when the star key is missing", () => {
		expect(getStarCount({ "5": 8 }, 1)).toBe(0);
	});

	it("returns 0 when the distribution is missing or null", () => {
		expect(getStarCount(undefined, 5)).toBe(0);
		expect(getStarCount(null, 5)).toBe(0);
	});
});
