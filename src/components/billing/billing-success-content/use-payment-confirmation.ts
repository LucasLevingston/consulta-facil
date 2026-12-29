"use client";

import { useQuery } from "@tanstack/react-query";
import { appointmentKeys } from "@/components/appointments/hooks";
import { appointmentsRepository } from "@/features/appointments";
import { subscriptionsRepository } from "@/features/subscriptions";

const POLL_INTERVAL_MS = 3000;
const MAX_CHECKS = 10;

/**
 * The gateway redirect is not proof of payment: the URL can be opened by anyone and the
 * webhook may arrive later, so the screen only confirms what the API reports.
 */
export function usePaymentConfirmation(
	appointmentId: string | null,
	planId: string | null,
) {
	return useQuery({
		queryKey: appointmentId
			? appointmentKeys.detail(appointmentId)
			: ["subscriptions", "me"],
		queryFn: async () => {
			if (appointmentId) {
				return appointmentsRepository.getById(appointmentId);
			}
			return subscriptionsRepository.getMy();
		},
		select: (data) => {
			if (!data) return false;
			if ("paymentStatus" in data) return data.paymentStatus === "PAID";
			if (!("planId" in data) || data.status !== "ACTIVE") return false;
			return planId ? data.planId === planId : data.planId !== "free";
		},
		retry: false,
		staleTime: 0,
		refetchInterval: (query) => {
			const { dataUpdateCount, errorUpdateCount } = query.state;
			return dataUpdateCount + errorUpdateCount < MAX_CHECKS
				? POLL_INTERVAL_MS
				: false;
		},
	});
}
