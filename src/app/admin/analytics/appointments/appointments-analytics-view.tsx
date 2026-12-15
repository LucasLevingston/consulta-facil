"use client";

import { Calendar } from "lucide-react";
import { useState } from "react";
import {
	APPOINTMENT_MODALITY_LABELS,
	APPOINTMENT_STATUS_LABELS,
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
import { useAppointmentAnalytics } from "./use-appointment-analytics";

interface Props {
	period: AnalyticsPeriod;
}

function AppointmentAnalyticsContent({ period }: Props) {
	const { data } = useAppointmentAnalytics(period);

	return (
		<>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
				{data.kpis.map((kpi) => (
					<KpiCard key={kpi.label} kpi={kpi} />
				))}
			</div>

			<Card>
				<CardHeader>
					<CardTitle className="text-base">Consultas por Período</CardTitle>
				</CardHeader>
				<CardContent>
					{data.appointmentSeries.length === 0 ? (
						<p className="py-8 text-center text-sm text-muted-foreground">
							Sem dados de consultas no período.
						</p>
					) : (
						<AnalyticsLineChart
							data={data.appointmentSeries}
							label="Consultas"
							color="hsl(var(--chart-3))"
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
									APPOINTMENT_STATUS_LABELS,
								)}
								color="hsl(var(--chart-3))"
							/>
						)}
					</CardContent>
				</Card>
				<Card>
					<CardHeader>
						<CardTitle className="text-base">Por Modalidade</CardTitle>
					</CardHeader>
					<CardContent>
						{data.modalityBreakdown.length === 0 ? (
							<p className="py-8 text-center text-sm text-muted-foreground">
								Sem dados de modalidade.
							</p>
						) : (
							<AnalyticsDonutChart
								data={translateBreakdown(
									data.modalityBreakdown,
									APPOINTMENT_MODALITY_LABELS,
								)}
							/>
						)}
					</CardContent>
				</Card>
			</div>
		</>
	);
}

export function AppointmentAnalyticsView() {
	const [period, setPeriod] = useState<AnalyticsPeriod>("30d");
	const suspenseKey = analyticsKeys.appointments(period).join("-");

	return (
		<div className="space-y-6 p-6">
			<div className="flex flex-wrap items-start justify-between gap-4">
				<PageHeader
					title="Analytics de Consultas"
					description="Volume, status e modalidade das consultas."
					icon={<Calendar className="h-6 w-6" />}
				/>
				<AnalyticsPeriodSelect value={period} onChange={setPeriod} />
			</div>

			<SuspenseBoundary key={suspenseKey}>
				<AppointmentAnalyticsContent period={period} />
			</SuspenseBoundary>
		</div>
	);
}
