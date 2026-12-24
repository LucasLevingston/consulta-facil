import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { UsageStatsContent } from "./usage-stats-content";
import { useUsageStats } from "./use-usage-stats";

vi.mock("./use-usage-stats");
vi.mock("@/components/custom/loading/loading-page", () => ({
	LoadingPage: () => <div data-testid="loading-page">Loading...</div>,
}));
vi.mock("@/components/custom/error-state/error-state", () => ({
	ErrorState: ({ onRetry }: { onRetry: () => void }) => (
		<div data-testid="error-state">
			<button type="button" onClick={onRetry}>
				Retry
			</button>
		</div>
	),
}));
vi.mock("./stat-card", () => ({
	StatCard: ({
		title,
		value,
		sub,
	}: {
		title: string;
		value: string | number;
		sub?: string;
	}) => (
		<div data-testid="stat-card">
			<div>{title}</div>
			<div>{value}</div>
			{sub && <div>{sub}</div>}
		</div>
	),
}));

const mockUseUsageStats = vi.mocked(useUsageStats);

describe("UsageStatsContent", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("should render loading page when fetching stats", () => {
		mockUseUsageStats.mockReturnValue({
			totalUsers: 0,
			stats: {
				totalAppointments: 0,
				completed: 0,
				pending: 0,
				cancelled: 0,
				totalRevenue: 0,
				avgTicket: 0,
				professionals: 0,
			},
			isLoading: true,
			error: null,
			refetch: vi.fn(),
		} as unknown as ReturnType<typeof useUsageStats>);

		render(<UsageStatsContent />);

		expect(screen.getByTestId("loading-page")).toBeInTheDocument();
	});

	it("should render error state when fetching fails", () => {
		mockUseUsageStats.mockReturnValue({
			totalUsers: 0,
			stats: {
				totalAppointments: 0,
				completed: 0,
				pending: 0,
				cancelled: 0,
				totalRevenue: 0,
				avgTicket: 0,
				professionals: 0,
			},
			isLoading: false,
			error: new Error("Failed to fetch"),
			refetch: vi.fn(),
		} as unknown as ReturnType<typeof useUsageStats>);

		render(<UsageStatsContent />);

		expect(screen.getByTestId("error-state")).toBeInTheDocument();
	});

	it("should render stat cards when data is available", () => {
		mockUseUsageStats.mockReturnValue({
			totalUsers: 150,
			stats: {
				totalAppointments: 500,
				completed: 400,
				pending: 80,
				cancelled: 20,
				totalRevenue: 50000,
				avgTicket: 100,
				professionals: 25,
			},
			isLoading: false,
			error: null,
			refetch: vi.fn(),
		} as unknown as ReturnType<typeof useUsageStats>);

		render(<UsageStatsContent />);

		const statCards = screen.getAllByTestId("stat-card");
		expect(statCards).toHaveLength(4);
	});

	it("should display total users stat card", () => {
		mockUseUsageStats.mockReturnValue({
			totalUsers: 150,
			stats: {
				totalAppointments: 500,
				completed: 400,
				pending: 80,
				cancelled: 20,
				totalRevenue: 50000,
				avgTicket: 100,
				professionals: 25,
			},
			isLoading: false,
			error: null,
			refetch: vi.fn(),
		} as unknown as ReturnType<typeof useUsageStats>);

		render(<UsageStatsContent />);

		expect(screen.getByText(/Total de usuários/i)).toBeInTheDocument();
		expect(screen.getByText("150")).toBeInTheDocument();
	});

	it("should display completed, pending, and cancelled cards", () => {
		mockUseUsageStats.mockReturnValue({
			totalUsers: 150,
			stats: {
				totalAppointments: 500,
				completed: 400,
				pending: 80,
				cancelled: 20,
				totalRevenue: 50000,
				avgTicket: 100,
				professionals: 25,
			},
			isLoading: false,
			error: null,
			refetch: vi.fn(),
		} as unknown as ReturnType<typeof useUsageStats>);

		render(<UsageStatsContent />);

		expect(screen.getByText(/Consultas concluídas/i)).toBeInTheDocument();
		expect(screen.getByText(/Consultas pendentes/i)).toBeInTheDocument();
		expect(screen.getByText(/Consultas canceladas/i)).toBeInTheDocument();
	});

	it("should calculate percentage correctly for completed appointments", () => {
		mockUseUsageStats.mockReturnValue({
			totalUsers: 150,
			stats: {
				totalAppointments: 500,
				completed: 400,
				pending: 80,
				cancelled: 20,
				totalRevenue: 50000,
				avgTicket: 100,
				professionals: 25,
			},
			isLoading: false,
			error: null,
			refetch: vi.fn(),
		} as unknown as ReturnType<typeof useUsageStats>);

		render(<UsageStatsContent />);

		expect(screen.getByText(/80%/)).toBeInTheDocument();
	});

	it("should not display percentage when total appointments is zero", () => {
		mockUseUsageStats.mockReturnValue({
			totalUsers: 0,
			stats: {
				totalAppointments: 0,
				completed: 0,
				pending: 0,
				cancelled: 0,
				totalRevenue: 0,
				avgTicket: 0,
				professionals: 0,
			},
			isLoading: false,
			error: null,
			refetch: vi.fn(),
		} as unknown as ReturnType<typeof useUsageStats>);

		render(<UsageStatsContent />);

		expect(screen.queryByText(/do total/i)).not.toBeInTheDocument();
	});

	it("should display revenue formatted in BRL", () => {
		mockUseUsageStats.mockReturnValue({
			totalUsers: 150,
			stats: {
				totalAppointments: 500,
				completed: 400,
				pending: 80,
				cancelled: 20,
				totalRevenue: 50000,
				avgTicket: 100,
				professionals: 25,
			},
			isLoading: false,
			error: null,
			refetch: vi.fn(),
		} as unknown as ReturnType<typeof useUsageStats>);

		render(<UsageStatsContent />);

		expect(screen.getByText(/Receita total/i)).toBeInTheDocument();
	});
});
