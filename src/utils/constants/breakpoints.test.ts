import { describe, expect, it } from "vitest";
import { MOBILE_BREAKPOINT } from "./breakpoints";

describe("MOBILE_BREAKPOINT constant", () => {
	it("should be defined", () => {
		expect(MOBILE_BREAKPOINT).toBeDefined();
	});

	it("should be a number", () => {
		expect(typeof MOBILE_BREAKPOINT).toBe("number");
	});

	it("should equal 768", () => {
		expect(MOBILE_BREAKPOINT).toBe(768);
	});

	it("should be positive", () => {
		expect(MOBILE_BREAKPOINT).toBeGreaterThan(0);
	});

	it("should be an integer", () => {
		expect(Number.isInteger(MOBILE_BREAKPOINT)).toBe(true);
	});

	it("should represent a reasonable mobile breakpoint", () => {
		expect(MOBILE_BREAKPOINT).toBeGreaterThanOrEqual(320);
		expect(MOBILE_BREAKPOINT).toBeLessThanOrEqual(1024);
	});

	it("should be used for responsive design comparison", () => {
		const screenWidth = 500;
		const isMobile = screenWidth < MOBILE_BREAKPOINT;
		expect(isMobile).toBe(true);
	});

	it("should return false for desktop widths", () => {
		const screenWidth = 1920;
		const isMobile = screenWidth < MOBILE_BREAKPOINT;
		expect(isMobile).toBe(false);
	});

	it("should return true for tablet widths below breakpoint", () => {
		const screenWidth = 600;
		const isMobile = screenWidth < MOBILE_BREAKPOINT;
		expect(isMobile).toBe(true);
	});

	it("should return false for tablet widths at or above breakpoint", () => {
		const screenWidth = 768;
		const isMobile = screenWidth < MOBILE_BREAKPOINT;
		expect(isMobile).toBe(false);
	});

	it("should maintain value in arithmetic operations", () => {
		expect(MOBILE_BREAKPOINT + 32).toBe(800);
		expect(MOBILE_BREAKPOINT - 68).toBe(700);
		expect(MOBILE_BREAKPOINT / 2).toBe(384);
	});

	it("should work with media query logic", () => {
		const minWidth = 320;
		const maxWidth = MOBILE_BREAKPOINT;
		expect(minWidth < maxWidth).toBe(true);
	});
});
