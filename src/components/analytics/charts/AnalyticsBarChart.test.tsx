import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("recharts", () => ({
	Bar: () => null,
	BarChart: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="bar-chart">{children}</div>
	),
	CartesianGrid: () => null,
	XAxis: () => null,
	YAxis: () => null,
}));

vi.mock("@/components/ui/chart", () => ({
	ChartContainer: ({
		children,
	}: {
		children: React.ReactNode;
		config?: object;
		className?: string;
	}) => <div data-testid="chart-container">{children}</div>,
	ChartTooltip: () => null,
	ChartTooltipContent: () => null,
}));

import type { Breakdown } from "@/features/analytics";
import { AnalyticsBarChart } from "./AnalyticsBarChart";

describe("AnalyticsBarChart", () => {
	const mockData: Breakdown[] = [
		{ label: "Janeiro", count: 10 },
		{ label: "Fevereiro", count: 15 },
		{ label: "Março", count: 20 },
	];

	it("renders chart container", () => {
		const { getByTestId } = render(<AnalyticsBarChart data={mockData} />);
		expect(getByTestId("chart-container")).toBeInTheDocument();
	});

	it("renders bar chart element", () => {
		const { getByTestId } = render(<AnalyticsBarChart data={mockData} />);
		expect(getByTestId("bar-chart")).toBeInTheDocument();
	});

	it("renders with custom color", () => {
		const { container } = render(
			<AnalyticsBarChart data={mockData} color="red" />,
		);
		expect(container).toBeInTheDocument();
	});

	it("renders with default color when not provided", () => {
		const { container } = render(<AnalyticsBarChart data={mockData} />);
		expect(container).toBeInTheDocument();
	});

	it("renders chart with empty data array", () => {
		const { getByTestId } = render(<AnalyticsBarChart data={[]} />);
		expect(getByTestId("chart-container")).toBeInTheDocument();
	});
});
