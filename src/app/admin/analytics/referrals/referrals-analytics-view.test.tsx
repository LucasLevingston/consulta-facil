import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/analytics/breakdown-labels.constants", () => ({
	REFERRAL_STATUS_LABELS: { ACTIVE: "Ativo", INACTIVE: "Inativo" },
	translateBreakdown: vi.fn((data) => data),
}));

vi.mock("@/components/analytics/charts/AnalyticsDonutChart", () => ({
	AnalyticsDonutChart: () => <div data-testid="donut-chart">Donut Chart</div>,
}));

vi.mock("@/components/analytics/charts/AnalyticsLineChart", () => ({
	AnalyticsLineChart: () => <div data-testid="line-chart">Line Chart</div>,
}));

vi.mock("@/components/analytics/hooks", () => ({
	analyticsKeys: {
		referrals: vi.fn(() => ["referrals", "30d"]),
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

vi.mock("./use-referral-analytics", () => ({
	useReferralAnalytics: vi.fn(() => ({
		data: {
			kpis: [
				{ label: "Total de Indicações", value: 156, unit: "count" },
				{ label: "Taxa de Conversão", value: 42.5, unit: "%" },
				{ label: "Comissões Pagas", value: 3500, unit: "BRL" },
			],
			referralSeries: [
				{ date: "2024-01-01", value: 10 },
				{ date: "2024-01-02", value: 15 },
			],
			statusBreakdown: [
				{ key: "ACTIVE", value: 120 },
				{ key: "INACTIVE", value: 36 },
			],
		},
	})),
}));

import { ReferralAnalyticsView } from "./referrals-analytics-view";

describe("ReferralAnalyticsView", () => {
	it("renders the page header with correct title", () => {
		render(<ReferralAnalyticsView />);

		expect(screen.getByText("Analytics de Indicações")).toBeInTheDocument();
		expect(
			screen.getByText("Programa de indicação e comissões."),
		).toBeInTheDocument();
	});

	it("renders the period selector", () => {
		render(<ReferralAnalyticsView />);

		expect(screen.getByRole("button", { name: "30d" })).toBeInTheDocument();
	});

	it("displays three KPI cards", () => {
		render(<ReferralAnalyticsView />);

		const kpiCards = screen.getAllByTestId("kpi-card");
		expect(kpiCards.length).toBe(3);
	});

	it("renders referrals line chart with correct title", () => {
		render(<ReferralAnalyticsView />);

		expect(screen.getByText("Indicações por Período")).toBeInTheDocument();
		expect(screen.getByTestId("line-chart")).toBeInTheDocument();
	});

	it("renders status breakdown donut chart", () => {
		render(<ReferralAnalyticsView />);

		expect(screen.getByText("Por Status")).toBeInTheDocument();
		expect(screen.getByTestId("donut-chart")).toBeInTheDocument();
	});

	it("renders two columns grid for charts", () => {
		const { container } = render(<ReferralAnalyticsView />);

		const gridDivs = container.querySelectorAll(".md\\:grid-cols-2");
		expect(gridDivs.length).toBeGreaterThan(0);
	});

	it("contains suspense boundary wrapper", () => {
		render(<ReferralAnalyticsView />);

		expect(screen.getByTestId("suspense-boundary")).toBeInTheDocument();
	});

	it("renders cards with proper structure", () => {
		render(<ReferralAnalyticsView />);

		const cards = screen.getAllByTestId("card");
		expect(cards.length).toBeGreaterThan(0);

		cards.forEach((card) => {
			expect(card).toBeInTheDocument();
		});
	});
});
