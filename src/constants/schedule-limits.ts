/** Limits for consultation settings. They mirror ScheduleInputValidator in the API. */
export const SCHEDULE_LIMITS = {
	durationMin: 5,
	durationMax: 480,
	breakMin: 0,
	breakMax: 120,
} as const;
