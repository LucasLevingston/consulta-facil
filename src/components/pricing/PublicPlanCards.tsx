"use client";

import { useQuery } from "@tanstack/react-query";
import { getPublicPlans } from "@/lib/api/billing/public-plans.api";
import { PricingCard } from "./PricingCard";

/** Plan cards with the names, prices and features registered in the API. */
export function PublicPlanCards() {
	const { data: plans, isPending } = useQuery({
		queryKey: ["public-plans"],
		queryFn: getPublicPlans,
		staleTime: 1000 * 60 * 10,
	});

	if (isPending) {
		return (
			<p className="text-center text-sm text-muted-foreground">
				Carregando planos...
			</p>
		);
	}

	if (!plans?.length) {
		return (
			<p className="text-center text-sm text-muted-foreground">
				Não foi possível carregar os planos. Tente novamente em instantes.
			</p>
		);
	}

	return (
		<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
			{plans.map((plan) => (
				<PricingCard
					key={plan.name}
					name={plan.name}
					monthlyPrice={plan.monthlyPrice}
					features={plan.features}
					isPopular={plan.tier === "PRO"}
				/>
			))}
		</div>
	);
}
