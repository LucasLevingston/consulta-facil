"use client";

import { BadgeCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { usePermission } from "@/components/auth/hooks";
import PageHeader from "@/components/custom/page-header";
import { SuspenseBoundary } from "@/components/custom/suspense-boundary/suspense-boundary";
import { useUserStore } from "@/store/useUserStore";
import { UsageStatsContent } from "./usage-stats-content";

export function AdminUsageView() {
	const { can } = usePermission();
	const { isLoading } = useUserStore();
	const router = useRouter();

	useEffect(() => {
		if (isLoading) return;
		if (!can("admin:access")) router.push("/dashboard");
	}, [can, router, isLoading]);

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
