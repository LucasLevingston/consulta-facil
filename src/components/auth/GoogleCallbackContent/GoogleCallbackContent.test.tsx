import { render, screen } from "@testing-library/react";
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
});
