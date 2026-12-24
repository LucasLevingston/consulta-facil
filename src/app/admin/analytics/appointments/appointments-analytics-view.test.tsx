import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { AppointmentAnalyticsView } from "./appointments-analytics-view";

vi.mock("@/components/analytics/breakdown-labels.constants", () => ({
	APPOINTMENT_MODALITY_LABELS: { presencial: "Presencial" },
	APPOINTMENT_STATUS_LABELS: { completed: "Concluído" },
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
		appointments: vi.fn((period: string) => ["appointments", period]),
	},
}));

vi.mock("@/components/analytics/kpi-card", () => ({
	KpiCard: ({ kpi }: never) => (
		<div data-testid="kpi-card">
			{(kpi as unknown as Record<string, unknown>).label}
		</div>
	),
}));

vi.mock(
	"@/components/analytics/professional-analytics/AnalyticsPeriodSelect",
	() => ({
		AnalyticsPeriodSelect: ({ value, onChange }: never) => (
			<select
				data-testid="period-select"
				value={value}
				onChange={(e) =>
					(onChange as unknown as (val: string) => void)(e.target.value)
				}
			>
				<option value="7d">7 days</option>
				<option value="30d">30 days</option>
				<option value="90d">90 days</option>
			</select>
		),
	}),
);

vi.mock("@/components/custom/page-header", () => ({
	default: ({ title, description, icon }: never) => (
		<div data-testid="page-header">
			<h1>{title}</h1>
			<p>{description}</p>
			<div>{icon}</div>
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
		<h2 data-testid="card-title">{children}</h2>
	),
	CardContent: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-content">{children}</div>
	),
}));

vi.mock("./use-appointment-analytics", () => ({
	useAppointmentAnalytics: vi.fn(() => ({
		data: {
			kpis: [
				{ label: "Total", value: 10 },
				{ label: "Completed", value: 8 },
			],
			appointmentSeries: [{ date: "2024-01-01", value: 5 }],
			statusBreakdown: [{ status: "completed", count: 8 }],
			modalityBreakdown: [{ modality: "presencial", count: 10 }],
		},
	})),
}));

describe("AppointmentAnalyticsView", () => {
	it("renders page header with correct title", () => {
		render(<AppointmentAnalyticsView />);
		expect(
			screen.getByRole("heading", { name: /Analytics de Consultas/i }),
		).toBeInTheDocument();
	});

	it("displays period select dropdown", () => {
		render(<AppointmentAnalyticsView />);
		expect(screen.getByTestId("period-select")).toBeInTheDocument();
	});

	it("renders KPI cards", () => {
		render(<AppointmentAnalyticsView />);
		const kpiCards = screen.getAllByTestId("kpi-card");
		expect(kpiCards.length).toBeGreaterThan(0);
	});

	it("renders line chart for appointments", () => {
		render(<AppointmentAnalyticsView />);
		expect(screen.getByTestId("line-chart")).toBeInTheDocument();
	});

	it("renders bar chart for status breakdown", () => {
		render(<AppointmentAnalyticsView />);
		expect(screen.getByTestId("bar-chart")).toBeInTheDocument();
	});

	it("renders donut chart for modality breakdown", () => {
		render(<AppointmentAnalyticsView />);
		expect(screen.getByTestId("donut-chart")).toBeInTheDocument();
	});

	it("changes period when select value changes", async () => {
		const user = userEvent.setup();
		render(<AppointmentAnalyticsView />);
		const select = screen.getByTestId("period-select") as HTMLSelectElement;
		await user.selectOptions(select, "90d");
		expect(select.value).toBe("90d");
	});
});
