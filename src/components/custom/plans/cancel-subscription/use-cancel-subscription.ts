"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { subscriptionsRepository } from "@/features/subscriptions";
import { getApiErrorMessage } from "@/lib/utils/get-api-error-message";

export function useCancelSubscription() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: subscriptionsRepository.cancel,
		onSuccess: () => {
			toast.success("Cancelamento registrado.");
			return queryClient.invalidateQueries({
				queryKey: ["subscriptions", "me"],
			});
		},
		onError: (error) =>
			toast.error(
				getApiErrorMessage(error, "Não foi possível cancelar a assinatura."),
			),
	});
}
