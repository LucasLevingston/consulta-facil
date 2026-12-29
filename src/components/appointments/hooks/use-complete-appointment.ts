"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { appointmentLifecycleRepository } from "@/features/appointments";
import { getApiErrorMessage } from "@/lib/utils/get-api-error-message";
import { appointmentKeys } from "./appointment-keys";

export function useCompleteAppointment() {
	const queryClient = useQueryClient();
	return useMutation({
		onError: (error) =>
			toast.error(
				getApiErrorMessage(error, "Não foi possível concluir a consulta."),
			),
		mutationFn: (id: string) => appointmentLifecycleRepository.complete(id),
		onSuccess: () =>
			queryClient.invalidateQueries({ queryKey: appointmentKeys.all }),
	});
}
