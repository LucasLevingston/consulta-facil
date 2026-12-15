"use client";

import { BadgePercent } from "lucide-react";
import { CommissionTable } from "@/components/billing/commission-table";
import PageHeader from "@/components/custom/page-header";
import { SuspenseBoundary } from "@/components/custom/suspense-boundary/suspense-boundary";
import { useAdminCommissions } from "./use-admin-commissions";

function AdminCommissionsContent() {
	const { data: commissions } = useAdminCommissions();

	return (
		<div className="space-y-6 p-6">
			<PageHeader
				title="Comissões"
				description="Comissões do programa de indicação."
				count={commissions.length}
				countLabel="comissão"
				countLabelPlural="comissões"
				icon={<BadgePercent className="h-6 w-6" />}
			/>
			<CommissionTable commissions={commissions} />
		</div>
	);
}

export function CommissionsView() {
	return (
		<SuspenseBoundary>
			<AdminCommissionsContent />
		</SuspenseBoundary>
	);
}
