import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("recharts", () => ({
	Bar: () => null,
	BarChart: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="bar-chart">{children}</div>
	),
	CartesianGrid: () => null,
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

import type { Breakdown } from "@/features/analytics";
import { AnalyticsBarChart } from "./AnalyticsBarChart";

describe("AnalyticsBarChart", () => {
	it("renders chart container", () => {
		const data: Breakdown[] = [
			{ label: "Janeiro", count: 10 },
			{ label: "Fevereiro", count: 20 },
		];

		render(<AnalyticsBarChart data={data} />);

		expect(screen.getByTestId("chart-container")).toBeInTheDocument();
		expect(screen.getByTestId("bar-chart")).toBeInTheDocument();
	});

	it("renders with custom color", () => {
		const data: Breakdown[] = [{ label: "Test", count: 5 }];
		const customColor = "rgb(255, 0, 0)";

		render(<AnalyticsBarChart data={data} color={customColor} />);

		expect(screen.getByTestId("chart-container")).toBeInTheDocument();
	});

	it("renders with default color", () => {
		const data: Breakdown[] = [{ label: "Test", count: 5 }];

		render(<AnalyticsBarChart data={data} />);

		expect(screen.getByTestId("chart-container")).toBeInTheDocument();
	});

	it("renders chart with empty data", () => {
		render(<AnalyticsBarChart data={[]} />);

		expect(screen.getByTestId("chart-container")).toBeInTheDocument();
	});

	it("renders chart with multiple data points", () => {
		const data: Breakdown[] = [
			{ label: "Q1", count: 100 },
			{ label: "Q2", count: 150 },
			{ label: "Q3", count: 200 },
			{ label: "Q4", count: 250 },
		];

		render(<AnalyticsBarChart data={data} />);

		expect(screen.getByTestId("bar-chart")).toBeInTheDocument();
	});
});
