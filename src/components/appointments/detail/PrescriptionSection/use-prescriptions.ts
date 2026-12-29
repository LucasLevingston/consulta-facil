"use client";

import { useQuery } from "@tanstack/react-query";
import { prescriptionApi } from "@/lib/api/prescription/prescription.api";
import { prescriptionKeys } from "./prescription-keys";

export function usePrescriptions(appointmentId: string) {
	return useQuery({
		queryKey: prescriptionKeys.byAppointment(appointmentId),
		queryFn: () => prescriptionApi.listByAppointment(appointmentId),
		enabled: !!appointmentId,
		retry: false,
	});
}
