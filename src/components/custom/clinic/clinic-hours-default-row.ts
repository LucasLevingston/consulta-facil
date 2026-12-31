import type {
	ClinicWorkingHoursItem,
	ClinicWorkingHoursResponse,
	DayOfWeek,
} from "@/features/schedule";

export function buildDefaultHoursRow(
	day: DayOfWeek,
	saved?: ClinicWorkingHoursResponse,
): ClinicWorkingHoursItem {
	if (saved)
		return {
			dayOfWeek: day,
			openTime: saved.openTime,
			closeTime: saved.closeTime,
			isOpen: saved.isOpen,
		};
	const isWeekend = day === "SATURDAY" || day === "SUNDAY";
	return {
		dayOfWeek: day,
		openTime: "08:00",
		closeTime: "18:00",
		isOpen: !isWeekend,
	};
}
