"use client";

import { Calendar } from "lucide-react";
import {
	APPOINTMENT_MODALITY_LABELS,
	APPOINTMENT_STATUS_LABELS,
	translateBreakdown,
} from "@/components/analytics/breakdown-labels.constants";
import { AnalyticsBarChart } from "@/components/analytics/charts/AnalyticsBarChart";
import { AnalyticsDonutChart } from "@/components/analytics/charts/AnalyticsDonutChart";
import { AnalyticsLineChart } from "@/components/analytics/charts/AnalyticsLineChart";
import { KpiCard } from "@/components/analytics/kpi-card";
import PageHeader from "@/components/custom/page-header";
import { SuspenseBoundary } from "@/components/custom/suspense-boundary/suspense-boundary";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppointmentAnalytics } from "./use-appointment-analytics";

function AppointmentAnalyticsContent() {
	const { data } = useAppointmentAnalytics();

	return (
		<>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
				{data.kpis.map((kpi) => (
					<KpiCard key={kpi.label} kpi={kpi} />
				))}
			</div>

			<Card>
				<CardHeader>
					<CardTitle className="text-base">
						Consultas por Mês (12 meses)
					</CardTitle>
				</CardHeader>
				<CardContent>
					<AnalyticsLineChart
						data={data.appointmentSeries}
						label="Consultas"
						color="var(--chart-3)"
					/>
				</CardContent>
			</Card>

			<div className="grid gap-4 md:grid-cols-2">
				<Card>
					<CardHeader>
						<CardTitle className="text-base">Por Status</CardTitle>
					</CardHeader>
					<CardContent>
						<AnalyticsBarChart
							data={translateBreakdown(
								data.statusBreakdown,
								APPOINTMENT_STATUS_LABELS,
							)}
							color="var(--chart-3)"
						/>
					</CardContent>
				</Card>
				<Card>
					<CardHeader>
						<CardTitle className="text-base">Por Modalidade</CardTitle>
					</CardHeader>
					<CardContent>
						<AnalyticsDonutChart
							data={translateBreakdown(
								data.modalityBreakdown,
								APPOINTMENT_MODALITY_LABELS,
							)}
						/>
					</CardContent>
				</Card>
			</div>
		</>
	);
}

export function AppointmentAnalyticsView() {
	return (
		<div className="space-y-6 p-6">
			<PageHeader
				title="Analytics de Consultas"
				description="Volume, status e modalidade das consultas."
				icon={<Calendar className="h-6 w-6" />}
			/>

			<SuspenseBoundary>
				<AppointmentAnalyticsContent />
			</SuspenseBoundary>
		</div>
	);
}
