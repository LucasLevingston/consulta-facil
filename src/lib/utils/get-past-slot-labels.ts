import { format } from "date-fns";
import type { TimeSlot } from "@/lib/types/time-slot";
import { getFortalezaClock } from "@/lib/utils/get-fortaleza-clock";

/** Labels of the slots of `date` that already started in America/Fortaleza. The API only books future times. */
export function getPastSlotLabels(
	slots: TimeSlot[],
	date: Date | undefined,
	now = new Date(),
): string[] {
	if (!date) return [];
	const clock = getFortalezaClock(now);
	const day = format(date, "yyyy-MM-dd");
	if (day !== clock.ymd) return [];
	return slots
		.filter((slot) => slot.hours * 60 + slot.minutes <= clock.minutes)
		.map((slot) => slot.label);
}
