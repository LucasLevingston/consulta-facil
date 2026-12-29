"use client";

import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
	useCreateCheckout,
	usePlanCredit,
} from "@/components/custom/plans/hooks";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatBRL } from "@/utils/format-brl";
import type { PlanChangeConfirmProps } from "./plan-change-confirm.props";

export function PlanChangeConfirm({
	planId,
	planName,
	onCancel,
}: PlanChangeConfirmProps) {
	const checkout = useCreateCheckout();
	const { data: credit } = usePlanCredit(planId);

	function handleConfirm() {
		checkout.mutate(planId, {
			onError: () => toast.error("Erro ao iniciar checkout."),
		});
	}

	return (
		<Card>
			<CardContent className="space-y-3 pt-6">
				<p className="text-sm">
					Confirmar a troca para <strong>{planName}</strong>?
				</p>
				{credit && (
					<p className="text-sm text-muted-foreground">
						Crédito de {formatBRL(credit.creditValue)} ({credit.creditDays}{" "}
						dias) nesta troca. Primeira cobrança em{" "}
						{new Date(credit.firstChargeAt).toLocaleDateString("pt-BR")}.
					</p>
				)}
				<div className="flex gap-2">
					<Button onClick={handleConfirm} disabled={checkout.isPending}>
						{checkout.isPending && (
							<Loader2 className="mr-2 h-4 w-4 animate-spin" />
						)}
						Confirmar troca
					</Button>
					<Button
						variant="outline"
						onClick={onCancel}
						disabled={checkout.isPending}
					>
						Cancelar
					</Button>
				</div>
			</CardContent>
		</Card>
	);
}
