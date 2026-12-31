"use client";

import { useQuery } from "@tanstack/react-query";
import { appointmentsRepository } from "@/features/appointments";
import { fetchAllPages } from "@/lib/utils/fetch-all-pages";
import { appointmentKeys } from "./appointment-keys";

export function useProfessionalAppointmentsList(professionalId: string) {
	return useQuery({
		queryKey: appointmentKeys.professionalAllList(professionalId),
		queryFn: () =>
			fetchAllPages((page) =>
				appointmentsRepository.getByProfessional(professionalId, page, 100),
			),
		enabled: !!professionalId,
	});
}
