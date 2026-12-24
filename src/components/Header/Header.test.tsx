import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/features/auth", () => ({
	useUserStore: vi.fn(() => ({ user: null })),
}));
vi.mock("next/navigation", () => ({
	usePathname: vi.fn(() => "/"),
}));
vi.mock("@/components/logo", () => ({
	Logo: vi.fn(() => <div data-testid="logo" />),
}));
vi.mock("./HeaderNav", () => ({
	HeaderNav: vi.fn(() => <nav data-testid="header-nav" />),
}));
vi.mock("@/components/custom/theme-switcher", () => ({
	ThemeSwitcher: vi.fn(() => null),
}));
vi.mock("@/components/custom/notifications/notification-bell", () => ({
	NotificationBell: vi.fn(() => null),
}));
vi.mock("@/components/custom/header-dropdown", () => ({
	HeaderDropdown: vi.fn(() => null),
}));
vi.mock("@/components/custom/custom-button", () => ({
	CustomButton: vi.fn(({ children }: { children: React.ReactNode }) => (
		<button type="button">{children}</button>
	)),
}));

import { useUserStore } from "@/features/auth";
import { Header } from "./Header";

const mockUseUserStore = vi.mocked(useUserStore);

describe("Header", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mockUseUserStore.mockReturnValue({ user: null } as never);
	});

	it("renders Logo", () => {
		render(<Header />);
		expect(screen.getByTestId("logo")).toBeInTheDocument();
	});

	it("shows 'Entrar' link when user is null", () => {
		render(<Header />);
		expect(screen.getByRole("link", { name: "Entrar" })).toBeInTheDocument();
	});

	it("shows 'Criar conta' link when user is null", () => {
		render(<Header />);
		expect(
			screen.getByRole("link", { name: "Criar conta" }),
		).toBeInTheDocument();
	});

	it("renders HeaderNav when user is logged in", () => {
		mockUseUserStore.mockReturnValue({
			user: {
				role: "PATIENT",
				name: "Test User",
			},
		} as never);

		render(<Header />);
		expect(screen.getByTestId("header-nav")).toBeInTheDocument();
	});

	it("does not show login buttons when user is logged in", () => {
		mockUseUserStore.mockReturnValue({
			user: {
				role: "PATIENT",
				name: "Test User",
			},
		} as never);

		render(<Header />);
		expect(
			screen.queryByRole("link", { name: "Entrar" }),
		).not.toBeInTheDocument();
		expect(
			screen.queryByRole("link", { name: "Criar conta" }),
		).not.toBeInTheDocument();
	});
});
