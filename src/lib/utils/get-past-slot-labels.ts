import { isSameDay } from "date-fns";
import type { TimeSlot } from "@/lib/types/time-slot";

/** Labels of the slots of `date` that already started. The API only books future times. */
export function getPastSlotLabels(
	slots: TimeSlot[],
	date: Date | undefined,
	now = new Date(),
): string[] {
	if (!date || !isSameDay(date, now)) return [];
	const minutesNow = now.getHours() * 60 + now.getMinutes();
	return slots
		.filter((slot) => slot.hours * 60 + slot.minutes <= minutesNow)
		.map((slot) => slot.label);
}
