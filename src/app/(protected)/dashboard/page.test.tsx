import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mockLoadUser = vi.hoisted(() => vi.fn());
const mockState = vi.hoisted(() => ({
	user: null as null | { id: string; name: string; role: string },
	error: null as string | null,
}));

vi.mock("@/features/auth", () => ({
	useUserStore: () => ({
		...mockState,
		isLoading: false,
		loadUser: mockLoadUser,
	}),
}));
vi.mock("@/components/custom/dashboard", () => ({
	Dashboard: ({ firstName }: { firstName: string }) => (
		<div>Olá, {firstName}</div>
	),
}));

import DashboardPage from "./page";

describe("DashboardPage loading", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		Object.assign(mockState, { user: null, error: null });
	});

	it("shows a skeleton, not the greeting, until the user has loaded", () => {
		render(<DashboardPage />);
		expect(screen.getByTestId("dashboard-skeleton")).toBeInTheDocument();
		expect(screen.queryByText(/Olá/)).not.toBeInTheDocument();
	});

	it("renders the dashboard once the user is loaded", () => {
		mockState.user = { id: "u-1", name: "Ana Souza", role: "PATIENT" };
		render(<DashboardPage />);
		expect(screen.getByText("Olá, Ana")).toBeInTheDocument();
	});

	it("shows an error with retry when the user fails to load", () => {
		mockState.error = "500";
		render(<DashboardPage />);
		expect(screen.queryByTestId("dashboard-skeleton")).not.toBeInTheDocument();
		fireEvent.click(screen.getByRole("button", { name: "Tentar novamente" }));
		expect(mockLoadUser).toHaveBeenCalledTimes(1);
	});
});
