"use client";

import { CreditCard } from "lucide-react";
import { useState } from "react";
import {
	SUBSCRIPTION_PLAN_LABELS,
	SUBSCRIPTION_STATUS_LABELS,
	translateBreakdown,
} from "@/components/analytics/breakdown-labels.constants";
import { AnalyticsBarChart } from "@/components/analytics/charts/AnalyticsBarChart";
import { AnalyticsDonutChart } from "@/components/analytics/charts/AnalyticsDonutChart";
import { analyticsKeys } from "@/components/analytics/hooks";
import { KpiCard } from "@/components/analytics/kpi-card";
import { AnalyticsPeriodSelect } from "@/components/analytics/professional-analytics/AnalyticsPeriodSelect";
import PageHeader from "@/components/custom/page-header";
import { SuspenseBoundary } from "@/components/custom/suspense-boundary/suspense-boundary";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AnalyticsPeriod } from "@/features/analytics";
import { useSubscriptionAnalytics } from "./use-subscription-analytics";

interface Props {
	period: AnalyticsPeriod;
}

function SubscriptionAnalyticsContent({ period }: Props) {
	const { data } = useSubscriptionAnalytics(period);

	return (
		<>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
				{data.kpis.map((kpi) => (
					<KpiCard key={kpi.label} kpi={kpi} />
				))}
			</div>

			<div className="grid gap-4 md:grid-cols-2">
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
									SUBSCRIPTION_STATUS_LABELS,
								)}
							/>
						)}
					</CardContent>
				</Card>
				<Card>
					<CardHeader>
						<CardTitle className="text-base">Por Plano</CardTitle>
					</CardHeader>
					<CardContent>
						{data.planBreakdown.length === 0 ? (
							<p className="py-8 text-center text-sm text-muted-foreground">
								Sem dados de plano.
							</p>
						) : (
							<AnalyticsBarChart
								data={translateBreakdown(
									data.planBreakdown,
									SUBSCRIPTION_PLAN_LABELS,
								)}
								color="hsl(var(--chart-5))"
							/>
						)}
					</CardContent>
				</Card>
			</div>
		</>
	);
}

export function SubscriptionAnalyticsView() {
	const [period, setPeriod] = useState<AnalyticsPeriod>("30d");
	const suspenseKey = analyticsKeys.subscriptions(period).join("-");

	return (
		<div className="space-y-6 p-6">
			<div className="flex flex-wrap items-start justify-between gap-4">
				<PageHeader
					title="Analytics de Assinaturas"
					description="Status e distribuição dos planos de assinatura."
					icon={<CreditCard className="h-6 w-6" />}
				/>
				<AnalyticsPeriodSelect value={period} onChange={setPeriod} />
			</div>

			<SuspenseBoundary key={suspenseKey}>
				<SubscriptionAnalyticsContent period={period} />
			</SuspenseBoundary>
		</div>
	);
}
