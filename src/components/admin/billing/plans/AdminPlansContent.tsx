"use client";

import { Layers } from "lucide-react";
import { toast } from "sonner";
import PageHeader from "@/components/custom/page-header";
import {
	Table,
	TableBody,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import type { PlanResponse } from "@/features/plans";
import { useAdminDeactivatePlan, useAdminPlans } from "@/features/plans";
import { AdminPlanRow } from "./AdminPlanRow";

export function AdminPlansContent() {
	const { data: plans } = useAdminPlans();
	const deactivate = useAdminDeactivatePlan();

	function handleDeactivate(plan: PlanResponse) {
		deactivate.mutate(plan.id, {
			onSuccess: () => toast.success(`Plano "${plan.name}" desativado.`),
			onError: () => toast.error("Erro ao desativar plano."),
		});
	}

	return (
		<div className="space-y-6 p-6">
			<PageHeader
				title="Planos"
				description="Planos de assinatura disponíveis na plataforma."
				count={plans.length}
				countLabel="plano"
				icon={<Layers className="h-6 w-6" />}
			/>

			{plans.length === 0 ? (
				<p className="text-sm text-muted-foreground text-center py-12">
					Nenhum plano cadastrado.
				</p>
			) : (
				<Table>
					<TableHeader>
						<TableRow>
							<TableHead>Nome</TableHead>
							<TableHead>Slug</TableHead>
							<TableHead>Tier</TableHead>
							<TableHead>Período</TableHead>
							<TableHead>Preço</TableHead>
							<TableHead>Max Consultas</TableHead>
							<TableHead>Status</TableHead>
							<TableHead>Ações</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{plans.map((plan) => (
							<AdminPlanRow
								key={plan.id}
								plan={plan}
								isDeactivating={deactivate.isPending}
								onDeactivate={handleDeactivate}
							/>
						))}
					</TableBody>
				</Table>
			)}
		</div>
	);
}
