import { describe, expect, it } from "vitest";
import type { ProfessionalScheduleResponse } from "@/features/schedule";
import { DEFAULT_BREAK } from "@/utils/constants/default-break";
import { DEFAULT_DURATION } from "@/utils/constants/default-duration";
import { buildDefaultRow } from "./ScheduleEditor.utils";

describe("buildDefaultRow", () => {
	it("builds default weekday row with correct defaults", () => {
		const row = buildDefaultRow("MONDAY");
		expect(row.dayOfWeek).toBe("MONDAY");
		expect(row.startTime).toBe("08:00");
		expect(row.endTime).toBe("18:00");
		expect(row.consultationDurationMinutes).toBe(DEFAULT_DURATION);
		expect(row.breakBetweenConsultationsMinutes).toBe(DEFAULT_BREAK);
		expect(row.isActive).toBe(true);
	});

	it("sets isActive false for SATURDAY by default", () => {
		const row = buildDefaultRow("SATURDAY");
		expect(row.isActive).toBe(false);
	});

	it("sets isActive false for SUNDAY by default", () => {
		const row = buildDefaultRow("SUNDAY");
		expect(row.isActive).toBe(false);
	});

	it("uses saved schedule values when provided", () => {
		const saved = {
			startTime: "09:00",
			endTime: "17:00",
			consultationDurationMinutes: 60,
			breakBetweenConsultationsMinutes: 15,
			isActive: true,
		} as ProfessionalScheduleResponse;
		const row = buildDefaultRow("WEDNESDAY", saved);
		expect(row.startTime).toBe("09:00");
		expect(row.endTime).toBe("17:00");
		expect(row.consultationDurationMinutes).toBe(60);
		expect(row.breakBetweenConsultationsMinutes).toBe(15);
		expect(row.isActive).toBe(true);
	});

	it("saved value overrides weekend default for isActive", () => {
		const saved = {
			startTime: "10:00",
			endTime: "14:00",
			consultationDurationMinutes: 30,
			breakBetweenConsultationsMinutes: 0,
			isActive: true,
		} as ProfessionalScheduleResponse;
		const row = buildDefaultRow("SATURDAY", saved);
		expect(row.isActive).toBe(true);
	});
});
