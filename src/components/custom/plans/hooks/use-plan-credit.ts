"use client";

import { useQuery } from "@tanstack/react-query";
import { subscriptionsRepository } from "@/features/subscriptions";

/** Crédito da troca para o plano; sem crédito (null) a tela não mostra nada. */
export function usePlanCredit(planId: string | null) {
	return useQuery({
		queryKey: ["subscriptions", "credit", planId],
		queryFn: async () => {
			const credit = await subscriptionsRepository.getCredit(planId as string);
			return credit && credit.creditValue > 0 ? credit : null;
		},
		enabled: !!planId,
		retry: false,
	});
}
