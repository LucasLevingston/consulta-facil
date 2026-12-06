"use client";

import { BadgeCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { usePermission } from "@/components/auth/hooks";
import PageHeader from "@/components/custom/page-header";
import { SuspenseBoundary } from "@/components/custom/suspense-boundary/suspense-boundary";
import { UsageStatsContent } from "./usage-stats-content";

export function AdminUsageView() {
	const { can } = usePermission();
	const router = useRouter();

	useEffect(() => {
		if (!can("admin:access")) router.push("/dashboard");
	}, [can, router]);

	return (
		<div className="space-y-6">
			<PageHeader
				title="Uso da Plataforma"
				description="Métricas e estatísticas gerais do sistema."
				icon={<BadgeCheck className="h-6 w-6" />}
			/>

			<SuspenseBoundary>
				<UsageStatsContent />
			</SuspenseBoundary>
		</div>
	);
}
