"use client";

import { useQuery } from "@tanstack/react-query";
import { appointmentsRepository } from "@/features/appointments";
import { appointmentKeys } from "./appointment-keys";

export function useAllAdminAppointments(page = 0, size = 100, enabled = false) {
	return useQuery({
		queryKey: appointmentKeys.adminAll(page, size),
		queryFn: () => appointmentsRepository.getAll(page, size),
		enabled,
	});
}
