"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { notificationsRepository } from "@/features/notifications";
import { notificationKeys } from "./notification-keys";

export function useMarkAllAsRead() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: () => notificationsRepository.markAllAsRead(),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: notificationKeys.all });
		},
		onError: () => {
			toast.error("Erro ao marcar notificações como lidas.");
		},
	});
}
