import { render, screen, waitFor } from "@testing-library/react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { beforeEach, describe, expect, it, vi } from "vitest";

const { mockSetAuth } = vi.hoisted(() => ({
	mockSetAuth: vi.fn(),
}));

const { mockReplace } = vi.hoisted(() => ({
	mockReplace: vi.fn(),
}));

vi.mock("js-cookie", () => ({
	default: {
		set: vi.fn(),
	},
}));

vi.mock("next/navigation", () => ({
	useRouter: vi.fn(() => ({
		replace: mockReplace,
	})),
	useSearchParams: vi.fn(() => ({
		get: vi.fn((key: string) => {
			if (key === "token") return "mock-token-123";
			return null;
		}),
	})),
}));

vi.mock("sonner", () => ({
	toast: {
		error: vi.fn(),
		success: vi.fn(),
	},
}));

vi.mock("@/features/auth", () => ({
	useAuthStore: vi.fn(
		(selector: (s: { setAuth: typeof mockSetAuth }) => typeof mockSetAuth) => {
			return selector({ setAuth: mockSetAuth });
		},
	),
}));

import GoogleCallbackContent from "./GoogleCallbackContent";

describe("GoogleCallbackContent", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders loading spinner container", () => {
		render(<GoogleCallbackContent />);
		expect(screen.getByText("Autenticando...")).toBeInTheDocument();
	});

	it("renders loading message", () => {
		render(<GoogleCallbackContent />);
		expect(screen.getByText("Aguarde um momento.")).toBeInTheDocument();
	});

	it("renders animated SVG spinner", () => {
		const { container } = render(<GoogleCallbackContent />);
		const svg = container.querySelector("svg");
		expect(svg).toBeInTheDocument();
		expect(svg).toHaveClass("animate-spin");
	});

	it("renders centered layout wrapper", () => {
		const { container } = render(<GoogleCallbackContent />);
		const wrapper = container.querySelector(
			".flex.flex-1.flex-col.items-center.justify-center",
		);
		expect(wrapper).toBeInTheDocument();
	});

	it("renders icon container with primary background", () => {
		const { container } = render(<GoogleCallbackContent />);
		const iconContainer = container.querySelector(".bg-primary\\/10");
		expect(iconContainer).toBeInTheDocument();
	});

	it("reads the token from the fragment and removes it from the address", () => {
		window.history.replaceState(
			null,
			"",
			"/auth/google-callback#token=fragment-token",
		);

		render(<GoogleCallbackContent />);

		expect(mockSetAuth).toHaveBeenCalledWith("fragment-token");
		expect(window.location.hash).toBe("");
	});

	describe("edge cases", () => {
		beforeEach(() => {
			window.history.replaceState(null, "", "/auth/google-callback");
			localStorage.clear();
		});

		it("sends to login with an error when no token arrives", async () => {
			vi.mocked(useSearchParams).mockReturnValueOnce({
				get: () => null,
			} as never);

			render(<GoogleCallbackContent />);

			await waitFor(() =>
				expect(toast.error).toHaveBeenCalledWith("Erro ao entrar com Google."),
			);
			expect(mockReplace).toHaveBeenCalledWith("/auth/login");
			expect(mockSetAuth).not.toHaveBeenCalled();
		});

		it("treats an empty fragment token as missing", async () => {
			window.history.replaceState(null, "", "/auth/google-callback#token=");
			vi.mocked(useSearchParams).mockReturnValueOnce({
				get: () => null,
			} as never);

			render(<GoogleCallbackContent />);

			await waitFor(() => expect(toast.error).toHaveBeenCalled());
			expect(mockSetAuth).not.toHaveBeenCalled();
		});

		it("falls back to the query token when the fragment has none", () => {
			render(<GoogleCallbackContent />);

			expect(mockSetAuth).toHaveBeenCalledWith("mock-token-123");
		});

		it("stores the refresh token from the fragment", () => {
			window.history.replaceState(
				null,
				"",
				"/auth/google-callback#token=fragment-token&refreshToken=refresh-1",
			);

			render(<GoogleCallbackContent />);

			expect(localStorage.getItem("refreshToken")).toBe("refresh-1");
		});

		it("clears a stale refresh token when the callback has none", () => {
			localStorage.setItem("refreshToken", "old-refresh");
			window.history.replaceState(null, "", "/auth/google-callback#token=t-2");

			render(<GoogleCallbackContent />);

			expect(mockSetAuth).toHaveBeenCalledWith("t-2");
			expect(localStorage.getItem("refreshToken")).toBeNull();
		});
	});

	it("volta para o caminho salvo antes do login com Google", () => {
		sessionStorage.setItem("postLoginRedirect", "/agenda");
		render(<GoogleCallbackContent />);
		expect(mockReplace).toHaveBeenCalledWith("/agenda");
		expect(sessionStorage.getItem("postLoginRedirect")).toBeNull();
	});
});
