import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./use-user-analytics", () => ({
	useUserAnalytics: vi.fn(),
}));
vi.mock("@/components/analytics/charts/AnalyticsDonutChart", () => ({
	AnalyticsDonutChart: ({ data }: { data: unknown }) => (
		<div data-testid="donut-chart">{JSON.stringify(data)}</div>
	),
}));
vi.mock("@/components/analytics/charts/AnalyticsLineChart", () => ({
	AnalyticsLineChart: ({ data, label }: { data: unknown; label: string }) => (
		<div data-testid="line-chart">
			{label}: {JSON.stringify(data)}
		</div>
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
				<button type="button" onClick={() => onChange("7d")}>
					7 dias
				</button>
				<button type="button" onClick={() => onChange("30d")}>
					30 dias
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
	Users: () => <div>Users Icon</div>,
}));

import { useUserAnalytics } from "./use-user-analytics";
import { UserAnalyticsView } from "./users-analytics-view";

const mockUseUserAnalytics = vi.mocked(useUserAnalytics);

describe("UserAnalyticsView", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mockUseUserAnalytics.mockReturnValue({
			data: {
				kpis: [
					{ label: "Total de Usuários", value: 500 },
					{ label: "Novos (período)", value: 50 },
					{ label: "Ativos", value: 420 },
					{ label: "Inativos", value: 80 },
				],
				growthSeries: [
					{ date: "2024-01-01", value: 10 },
					{ date: "2024-01-02", value: 15 },
					{ date: "2024-01-03", value: 25 },
				],
				roleBreakdown: [
					{ name: "Profissional", value: 300 },
					{ name: "Cliente", value: 200 },
				],
			},
		} as never);
	});

	it("renders the view with title and description", () => {
		render(<UserAnalyticsView />);

		expect(screen.getByText("Analytics de Usuários")).toBeInTheDocument();
		expect(
			screen.getByText("Crescimento e distribuição de usuários."),
		).toBeInTheDocument();
	});

	it("renders all KPI cards", () => {
		render(<UserAnalyticsView />);

		expect(screen.getByText("Total de Usuários")).toBeInTheDocument();
		expect(screen.getByText("Novos (período)")).toBeInTheDocument();
		expect(screen.getByText("Ativos")).toBeInTheDocument();
		expect(screen.getByText("Inativos")).toBeInTheDocument();
	});

	it("renders growth line chart", () => {
		render(<UserAnalyticsView />);

		expect(screen.getByText(/Novos usuários:/)).toBeInTheDocument();
		expect(screen.getByTestId("line-chart")).toBeInTheDocument();
	});

	it("renders role distribution donut chart", () => {
		render(<UserAnalyticsView />);

		expect(screen.getByTestId("donut-chart")).toBeInTheDocument();
	});

	it("changes period when period select changes", async () => {
		render(<UserAnalyticsView />);

		await userEvent.click(screen.getByRole("button", { name: "7 dias" }));

		expect(mockUseUserAnalytics).toHaveBeenCalledWith("7d");
	});

	it("shows empty state when growth series is empty", () => {
		mockUseUserAnalytics.mockReturnValue({
			data: {
				kpis: [],
				growthSeries: [],
				roleBreakdown: [{ name: "Profissional", value: 100 }],
			},
		} as never);

		render(<UserAnalyticsView />);

		expect(
			screen.getByText("Sem dados de crescimento no período."),
		).toBeInTheDocument();
	});

	it("shows empty state when role breakdown is empty", () => {
		mockUseUserAnalytics.mockReturnValue({
			data: {
				kpis: [],
				growthSeries: [{ date: "2024-01-01", value: 10 }],
				roleBreakdown: [],
			},
		} as never);

		render(<UserAnalyticsView />);

		expect(screen.getByText("Sem dados de distribuição.")).toBeInTheDocument();
	});
});
