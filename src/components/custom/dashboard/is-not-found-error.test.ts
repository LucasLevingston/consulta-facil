import { describe, expect, it } from "vitest";
import { isNotFoundError } from "./is-not-found-error";

describe("isNotFoundError", () => {
	it("is true for an HTTP 404 response", () => {
		expect(isNotFoundError({ response: { status: 404 } })).toBe(true);
	});

	it("is false for other statuses, plain errors and nullish values", () => {
		expect(isNotFoundError({ response: { status: 500 } })).toBe(false);
		expect(isNotFoundError(new Error("Network Error"))).toBe(false);
		expect(isNotFoundError(null)).toBe(false);
	});
});
