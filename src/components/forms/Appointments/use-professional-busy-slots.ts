"use client";

import { useQuery } from "@tanstack/react-query";
import { format, startOfDay } from "date-fns";
import { appointmentsRepository } from "@/features/appointments";

/** Occupied slots of a professional for one day. Patients may read this; past days are not queried (the API returns 400). */
export function useProfessionalBusySlots(
	professionalId: string,
	date: Date | undefined,
) {
	const day = date ? format(date, "yyyy-MM-dd") : "";
	const isPastDay = date
		? startOfDay(date).getTime() < startOfDay(new Date()).getTime()
		: true;
	return useQuery({
		queryKey: ["appointments", "busy-slots", professionalId, day],
		queryFn: () =>
			appointmentsRepository.getBusySlots(professionalId, day, day),
		enabled: !!professionalId && !!date && !isPastDay,
	});
}
