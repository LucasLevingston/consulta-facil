"use client";

import { Cell, Pie, PieChart } from "recharts";
import {
	type ChartConfig,
	ChartContainer,
	ChartTooltip,
	ChartTooltipContent,
} from "@/components/ui/chart";
import type { AnalyticsDonutChartProps } from "./AnalyticsDonutChart.types";

const COLORS = [
	"var(--chart-1)",
	"var(--chart-2)",
	"var(--chart-3)",
	"var(--chart-4)",
	"var(--chart-5)",
];

export function AnalyticsDonutChart({ data }: AnalyticsDonutChartProps) {
	if (data.length === 0 || data.every((d) => d.count === 0)) {
		return (
			<div className="flex h-48 items-center justify-center">
				<p className="text-sm text-muted-foreground">
					Sem dados para o período.
				</p>
			</div>
		);
	}

	const config: ChartConfig = Object.fromEntries(
		data.map((d, i) => [
			d.label,
			{ label: d.label, color: COLORS[i % COLORS.length] },
		]),
	);

	return (
		<ChartContainer config={config} className="h-48 w-full">
			<PieChart>
				<Pie
					data={data}
					dataKey="count"
					nameKey="label"
					cx="50%"
					cy="50%"
					innerRadius={45}
					outerRadius={75}
				>
					{data.map((entry, i) => (
						<Cell key={entry.label} fill={COLORS[i % COLORS.length]} />
					))}
				</Pie>
				<ChartTooltip content={<ChartTooltipContent nameKey="label" />} />
			</PieChart>
		</ChartContainer>
	);
}
