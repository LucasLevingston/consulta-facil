"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { conversationKeys } from "@/components/messaging/hooks";
import { messagingRepository } from "@/features/messaging";
import { getApiErrorMessage } from "@/lib/utils/get-api-error-message";

export function useStartConversation() {
	const queryClient = useQueryClient();
	return useMutation({
		onError: (error) =>
			toast.error(
				getApiErrorMessage(error, "Não foi possível iniciar a conversa."),
			),
		mutationFn: (professionalId: string) =>
			messagingRepository.getOrCreate(professionalId),
		onSuccess: () =>
			queryClient.invalidateQueries({ queryKey: conversationKeys.all }),
	});
}
