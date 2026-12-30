import { describe, expect, it } from "vitest";
import type { ProfessionalScheduleItem } from "@/features/schedule";
import { validateScheduleRows } from "./validate-schedule-rows";

function makeRow(
	overrides: Partial<ProfessionalScheduleItem>,
): ProfessionalScheduleItem {
	return {
		id: "1",
		dayOfWeek: "MONDAY",
		startTime: "08:00",
		endTime: "18:00",
		isActive: true,
		consultationDurationMinutes: 30,
		breakBetweenConsultationsMinutes: 0,
		professionalId: "p1",
		...overrides,
	} as ProfessionalScheduleItem;
}

describe("validateScheduleRows", () => {
	it("returns null when schedule is valid", () => {
		const rows = [makeRow({}), makeRow({ dayOfWeek: "TUESDAY" })];
		expect(validateScheduleRows(rows)).toBeNull();
	});

	it("returns no-active-day error when all rows inactive", () => {
		const rows = [
			makeRow({ isActive: false }),
			makeRow({ dayOfWeek: "TUESDAY", isActive: false }),
		];
		const result = validateScheduleRows(rows);
		expect(result).toEqual({ type: "no-active-day" });
	});

	it("returns no-active-day error for empty array", () => {
		const result = validateScheduleRows([]);
		expect(result).toEqual({ type: "no-active-day" });
	});

	it("returns invalid-time-range when endTime equals startTime", () => {
		const rows = [makeRow({ startTime: "08:00", endTime: "08:00" })];
		const result = validateScheduleRows(rows);
		expect(result).toEqual({ type: "invalid-time-range", day: "MONDAY" });
	});

	it("returns invalid-time-range when endTime is before startTime", () => {
		const rows = [makeRow({ startTime: "18:00", endTime: "08:00" })];
		const result = validateScheduleRows(rows);
		expect(result).toEqual({ type: "invalid-time-range", day: "MONDAY" });
	});

	it("ignores inactive rows with invalid time range", () => {
		const rows = [
			makeRow({ isActive: false, startTime: "18:00", endTime: "08:00" }),
			makeRow({ dayOfWeek: "TUESDAY", startTime: "08:00", endTime: "18:00" }),
		];
		expect(validateScheduleRows(rows)).toBeNull();
	});

	it("returns the day of the first invalid row", () => {
		const rows = [
			makeRow({ dayOfWeek: "MONDAY", startTime: "08:00", endTime: "18:00" }),
			makeRow({ dayOfWeek: "TUESDAY", startTime: "17:00", endTime: "09:00" }),
		];
		const result = validateScheduleRows(rows);
		expect(result).toEqual({ type: "invalid-time-range", day: "TUESDAY" });
	});
});

describe("validateScheduleRows limits (mirror the API)", () => {
	it("rejects a consultation duration below 5 minutes even on an inactive day", () => {
		const rows = [
			makeRow({ consultationDurationMinutes: 0 }),
			makeRow({
				dayOfWeek: "TUESDAY",
				isActive: false,
				consultationDurationMinutes: 0,
			}),
		];
		expect(validateScheduleRows(rows)).toEqual({ type: "invalid-duration" });
	});

	it("rejects a consultation duration above 480 minutes", () => {
		const rows = [makeRow({ consultationDurationMinutes: 500 })];
		expect(validateScheduleRows(rows)).toEqual({ type: "invalid-duration" });
	});

	it("rejects a break above 120 minutes", () => {
		const rows = [makeRow({ breakBetweenConsultationsMinutes: 121 })];
		expect(validateScheduleRows(rows)).toEqual({ type: "invalid-break" });
	});

	it("rejects a negative break", () => {
		const rows = [makeRow({ breakBetweenConsultationsMinutes: -5 })];
		expect(validateScheduleRows(rows)).toEqual({ type: "invalid-break" });
	});

	it("accepts the boundary values 5, 480 and 0, 120", () => {
		expect(
			validateScheduleRows([
				makeRow({
					consultationDurationMinutes: 5,
					breakBetweenConsultationsMinutes: 0,
				}),
				makeRow({
					dayOfWeek: "TUESDAY",
					consultationDurationMinutes: 480,
					breakBetweenConsultationsMinutes: 120,
				}),
			]),
		).toBeNull();
	});
});
