import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("recharts", () => ({
	CartesianGrid: () => null,
	Line: () => null,
	LineChart: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="line-chart">{children}</div>
	),
	XAxis: () => null,
	YAxis: () => null,
	ChartTooltip: () => null,
}));

vi.mock("@/components/ui/chart", () => ({
	ChartContainer: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="chart-container">{children}</div>
	),
	ChartTooltip: () => null,
	ChartTooltipContent: () => null,
}));

import { AnalyticsLineChart } from "./AnalyticsLineChart";
import type { AnalyticsLineChartProps } from "./AnalyticsLineChart.types";

describe("AnalyticsLineChart", () => {
	it("renders line chart with data", () => {
		const data: AnalyticsLineChartProps["data"] = [
			{ label: "Janeiro", value: 100 },
			{ label: "Fevereiro", value: 150 },
		];

		render(<AnalyticsLineChart data={data} />);

		expect(screen.getByTestId("chart-container")).toBeInTheDocument();
		expect(screen.getByTestId("line-chart")).toBeInTheDocument();
	});

	it("displays empty state message when data is empty", () => {
		render(<AnalyticsLineChart data={[]} />);

		expect(screen.getByText("Sem dados para o período.")).toBeInTheDocument();
	});

	it("renders with custom dataKey", () => {
		const data = [
			{ label: "Jan", sales: 100 },
			{ label: "Feb", sales: 200 },
		];

		render(<AnalyticsLineChart data={data} dataKey="sales" />);

		expect(screen.getByTestId("chart-container")).toBeInTheDocument();
	});

	it("renders with custom label", () => {
		const data = [{ label: "Test", value: 50 }];

		render(<AnalyticsLineChart data={data} label="Custom Label" />);

		expect(screen.getByTestId("line-chart")).toBeInTheDocument();
	});

	it("renders with custom color", () => {
		const data = [{ label: "Test", value: 50 }];
		const color = "rgb(255, 0, 0)";

		render(<AnalyticsLineChart data={data} color={color} />);

		expect(screen.getByTestId("chart-container")).toBeInTheDocument();
	});
});
