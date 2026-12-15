import type { DayOfWeek, ProfessionalScheduleItem } from "@/features/schedule";

export type ScheduleValidationError =
	| { type: "no-active-day" }
	| { type: "invalid-time-range"; day: DayOfWeek };

export function validateScheduleRows(
	rows: ProfessionalScheduleItem[],
): ScheduleValidationError | null {
	const hasActiveDay = rows.some((r) => r.isActive);
	if (!hasActiveDay) {
		return { type: "no-active-day" };
	}
	for (const row of rows) {
		if (!row.isActive) continue;
		if (row.endTime <= row.startTime) {
			return { type: "invalid-time-range", day: row.dayOfWeek };
		}
	}
	return null;
}
