"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { notificationsRepository } from "@/features/notifications";
import { useUserStore } from "@/store/useUserStore";
import { notificationKeys } from "./notification-keys";

export function useAcceptInvite() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id: string) => notificationsRepository.acceptInvite(id),
		onSuccess: async () => {
			queryClient.invalidateQueries({ queryKey: notificationKeys.all });
			queryClient.invalidateQueries({ queryKey: ["clinics"] });
			// Accepting a RECEPTIONIST_INVITE changes the user's role (PATIENT -> RECEPTIONIST).
			await useUserStore.getState().loadUser();
		},
	});
}
