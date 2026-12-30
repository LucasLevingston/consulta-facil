"use client";

import { useQuery } from "@tanstack/react-query";
import { appointmentsRepository } from "@/features/appointments";
import { fetchAllPages } from "@/lib/utils/fetch-all-pages";
import { appointmentKeys } from "./appointment-keys";

export function usePatientAppointmentsList(userId: string) {
	return useQuery({
		queryKey: appointmentKeys.patientAllList(userId),
		queryFn: () =>
			fetchAllPages((page) =>
				appointmentsRepository.getByPatient(userId, page, 100),
			),
		enabled: !!userId,
	});
}
