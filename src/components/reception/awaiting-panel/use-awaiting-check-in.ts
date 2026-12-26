"use client";

import { useQuery } from "@tanstack/react-query";
import { queueKeys } from "@/components/appointments/hooks";
import { appointmentCheckinRepository } from "@/features/appointments";

export function useAwaitingCheckIn() {
	return useQuery({
		queryKey: queueKeys.awaitingCheckIn,
		queryFn: () => appointmentCheckinRepository.getAwaitingCheckIn(),
		refetchInterval: 30_000,
		staleTime: 0,
	});
}
