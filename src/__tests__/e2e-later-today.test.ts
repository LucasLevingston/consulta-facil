import { afterEach, describe, expect, it, vi } from "vitest";
import { canBookLaterToday, laterToday } from "../../e2e/helpers/factories";

function atLocal(hour: number, minute: number, second = 0): void {
	const d = new Date();
	d.setHours(hour, minute, second, 0);
	vi.setSystemTime(d);
}

describe("E2E laterToday helper", () => {
	afterEach(() => {
		vi.useRealTimers();
	});

	it("returns a time 15 minutes ahead when the day is young", () => {
		vi.useFakeTimers();
		atLocal(10, 0);
		expect(laterToday(15).slice(11, 16)).toBe("10:15");
		expect(canBookLaterToday()).toBe(true);
	});

	it("caps at 23:25 between 23:00 and 23:25 so the slot stays today", () => {
		vi.useFakeTimers();
		atLocal(23, 10);
		expect(laterToday(30).slice(11, 16)).toBe("23:25");
		expect(canBookLaterToday()).toBe(true);
	});

	it("never returns a past time after 23:25 (the old helper returned 23:25 itself)", () => {
		vi.useFakeTimers();
		atLocal(23, 40);
		expect(canBookLaterToday()).toBe(false);
	});

	it("reports no same-day slot from 23:25 until midnight", () => {
		vi.useFakeTimers();
		atLocal(23, 25, 0);
		expect(canBookLaterToday()).toBe(false);
		atLocal(23, 59, 59);
		expect(canBookLaterToday()).toBe(false);
	});
});
