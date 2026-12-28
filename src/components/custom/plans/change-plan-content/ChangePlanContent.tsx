"use client";

import { BadgeCheck, Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
	useCreateCheckout,
	useMySubscription,
} from "@/components/custom/plans/hooks";
import { PatientPlanNotice } from "@/components/custom/plans/patient-plan-notice";
import { PERIOD_LABELS_SHORT } from "@/components/custom/plans/plan-period.constants";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { usePlans } from "@/features/plans";
import { formatBRL } from "@/utils/format-brl";

export function ChangePlanContent() {
	const { data: plans } = usePlans();
	const { data: subscription } = useMySubscription();
	const checkout = useCreateCheckout();

	function handleSelect(planId: string) {
		checkout.mutate(planId, {
			onError: () => toast.error("Erro ao iniciar checkout."),
		});
	}

	return (
		<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
			<div className="col-span-full empty:hidden">
				<PatientPlanNotice />
			</div>
			{plans.map((plan) => {
				const isCurrent =
					subscription?.status === "ACTIVE" &&
					subscription.planId === plan.slug;
				// Com cancelamento agendado, o plano atual pode ser assinado de novo.
				const isLocked = isCurrent && !subscription.cancelAtPeriodEnd;
				// The API refuses a checkout for the free plan.
				const isFree = Number(plan.price) <= 0;
				return (
					<Card
						key={plan.id}
						className={isCurrent ? "border-primary ring-1 ring-primary" : ""}
					>
						<CardHeader className="pb-2">
							<div className="flex items-center justify-between">
								<CardTitle className="text-base">{plan.name}</CardTitle>
								{isCurrent && (
									<Badge className="gap-1">
										<BadgeCheck className="h-3 w-3" />
										Atual
									</Badge>
								)}
							</div>
							{plan.description && (
								<p className="text-xs text-muted-foreground">
									{plan.description}
								</p>
							)}
						</CardHeader>
						<CardContent>
							<p className="text-2xl font-bold">
								{formatBRL(plan.price)}
								<span className="text-sm font-normal text-muted-foreground">
									/
									{PERIOD_LABELS_SHORT[plan.billingPeriod] ??
										plan.billingPeriod}
								</span>
							</p>
						</CardContent>
						<CardFooter>
							{isFree ? (
								<Button className="w-full" variant="outline" disabled>
									{isLocked ? "Plano atual" : "Plano gratuito"}
								</Button>
							) : (
								<Button
									className="w-full"
									variant={isLocked ? "outline" : "default"}
									disabled={isLocked || checkout.isPending}
									onClick={() => handleSelect(plan.id)}
								>
									{checkout.isPending && !isLocked ? (
										<Loader2 className="h-4 w-4 animate-spin mr-2" />
									) : null}
									{isLocked ? "Plano atual" : "Selecionar"}
								</Button>
							)}
						</CardFooter>
					</Card>
				);
			})}
		</div>
	);
}
