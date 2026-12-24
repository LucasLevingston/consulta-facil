import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/utils/cn", () => ({
	cn: (...classes: unknown[]) => classes.filter(Boolean).join(" "),
}));

vi.mock("recharts", () => ({
	ResponsiveContainer: ({
		children,
		...props
	}: {
		children?: React.ReactNode;
		[key: string]: unknown;
	}) => (
		<div data-testid="responsive-container" {...props}>
			{children}
		</div>
	),
	Tooltip: ({
		children,
		...props
	}: {
		children?: React.ReactNode;
		[key: string]: unknown;
	}) => (
		<div data-testid="tooltip" {...props}>
			{children}
		</div>
	),
	Legend: ({
		children,
		...props
	}: {
		children?: React.ReactNode;
		[key: string]: unknown;
	}) => (
		<div data-testid="legend" {...props}>
			{children}
		</div>
	),
}));

import {
	ChartContainer,
	ChartLegend,
	ChartLegendContent,
	ChartTooltip,
	ChartTooltipContent,
} from "./chart";

describe("ChartContainer", () => {
	it("renders a chart container div", () => {
		const { container } = render(
			<ChartContainer config={{}}>
				<div>Chart Content</div>
			</ChartContainer>,
		);
		const chartDiv = container.querySelector("[data-slot='chart']");
		expect(chartDiv).toBeInTheDocument();
	});

	it("renders with generated chart ID", () => {
		const { container } = render(
			<ChartContainer config={{}}>
				<div>Chart</div>
			</ChartContainer>,
		);
		const chartDiv = container.querySelector("[data-slot='chart']");
		expect(chartDiv?.getAttribute("data-chart")).toMatch(/^chart-/);
	});

	it("renders with custom ID", () => {
		const { container } = render(
			<ChartContainer id="my-chart" config={{}}>
				<div>Chart</div>
			</ChartContainer>,
		);
		const chartDiv = container.querySelector("[data-slot='chart']");
		expect(chartDiv).toHaveAttribute("data-chart", "chart-my-chart");
	});

	it("accepts custom className", () => {
		const { container } = render(
			<ChartContainer config={{}} className="custom-chart-class">
				<div>Chart</div>
			</ChartContainer>,
		);
		const chartDiv = container.querySelector("[data-slot='chart']");
		expect(chartDiv).toHaveClass("custom-chart-class");
	});

	it("renders chart with responsive container", () => {
		render(
			<ChartContainer config={{}}>
				<div>Chart Content</div>
			</ChartContainer>,
		);
		const responsiveContainer = screen.getByTestId("responsive-container");
		expect(responsiveContainer).toBeInTheDocument();
	});

	it("accepts empty config", () => {
		const { container } = render(
			<ChartContainer config={{}}>
				<div>Empty Config Chart</div>
			</ChartContainer>,
		);
		const chartDiv = container.querySelector("[data-slot='chart']");
		expect(chartDiv).toBeInTheDocument();
	});

	it("renders with config containing color info", () => {
		const config = {
			revenue: { label: "Revenue", color: "#000000" },
		};
		const { container } = render(
			<ChartContainer config={config}>
				<div>Chart with Config</div>
			</ChartContainer>,
		);
		const chartDiv = container.querySelector("[data-slot='chart']");
		expect(chartDiv).toBeInTheDocument();
	});

	it("renders with theme config", () => {
		const config = {
			revenue: {
				label: "Revenue",
				theme: {
					light: "#000000",
					dark: "#ffffff",
				},
			},
		};
		const { container } = render(
			<ChartContainer config={config}>
				<div>Chart with Theme</div>
			</ChartContainer>,
		);
		const chartDiv = container.querySelector("[data-slot='chart']");
		expect(chartDiv).toBeInTheDocument();
	});
});

describe("ChartStyle", () => {
	it("renders chart container with style element for theming", () => {
		const config = {
			revenue: {
				label: "Revenue",
				color: "#000000",
			},
		};
		const { container } = render(
			<ChartContainer id="test" config={config}>
				<div>Test</div>
			</ChartContainer>,
		);
		const styleElement = container.querySelector("style");
		expect(styleElement).toBeInTheDocument();
	});
});

describe("ChartTooltip", () => {
	it("renders tooltip component", () => {
		render(
			<ChartContainer config={{}}>
				<ChartTooltip />
			</ChartContainer>,
		);
		const tooltip = screen.getByTestId("tooltip");
		expect(tooltip).toBeInTheDocument();
	});
});

describe("ChartLegend", () => {
	it("renders legend component", () => {
		render(
			<ChartContainer config={{}}>
				<ChartLegend />
			</ChartContainer>,
		);
		const legend = screen.getByTestId("legend");
		expect(legend).toBeInTheDocument();
	});
});

describe("ChartLegendContent", () => {
	it("filters items with type none", () => {
		const payload = [
			{
				type: "none",
				dataKey: "hidden",
				color: "#000000",
			},
		];
		render(
			<ChartContainer config={{}}>
				<ChartLegendContent payload={payload} />
			</ChartContainer>,
		);
		// Component renders but filters out type:none items
		const legendContent = screen.queryByText("hidden");
		expect(legendContent).not.toBeInTheDocument();
	});

	it("renders legend content with payload", () => {
		const payload = [
			{
				type: "line",
				dataKey: "revenue",
				color: "#000000",
			},
		];

		render(
			<ChartContainer config={{ revenue: { label: "Revenue" } }}>
				<ChartLegendContent payload={payload} />
			</ChartContainer>,
		);

		expect(screen.getByText("Revenue")).toBeInTheDocument();
	});

	it("accepts custom className", () => {
		const payload = [
			{
				type: "line",
				dataKey: "revenue",
				color: "#000000",
			},
		];

		const { container } = render(
			<ChartContainer config={{ revenue: { label: "Revenue" } }}>
				<ChartLegendContent payload={payload} className="custom-legend" />
			</ChartContainer>,
		);

		const legendContent = container.querySelector(".custom-legend");
		expect(legendContent).toBeInTheDocument();
	});
});
