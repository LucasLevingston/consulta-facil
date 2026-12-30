import type { BusySlot } from "@/lib/schemas/appointment/busy-slot.schema";
import type { TimeSlot } from "@/lib/types/time-slot";

/**
 * Labels of the slots whose new appointment, occupying [start, start + slotDuration + breakMinutes),
 * overlaps any busy interval of the day. Mirrors the API, which blocks the break after the new appointment.
 */
export function getBusySlotLabels(
	slots: TimeSlot[],
	busy: BusySlot[],
	slotDuration: number,
	breakMinutes = 0,
): Set<string> {
	const intervals = busy.map((b) => {
		const date = new Date(b.scheduledAt);
		const start = date.getHours() * 60 + date.getMinutes();
		return { start, end: start + b.durationMinutes };
	});
	return new Set(
		slots
			.filter((slot) => {
				const start = slot.hours * 60 + slot.minutes;
				const end = start + slotDuration + breakMinutes;
				return intervals.some((i) => start < i.end && i.start < end);
			})
			.map((slot) => slot.label),
	);
}
