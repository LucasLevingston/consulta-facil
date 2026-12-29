"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { appointmentKeys } from "@/components/appointments/hooks";
import { appointmentVideoRepository } from "@/features/appointments";
import { getApiErrorMessage } from "@/lib/utils/get-api-error-message";

export function useGenerateMeetLink() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id: string) => appointmentVideoRepository.generateMeetLink(id),
		onError: (error) =>
			toast.error(
				getApiErrorMessage(
					error,
					"Não foi possível gerar o link da videochamada.",
				),
			),
		onSuccess: () =>
			queryClient.invalidateQueries({ queryKey: appointmentKeys.all }),
	});
}
