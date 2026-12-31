import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/analytics/breakdown-labels.constants", () => ({
	BILLING_STATUS_LABELS: { PENDING: "Pendente", PAID: "Pago" },
	PAYMENT_TYPE_LABELS: { CONSULTATION: "Consulta", EXAM: "Exame" },
	translateBreakdown: vi.fn((data) => data),
}));

vi.mock("@/components/analytics/charts/AnalyticsBarChart", () => ({
	AnalyticsBarChart: () => <div data-testid="bar-chart">Bar Chart</div>,
}));

vi.mock("@/components/analytics/charts/AnalyticsDonutChart", () => ({
	AnalyticsDonutChart: () => <div data-testid="donut-chart">Donut Chart</div>,
}));

vi.mock("@/components/analytics/charts/AnalyticsLineChart", () => ({
	AnalyticsLineChart: () => <div data-testid="line-chart">Line Chart</div>,
}));

vi.mock("@/components/analytics/hooks", () => ({
	analyticsKeys: {
		financial: vi.fn(() => ["financial", "30d"]),
	},
}));

vi.mock("@/components/analytics/kpi-card", () => ({
	KpiCard: ({ kpi }: { kpi: { label: string } }) => (
		<div data-testid="kpi-card">{kpi.label}</div>
	),
}));

vi.mock(
	"@/components/analytics/professional-analytics/AnalyticsPeriodSelect",
	() => ({
		AnalyticsPeriodSelect: ({
			value,
			onChange,
		}: {
			value: string;
			onChange: (v: string) => void;
		}) => (
			<button type="button" onClick={() => onChange("90d")}>
				{value}
			</button>
		),
	}),
);

vi.mock("@/components/custom/page-header", () => ({
	default: ({ title, description }: { title: string; description: string }) => (
		<div data-testid="page-header">
			<h1>{title}</h1>
			<p>{description}</p>
		</div>
	),
}));

vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="suspense-boundary">{children}</div>
	),
}));

vi.mock("@/components/ui/card", () => ({
	Card: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card">{children}</div>
	),
	CardHeader: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-header">{children}</div>
	),
	CardTitle: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-title">{children}</div>
	),
	CardContent: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-content">{children}</div>
	),
}));

vi.mock("@/utils/format-brl", () => ({
	formatBRL: vi.fn((v: number) => `R$ ${v}`),
}));

vi.mock("./use-financial-analytics", () => ({
	useFinancialAnalytics: vi.fn(() => ({
		data: {
			kpis: [
				{ label: "Receita Total", value: 5000, unit: "BRL" },
				{ label: "Transações", value: 42, unit: "count" },
			],
			revenueSeries: [
				{ date: "2024-01-01", value: 1000 },
				{ date: "2024-01-02", value: 1500 },
			],
			statusBreakdown: [
				{ key: "PENDING", value: 500 },
				{ key: "PAID", value: 4500 },
			],
			paymentTypeBreakdown: [
				{ key: "CONSULTATION", value: 3000 },
				{ key: "EXAM", value: 2000 },
			],
		},
	})),
}));

import { FinancialAnalyticsView } from "./financial-analytics-view";

describe("FinancialAnalyticsView", () => {
	it("renders the page header with correct title and description", () => {
		render(<FinancialAnalyticsView />);

		expect(screen.getByText("Analytics Financeiro")).toBeInTheDocument();
		expect(
			screen.getByText("Receita, pagamentos e taxas do sistema."),
		).toBeInTheDocument();
	});

	it("renders the period selector", () => {
		render(<FinancialAnalyticsView />);

		expect(screen.getByRole("button", { name: "30d" })).toBeInTheDocument();
	});

	it("renders KPI cards", () => {
		render(<FinancialAnalyticsView />);

		const kpiCards = screen.getAllByTestId("kpi-card");
		expect(kpiCards.length).toBeGreaterThan(0);
	});

	it("renders revenue line chart", () => {
		render(<FinancialAnalyticsView />);

		expect(screen.getByText("Receita por Período")).toBeInTheDocument();
		expect(screen.getByTestId("line-chart")).toBeInTheDocument();
	});

	it("renders status breakdown bar chart", () => {
		render(<FinancialAnalyticsView />);

		expect(screen.getByText("Por Status")).toBeInTheDocument();
		expect(screen.getAllByTestId("bar-chart").length).toBeGreaterThan(0);
	});

	it("renders payment type breakdown donut chart", () => {
		render(<FinancialAnalyticsView />);

		expect(screen.getByText("Por Tipo de Pagamento")).toBeInTheDocument();
		expect(screen.getByTestId("donut-chart")).toBeInTheDocument();
	});

	it("displays main container with correct spacing", () => {
		const { container } = render(<FinancialAnalyticsView />);

		const mainDiv = container.firstChild;
		expect(mainDiv).toHaveClass("space-y-6", "p-6");
	});

	it("contains suspense boundary", () => {
		render(<FinancialAnalyticsView />);

		expect(screen.getByTestId("suspense-boundary")).toBeInTheDocument();
	});
});
