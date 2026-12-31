import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({ useRouter: vi.fn() }));
vi.mock("@/store/useUserStore", () => ({ useUserStore: vi.fn() }));

import { useRouter } from "next/navigation";
import { useUserStore } from "@/store/useUserStore";
import { AdminGuard } from "./admin-guard";

const mockReplace = vi.fn();
const mockLoadUser = vi.fn();

function setStore(state: Record<string, unknown>) {
	vi.mocked(useUserStore).mockReturnValue({
		loadUser: mockLoadUser,
		...state,
	} as never);
}

describe("AdminGuard when the user load fails", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		vi.mocked(useRouter).mockReturnValue({ replace: mockReplace } as never);
	});

	it("does not send the user to login on a non-401 failure", () => {
		setStore({ user: null, isLoading: false, error: "Network Error" });
		render(
			<AdminGuard>
				<div>Conteúdo</div>
			</AdminGuard>,
		);
		expect(mockReplace).not.toHaveBeenCalled();
		expect(
			screen.getByText("Não foi possível verificar seu acesso."),
		).toBeInTheDocument();
	});

	it("retries the user load from the error state", () => {
		setStore({ user: null, isLoading: false, error: "500" });
		render(
			<AdminGuard>
				<div>Conteúdo</div>
			</AdminGuard>,
		);
		fireEvent.click(screen.getByRole("button", { name: "Tentar novamente" }));
		expect(mockLoadUser).toHaveBeenCalledTimes(1);
	});

	it("still redirects to login when there is no user and no error (401)", () => {
		setStore({ user: null, isLoading: false, error: null });
		render(
			<AdminGuard>
				<div>Conteúdo</div>
			</AdminGuard>,
		);
		expect(mockReplace).toHaveBeenCalledWith("/auth/login");
	});
});
