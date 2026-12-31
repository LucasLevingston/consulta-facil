import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mockRefetchProfile = vi.hoisted(() => vi.fn());
const mockHook = vi.hoisted(() => ({
	value: {} as Record<string, unknown>,
}));

vi.mock("./useDashboardData", () => ({
	useDashboardData: () => ({
		stats: { total: 0, confirmed: 0, pending: 0, completed: 0, canceled: 0 },
		upcoming: [],
		confirm: vi.fn(),
		complete: vi.fn(),
		refetch: vi.fn(),
		refetchProfile: mockRefetchProfile,
		...mockHook.value,
	}),
}));
vi.mock("./DashboardHero", () => ({ DashboardHero: () => <div /> }));
vi.mock("./DashboardStatsSection", () => ({
	DashboardStatsSection: () => <div data-testid="stats" />,
}));
vi.mock("./PatientCtaCard", () => ({ PatientCtaCard: () => <div /> }));
vi.mock("./QuickAccessCard", () => ({ QuickAccessCard: () => <div /> }));

import { Dashboard } from "./Dashboard";

describe("Dashboard data states", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mockHook.value = {};
	});

	it("shows a profile error with retry for a professional when the profile fails", () => {
		mockHook.value = { profileFailed: true };
		render(<Dashboard firstName="Ana" userRole="PROFESSIONAL" />);
		expect(
			screen.getByText("Não foi possível carregar seu perfil profissional."),
		).toBeInTheDocument();
		expect(screen.queryByTestId("stats")).not.toBeInTheDocument();
		fireEvent.click(screen.getByRole("button", { name: "Tentar novamente" }));
		expect(mockRefetchProfile).toHaveBeenCalledTimes(1);
	});

	it("shows a skeleton instead of empty stats while data loads", () => {
		mockHook.value = { isLoading: true };
		render(<Dashboard firstName="Ana" userRole="PATIENT" />);
		expect(screen.getByTestId("stats-skeleton")).toBeInTheDocument();
		expect(screen.queryByTestId("stats")).not.toBeInTheDocument();
	});

	it("shows the stats once data has loaded", () => {
		render(<Dashboard firstName="Ana" userRole="PATIENT" />);
		expect(screen.getByTestId("stats")).toBeInTheDocument();
	});
});
