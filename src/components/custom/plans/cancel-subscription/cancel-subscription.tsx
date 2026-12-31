"use client";

import { useQuery } from "@tanstack/react-query";
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
	AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { subscriptionsRepository } from "@/features/subscriptions";
import { useCancelSubscription } from "./use-cancel-subscription";

export function CancelSubscription() {
	const { data: subscription } = useQuery({
		queryKey: ["subscriptions", "me"],
		queryFn: subscriptionsRepository.getMy,
		retry: false,
	});
	const cancel = useCancelSubscription();

	// The free plan has nothing to cancel.
	if (!subscription || subscription.planId === "free") return null;
	if (subscription.status !== "ACTIVE" && subscription.status !== "PENDING") {
		return null;
	}

	if (subscription.cancelAtPeriodEnd) {
		const until = subscription.expiresAt
			? ` O acesso continua até ${new Date(subscription.expiresAt).toLocaleDateString("pt-BR")}.`
			: "";
		return (
			<p role="status" className="text-sm text-muted-foreground">
				Cancelamento agendado. Não haverá novas cobranças.{until}
			</p>
		);
	}

	return (
		<AlertDialog>
			<AlertDialogTrigger asChild>
				<Button
					variant="outline"
					className="text-destructive"
					disabled={cancel.isPending}
				>
					{cancel.isPending ? "Cancelando..." : "Cancelar assinatura"}
				</Button>
			</AlertDialogTrigger>
			<AlertDialogContent>
				<AlertDialogHeader>
					<AlertDialogTitle>Cancelar assinatura?</AlertDialogTitle>
					<AlertDialogDescription>
						As cobranças são interrompidas. O período já pago continua valendo
						até o vencimento.
					</AlertDialogDescription>
				</AlertDialogHeader>
				<AlertDialogFooter>
					<AlertDialogCancel>Manter assinatura</AlertDialogCancel>
					<AlertDialogAction
						disabled={cancel.isPending}
						onClick={() => cancel.mutate()}
					>
						{cancel.isPending ? "Cancelando..." : "Confirmar cancelamento"}
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}
