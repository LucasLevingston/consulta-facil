"use client";

import { useQuery } from "@tanstack/react-query";
import { appointmentsRepository } from "@/features/appointments";
import { fetchAllPages } from "@/lib/utils/fetch-all-pages";
import { appointmentKeys } from "./appointment-keys";

export function useAllAdminAppointmentsList(enabled = false) {
	return useQuery({
		queryKey: appointmentKeys.adminAllList(),
		queryFn: () =>
			fetchAllPages((page) => appointmentsRepository.getAll(page, 100)),
		enabled,
	});
}
