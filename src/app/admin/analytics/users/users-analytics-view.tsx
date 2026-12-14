"use client";

import { Users } from "lucide-react";
import { useState } from "react";
import { AnalyticsDonutChart } from "@/components/analytics/charts/AnalyticsDonutChart";
import { AnalyticsLineChart } from "@/components/analytics/charts/AnalyticsLineChart";
import { analyticsKeys } from "@/components/analytics/hooks";
import { KpiCard } from "@/components/analytics/kpi-card";
import { AnalyticsPeriodSelect } from "@/components/analytics/professional-analytics/AnalyticsPeriodSelect";
import PageHeader from "@/components/custom/page-header";
import { SuspenseBoundary } from "@/components/custom/suspense-boundary/suspense-boundary";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AnalyticsPeriod } from "@/features/analytics";
import { useUserAnalytics } from "./use-user-analytics";

interface Props {
	period: AnalyticsPeriod;
}

function UserAnalyticsContent({ period }: Props) {
	const { data } = useUserAnalytics(period);

	return (
		<>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
				{data.kpis.map((kpi) => (
					<KpiCard key={kpi.label} kpi={kpi} />
				))}
			</div>

			<div className="grid gap-4 md:grid-cols-2">
				<Card>
					<CardHeader>
						<CardTitle className="text-base">Crescimento no Período</CardTitle>
					</CardHeader>
					<CardContent>
						{data.growthSeries.length === 0 ? (
							<p className="py-8 text-center text-sm text-muted-foreground">
								Sem dados de crescimento no período.
							</p>
						) : (
							<AnalyticsLineChart
								data={data.growthSeries}
								label="Novos usuários"
								color="hsl(var(--chart-2))"
							/>
						)}
					</CardContent>
				</Card>
				<Card>
					<CardHeader>
						<CardTitle className="text-base">Distribuição por Perfil</CardTitle>
					</CardHeader>
					<CardContent>
						{data.roleBreakdown.length === 0 ? (
							<p className="py-8 text-center text-sm text-muted-foreground">
								Sem dados de distribuição.
							</p>
						) : (
							<AnalyticsDonutChart data={data.roleBreakdown} />
						)}
					</CardContent>
				</Card>
			</div>
		</>
	);
}

export function UserAnalyticsView() {
	const [period, setPeriod] = useState<AnalyticsPeriod>("30d");
	const suspenseKey = analyticsKeys.users(period).join("-");

	return (
		<div className="space-y-6 p-6">
			<div className="flex flex-wrap items-start justify-between gap-4">
				<PageHeader
					title="Analytics de Usuários"
					description="Crescimento e distribuição de usuários."
					icon={<Users className="h-6 w-6" />}
				/>
				<AnalyticsPeriodSelect value={period} onChange={setPeriod} />
			</div>

			<SuspenseBoundary key={suspenseKey}>
				<UserAnalyticsContent period={period} />
			</SuspenseBoundary>
		</div>
	);
}
