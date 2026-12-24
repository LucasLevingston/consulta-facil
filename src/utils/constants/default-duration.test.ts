import { describe, expect, it } from "vitest";
import { DEFAULT_DURATION } from "./default-duration";

describe("DEFAULT_DURATION constant", () => {
	it("should be defined", () => {
		expect(DEFAULT_DURATION).toBeDefined();
	});

	it("should be a number", () => {
		expect(typeof DEFAULT_DURATION).toBe("number");
	});

	it("should equal 30", () => {
		expect(DEFAULT_DURATION).toBe(30);
	});

	it("should be positive", () => {
		expect(DEFAULT_DURATION).toBeGreaterThan(0);
	});

	it("should be an integer", () => {
		expect(Number.isInteger(DEFAULT_DURATION)).toBe(true);
	});

	it("should represent a reasonable duration in minutes", () => {
		expect(DEFAULT_DURATION).toBeGreaterThanOrEqual(15);
		expect(DEFAULT_DURATION).toBeLessThanOrEqual(120);
	});

	it("should be used to calculate appointment duration", () => {
		const startTime = 10;
		const endTime = startTime + DEFAULT_DURATION;
		expect(endTime).toBe(40);
	});

	it("should be convertible to milliseconds", () => {
		const durationMs = DEFAULT_DURATION * 60 * 1000;
		expect(durationMs).toBe(1800000);
	});

	it("should be convertible to seconds", () => {
		const durationSeconds = DEFAULT_DURATION * 60;
		expect(durationSeconds).toBe(1800);
	});

	it("should be convertible to hours", () => {
		const durationHours = DEFAULT_DURATION / 60;
		expect(durationHours).toBe(0.5);
	});

	it("should work in multiples for longer slots", () => {
		const twoSlots = DEFAULT_DURATION * 2;
		expect(twoSlots).toBe(60);
	});

	it("should maintain value in arithmetic operations", () => {
		expect(DEFAULT_DURATION + 15).toBe(45);
		expect(DEFAULT_DURATION - 10).toBe(20);
		expect(DEFAULT_DURATION * 2).toBe(60);
		expect(DEFAULT_DURATION / 3).toBeCloseTo(10);
	});
});
