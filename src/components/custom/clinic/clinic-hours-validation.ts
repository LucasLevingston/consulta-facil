import type { ClinicWorkingHoursItem } from "@/lib/schemas/schedule/clinic-working-hours-item.schema";
import { DAY_LABELS } from "@/lib/schemas/schedule/days-of-week.schema";

export function getClinicHoursError(
	rows: ClinicWorkingHoursItem[],
): string | null {
	const invalid = rows.find((r) => r.isOpen && r.closeTime <= r.openTime);
	if (!invalid) return null;
	return `${DAY_LABELS[invalid.dayOfWeek]}: o horário de fechamento deve ser depois do horário de abertura.`;
}
