"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { prescriptionApi } from "@/lib/api/prescription/prescription.api";
import type { PrescriptionInput } from "@/lib/schemas/prescription/prescription.schema";
import { prescriptionKeys } from "./prescription-keys";

export function useIssuePrescription(appointmentId: string) {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (data: PrescriptionInput) =>
			prescriptionApi.issue(appointmentId, data),
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: prescriptionKeys.byAppointment(appointmentId),
			});
		},
	});
}
