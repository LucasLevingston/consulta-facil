"use client";

import { DollarSign } from "lucide-react";
import { useState } from "react";
import {
	BILLING_STATUS_LABELS,
	PAYMENT_METHOD_LABELS,
	translateBreakdown,
} from "@/components/analytics/breakdown-labels.constants";
import { AnalyticsBarChart } from "@/components/analytics/charts/AnalyticsBarChart";
import { AnalyticsDonutChart } from "@/components/analytics/charts/AnalyticsDonutChart";
import { AnalyticsLineChart } from "@/components/analytics/charts/AnalyticsLineChart";
import { analyticsKeys } from "@/components/analytics/hooks";
import { KpiCard } from "@/components/analytics/kpi-card";
import { AnalyticsPeriodSelect } from "@/components/analytics/professional-analytics/AnalyticsPeriodSelect";
import PageHeader from "@/components/custom/page-header";
import { SuspenseBoundary } from "@/components/custom/suspense-boundary/suspense-boundary";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AnalyticsPeriod } from "@/features/analytics";
import { formatBRL } from "@/utils/format-brl";
import { useFinancialAnalytics } from "./use-financial-analytics";

interface Props {
	period: AnalyticsPeriod;
}

function FinancialAnalyticsContent({ period }: Props) {
	const { data } = useFinancialAnalytics(period);

	return (
		<>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
				{data.kpis.map((kpi) => (
					<KpiCard key={kpi.label} kpi={kpi} />
				))}
			</div>

			<Card>
				<CardHeader>
					<CardTitle className="text-base">Receita por Período</CardTitle>
				</CardHeader>
				<CardContent>
					{data.revenueSeries.length === 0 ? (
						<p className="py-8 text-center text-sm text-muted-foreground">
							Sem dados de receita no período.
						</p>
					) : (
						<AnalyticsLineChart
							data={data.revenueSeries}
							label="Receita"
							valueFormatter={formatBRL}
						/>
					)}
				</CardContent>
			</Card>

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
							<AnalyticsBarChart
								data={translateBreakdown(
									data.statusBreakdown,
									BILLING_STATUS_LABELS,
								)}
								color="hsl(var(--chart-2))"
							/>
						)}
					</CardContent>
				</Card>
				<Card>
					<CardHeader>
						<CardTitle className="text-base">Por Tipo de Pagamento</CardTitle>
					</CardHeader>
					<CardContent>
						{data.paymentTypeBreakdown.length === 0 ? (
							<p className="py-8 text-center text-sm text-muted-foreground">
								Sem dados de pagamento.
							</p>
						) : (
							<AnalyticsDonutChart
								data={translateBreakdown(
									data.paymentTypeBreakdown,
									PAYMENT_METHOD_LABELS,
								)}
							/>
						)}
					</CardContent>
				</Card>
			</div>
		</>
	);
}

export function FinancialAnalyticsView() {
	const [period, setPeriod] = useState<AnalyticsPeriod>("30d");
	const suspenseKey = analyticsKeys.financial(period).join("-");

	return (
		<div className="space-y-6 p-6">
			<div className="flex flex-wrap items-start justify-between gap-4">
				<PageHeader
					title="Analytics Financeiro"
					description="Receita, pagamentos e taxas do sistema."
					icon={<DollarSign className="h-6 w-6" />}
				/>
				<AnalyticsPeriodSelect value={period} onChange={setPeriod} />
			</div>

			<SuspenseBoundary key={suspenseKey}>
				<FinancialAnalyticsContent period={period} />
			</SuspenseBoundary>
		</div>
	);
}
