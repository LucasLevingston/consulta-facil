"use client";

import { Users } from "lucide-react";
import { useState } from "react";
import {
	REFERRAL_STATUS_LABELS,
	translateBreakdown,
} from "@/components/analytics/breakdown-labels.constants";
import { AnalyticsDonutChart } from "@/components/analytics/charts/AnalyticsDonutChart";
import { AnalyticsLineChart } from "@/components/analytics/charts/AnalyticsLineChart";
import { analyticsKeys } from "@/components/analytics/hooks";
import { KpiCard } from "@/components/analytics/kpi-card";
import { AnalyticsPeriodSelect } from "@/components/analytics/professional-analytics/AnalyticsPeriodSelect";
import PageHeader from "@/components/custom/page-header";
import { SuspenseBoundary } from "@/components/custom/suspense-boundary/suspense-boundary";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AnalyticsPeriod } from "@/features/analytics";
import { useReferralAnalytics } from "./use-referral-analytics";

interface Props {
	period: AnalyticsPeriod;
}

function ReferralAnalyticsContent({ period }: Props) {
	const { data } = useReferralAnalytics(period);

	return (
		<>
			<div className="grid gap-4 sm:grid-cols-3">
				{data.kpis.map((kpi) => (
					<KpiCard key={kpi.label} kpi={kpi} />
				))}
			</div>

			<div className="grid gap-4 md:grid-cols-2">
				<Card>
					<CardHeader>
						<CardTitle className="text-base">Indicações por Período</CardTitle>
					</CardHeader>
					<CardContent>
						{data.referralSeries.length === 0 ? (
							<p className="py-8 text-center text-sm text-muted-foreground">
								Sem dados de indicações no período.
							</p>
						) : (
							<AnalyticsLineChart
								data={data.referralSeries}
								label="Indicações"
								color="hsl(var(--chart-4))"
							/>
						)}
					</CardContent>
				</Card>
				<Card>
					<CardHeader>
						<CardTitle className="text-base">Por Status</CardTitle>
					</CardHeader>
					<CardContent>
						{data.statusBreakdown.length === 0 ? (
							<p className="py-8 text-center text-sm text-muted-foreground">
								Sem dados de status.
							</p>
						) : (
							<AnalyticsDonutChart
								data={translateBreakdown(
									data.statusBreakdown,
									REFERRAL_STATUS_LABELS,
								)}
							/>
						)}
					</CardContent>
				</Card>
			</div>
		</>
	);
}

export function ReferralAnalyticsView() {
	const [period, setPeriod] = useState<AnalyticsPeriod>("30d");
	const suspenseKey = analyticsKeys.referrals(period).join("-");

	return (
		<div className="space-y-6 p-6">
			<div className="flex flex-wrap items-start justify-between gap-4">
				<PageHeader
					title="Analytics de Indicações"
					description="Programa de indicação e comissões."
					icon={<Users className="h-6 w-6" />}
				/>
				<AnalyticsPeriodSelect value={period} onChange={setPeriod} />
			</div>

			<SuspenseBoundary key={suspenseKey}>
				<ReferralAnalyticsContent period={period} />
			</SuspenseBoundary>
		</div>
	);
}
