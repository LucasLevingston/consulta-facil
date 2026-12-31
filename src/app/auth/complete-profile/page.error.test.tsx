import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mockLoadUser = vi.hoisted(() => vi.fn());
const mockUserState = vi.hoisted(() => ({
	user: null as null | { id: string; email: string },
	isLoading: false,
	error: null as string | null,
}));

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock("@/features/auth", () => ({
	useAuthStore: () => ({ isAuthenticated: true }),
	useUserStore: () => ({ ...mockUserState, loadUser: mockLoadUser }),
}));
vi.mock("@/components/custom/loading", () => ({
	Loading: () => <div data-testid="loading" />,
}));
vi.mock("@/components/logo", () => ({ Logo: () => <div /> }));
vi.mock("@/components/forms/PatientDetails/PatientDetailsForm", () => ({
	default: () => <div data-testid="patient-form" />,
}));

import CompleteProfilePage from "./page";

describe("CompleteProfilePage load failure", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		Object.assign(mockUserState, {
			user: null,
			isLoading: false,
			error: "500",
		});
	});

	it("shows an error with retry instead of spinning when the user fails to load", () => {
		render(<CompleteProfilePage />);
		expect(screen.queryByTestId("loading")).not.toBeInTheDocument();
		expect(
			screen.getByText("Não foi possível carregar seu cadastro."),
		).toBeInTheDocument();
	});

	it("retries the load from the error state", () => {
		render(<CompleteProfilePage />);
		fireEvent.click(screen.getByRole("button", { name: "Tentar novamente" }));
		expect(mockLoadUser).toHaveBeenCalledTimes(1);
	});

	it("keeps showing the spinner while the user is loading", () => {
		mockUserState.isLoading = true;
		render(<CompleteProfilePage />);
		expect(screen.getByTestId("loading")).toBeInTheDocument();
	});
});
