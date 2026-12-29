"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { queueKeys } from "@/components/appointments/hooks/queue-keys";
import { appointmentWalkInApi } from "@/lib/api/appointments/appointment-walk-in.api";
import type { WalkInPayload } from "@/lib/schemas/appointment/walk-in-payload.types";

export function useRegisterWalkIn() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (data: WalkInPayload) => appointmentWalkInApi.register(data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: queueKeys.queue });
			queryClient.invalidateQueries({ queryKey: queueKeys.awaitingCheckIn });
		},
	});
}
