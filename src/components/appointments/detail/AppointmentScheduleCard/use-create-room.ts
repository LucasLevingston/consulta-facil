"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { appointmentKeys } from "@/components/appointments/hooks";
import { videoRepository } from "@/features/video";

export function useCreateRoom() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (appointmentId: string) =>
			videoRepository.createRoom(appointmentId),
		onSuccess: (_data, appointmentId) => {
			queryClient.invalidateQueries({
				queryKey: appointmentKeys.detail(appointmentId),
			});
			// The cached room token may hold the "unavailable" state from before the room existed.
			queryClient.invalidateQueries({
				queryKey: ["video-room", appointmentId],
			});
		},
	});
}
