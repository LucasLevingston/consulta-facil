import { SCHEDULE_LIMITS } from "@/constants/schedule-limits";
import type { DayOfWeek, ProfessionalScheduleItem } from "@/features/schedule";

export type ScheduleValidationError =
	| { type: "no-active-day" }
	| { type: "invalid-time-range"; day: DayOfWeek }
	| { type: "invalid-duration" }
	| { type: "invalid-break" };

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
	// The API checks these on every row, active or not, so the global settings are rejected here too.
	for (const row of rows) {
		const duration = row.consultationDurationMinutes;
		if (
			duration < SCHEDULE_LIMITS.durationMin ||
			duration > SCHEDULE_LIMITS.durationMax
		) {
			return { type: "invalid-duration" };
		}
		const pause = row.breakBetweenConsultationsMinutes;
		if (pause < SCHEDULE_LIMITS.breakMin || pause > SCHEDULE_LIMITS.breakMax) {
			return { type: "invalid-break" };
		}
	}
	return null;
}
