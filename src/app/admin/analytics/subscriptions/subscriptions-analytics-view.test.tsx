import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./use-subscription-analytics", () => ({
	useSubscriptionAnalytics: vi.fn(),
}));
vi.mock("@/components/analytics/breakdown-labels.constants", () => ({
	SUBSCRIPTION_PLAN_LABELS: { BASIC: "Plano Básico", PRO: "Plano Pro" },
	SUBSCRIPTION_STATUS_LABELS: { ACTIVE: "Ativo", INACTIVE: "Inativo" },
	translateBreakdown: vi.fn((data, labels) =>
		data.map((item: { key: string; value: number }) => ({
			name: labels[item.key] || item.key,
			value: item.value,
		})),
	),
}));
vi.mock("@/components/analytics/charts/AnalyticsBarChart", () => ({
	AnalyticsBarChart: ({ data }: { data: unknown }) => (
		<div data-testid="bar-chart">{JSON.stringify(data)}</div>
	),
}));
vi.mock("@/components/analytics/charts/AnalyticsDonutChart", () => ({
	AnalyticsDonutChart: ({ data }: { data: unknown }) => (
		<div data-testid="donut-chart">{JSON.stringify(data)}</div>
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
			onChange: (p: string) => void;
		}) => (
			<div>
				<button type="button" onClick={() => onChange("30d")}>
					30 dias
				</button>
				<button type="button" onClick={() => onChange("12m")}>
					12 meses
				</button>
				<span>{value}</span>
			</div>
		),
	}),
);
vi.mock("@/components/custom/page-header", () => ({
	default: ({ title, description, icon }: unknown) => (
		<div>
			{icon}
			<h1>{title}</h1>
			<p>{description}</p>
		</div>
	),
}));
vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: unknown }) => <>{children}</>,
}));
vi.mock("@/components/ui/card", () => ({
	Card: ({ children }: { children: unknown }) => <div>{children}</div>,
	CardContent: ({ children }: { children: unknown }) => <div>{children}</div>,
	CardHeader: ({ children }: { children: unknown }) => <div>{children}</div>,
	CardTitle: ({ children }: { children: unknown }) => <h2>{children}</h2>,
}));
vi.mock("@/components/analytics/kpi-card", () => ({
	KpiCard: ({ kpi }: { kpi: { label: string } }) => <div>{kpi.label}</div>,
}));
vi.mock("lucide-react", () => ({
	CreditCard: () => <div>CreditCard Icon</div>,
}));

import { SubscriptionAnalyticsView } from "./subscriptions-analytics-view";
import { useSubscriptionAnalytics } from "./use-subscription-analytics";

const mockUseSubscriptionAnalytics = vi.mocked(useSubscriptionAnalytics);

describe("SubscriptionAnalyticsView", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mockUseSubscriptionAnalytics.mockReturnValue({
			data: {
				kpis: [
					{ label: "Total Assinaturas", value: 100 },
					{ label: "Ativas", value: 85 },
				],
				statusBreakdown: [
					{ key: "ACTIVE", value: 85 },
					{ key: "INACTIVE", value: 15 },
				],
				planBreakdown: [
					{ key: "BASIC", value: 60 },
					{ key: "PRO", value: 40 },
				],
			},
		} as never);
	});

	it("renders the view with title and description", () => {
		render(<SubscriptionAnalyticsView />);

		expect(screen.getByText("Analytics de Assinaturas")).toBeInTheDocument();
		expect(
			screen.getByText("Status e distribuição dos planos de assinatura."),
		).toBeInTheDocument();
	});

	it("renders KPI cards", () => {
		render(<SubscriptionAnalyticsView />);

		expect(screen.getByText("Total Assinaturas")).toBeInTheDocument();
		expect(screen.getByText("Ativas")).toBeInTheDocument();
	});

	it("renders status breakdown donut chart", () => {
		render(<SubscriptionAnalyticsView />);

		expect(screen.getByTestId("donut-chart")).toBeInTheDocument();
	});

	it("renders plan breakdown bar chart", () => {
		render(<SubscriptionAnalyticsView />);

		expect(screen.getByTestId("bar-chart")).toBeInTheDocument();
	});

	it("changes period when period select changes", async () => {
		render(<SubscriptionAnalyticsView />);

		await userEvent.click(screen.getByRole("button", { name: "12 meses" }));

		expect(mockUseSubscriptionAnalytics).toHaveBeenCalledWith("12m");
	});

	it("shows empty state when status breakdown is empty", () => {
		mockUseSubscriptionAnalytics.mockReturnValue({
			data: {
				kpis: [],
				statusBreakdown: [],
				planBreakdown: [{ key: "BASIC", value: 100 }],
			},
		} as never);

		render(<SubscriptionAnalyticsView />);

		expect(screen.getByText("Sem dados de status.")).toBeInTheDocument();
	});

	it("shows empty state when plan breakdown is empty", () => {
		mockUseSubscriptionAnalytics.mockReturnValue({
			data: {
				kpis: [],
				statusBreakdown: [{ key: "ACTIVE", value: 100 }],
				planBreakdown: [],
			},
		} as never);

		render(<SubscriptionAnalyticsView />);

		expect(screen.getByText("Sem dados de plano.")).toBeInTheDocument();
	});
});
