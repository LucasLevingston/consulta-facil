"use client";

import { useQuery } from "@tanstack/react-query";
import { ErrorState } from "@/components/custom/error-state/error-state";
import { apiPlanToUiPlan } from "@/components/custom/plans/Plans/Plans.utils";
import { Skeleton } from "@/components/ui/skeleton";
import { billingPlansRepository } from "@/features/billing/repositories/billing-plans.repository";
import { PricingCard } from "./PricingCard";

type Props = {
	/** Leaves the clinic plans out. */
	professionalOnly?: boolean;
};

/** The plans for sale, as the API has them. */
export function PublicPlans({ professionalOnly }: Props) {
	const { data, isError, refetch } = useQuery({
		queryKey: ["plans"],
		queryFn: billingPlansRepository.getActivePlans,
		staleTime: 1000 * 60 * 10,
	});

	if (isError) {
		return (
			<ErrorState
				message="Não foi possível carregar os planos."
				onRetry={() => refetch()}
			/>
		);
	}

	if (!data) return <Skeleton className="h-96 w-full rounded-3xl" />;

	const plans = data
		.filter((plan) => !professionalOnly || plan.tier !== "CLINIC")
		.sort((a, b) => a.displayOrder - b.displayOrder);

	if (plans.length === 0) {
		return (
			<p className="text-center text-sm text-muted-foreground">
				Nenhum plano disponível no momento.
			</p>
		);
	}

	return (
		<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
			{plans.map((plan) => (
				<PricingCard key={plan.id} plan={apiPlanToUiPlan(plan, null)} />
			))}
		</div>
	);
}
