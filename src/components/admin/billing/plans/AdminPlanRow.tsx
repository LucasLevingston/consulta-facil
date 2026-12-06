"use client";

import { BadgeCheck, Loader2, PowerOff } from "lucide-react";
import { PERIOD_LABELS } from "@/components/custom/plans/plan-period.constants";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import { formatBRL } from "@/utils/format-brl";
import type { AdminPlanRowProps } from "./AdminPlanRow.types";

export function AdminPlanRow({
	plan,
	isDeactivating,
	onDeactivate,
}: AdminPlanRowProps) {
	return (
		<TableRow>
			<TableCell className="font-medium">{plan.name}</TableCell>
			<TableCell className="font-mono text-sm text-muted-foreground">
				{plan.slug}
			</TableCell>
			<TableCell>
				<Badge variant="secondary">{plan.tier}</Badge>
			</TableCell>
			<TableCell>
				{PERIOD_LABELS[plan.billingPeriod] ?? plan.billingPeriod}
			</TableCell>
			<TableCell>{formatBRL(plan.price)}</TableCell>
			<TableCell>
				{plan.maxAppointments != null ? plan.maxAppointments : "Ilimitado"}
			</TableCell>
			<TableCell>
				<Badge
					variant={plan.status === "ACTIVE" ? "default" : "outline"}
					className="gap-1"
				>
					{plan.status === "ACTIVE" ? <BadgeCheck className="h-3 w-3" /> : null}
					{plan.status === "ACTIVE" ? "Ativo" : "Inativo"}
				</Badge>
			</TableCell>
			<TableCell>
				{plan.status === "ACTIVE" && (
					<Button
						size="sm"
						variant="ghost"
						onClick={() => onDeactivate(plan)}
						disabled={isDeactivating}
						className="text-destructive hover:text-destructive gap-1.5"
					>
						{isDeactivating ? (
							<Loader2 className="h-3.5 w-3.5 animate-spin" />
						) : (
							<PowerOff className="h-3.5 w-3.5" />
						)}
						Desativar
					</Button>
				)}
			</TableCell>
		</TableRow>
	);
}
