import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/features/auth", () => ({
	useUserStore: vi.fn(),
}));

vi.mock("next/navigation", () => ({
	usePathname: () => "/dashboard",
}));

vi.mock("next/link", () => ({
	default: ({ children, href }: Record<string, unknown>) => (
		<a href={String(href)}>{children}</a>
	),
}));

vi.mock("@/components/custom/custom-button", () => ({
	CustomButton: ({ children, variant: _variant }: Record<string, unknown>) => (
		<button type="button">{children}</button>
	),
}));

vi.mock("@/components/custom/header-dropdown", () => ({
	HeaderDropdown: () => <div>HeaderDropdown</div>,
}));

vi.mock("@/components/custom/notifications/notification-bell", () => ({
	NotificationBell: () => <div>NotificationBell</div>,
}));

vi.mock("@/components/custom/theme-switcher", () => ({
	ThemeSwitcher: () => <div>ThemeSwitcher</div>,
}));

vi.mock("@/components/logo", () => ({
	Logo: () => <div>Logo</div>,
}));

vi.mock("@/components/Header/HeaderNav", () => ({
	HeaderNav: ({ items }: Record<string, unknown>) => (
		<div>HeaderNav {Array.isArray(items) ? items.length : 0}</div>
	),
}));

import { useUserStore } from "@/features/auth";
import { Header } from "./Header";

const mockUseUserStore = vi.mocked(useUserStore);

describe("Header", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders header element", () => {
		mockUseUserStore.mockReturnValue({ user: null } as never);
		const { container } = render(<Header />);
		expect(container.querySelector("header")).toBeInTheDocument();
	});

	it("renders logo", () => {
		mockUseUserStore.mockReturnValue({ user: null } as never);
		render(<Header />);
		expect(screen.getByText("Logo")).toBeInTheDocument();
	});

	it("renders theme switcher", () => {
		mockUseUserStore.mockReturnValue({ user: null } as never);
		render(<Header />);
		expect(screen.getByText("ThemeSwitcher")).toBeInTheDocument();
	});

	it("renders login and register buttons when user is not logged in", () => {
		mockUseUserStore.mockReturnValue({ user: null } as never);
		render(<Header />);
		expect(screen.getByRole("link", { name: /Entrar/ })).toBeInTheDocument();
	});

	it("renders pricing link when user is not logged in", () => {
		mockUseUserStore.mockReturnValue({ user: null } as never);
		render(<Header />);
		expect(screen.getByRole("link", { name: /Planos/ })).toBeInTheDocument();
	});

	it("renders header nav when user is logged in", () => {
		mockUseUserStore.mockReturnValue({
			user: { role: "PATIENT" },
		} as never);
		render(<Header />);
		expect(screen.getByText(/HeaderNav/)).toBeInTheDocument();
	});

	it("renders notification bell when user is logged in", () => {
		mockUseUserStore.mockReturnValue({
			user: { role: "PATIENT" },
		} as never);
		render(<Header />);
		expect(screen.getByText("NotificationBell")).toBeInTheDocument();
	});

	it("renders header dropdown when user is logged in", () => {
		mockUseUserStore.mockReturnValue({
			user: { role: "PATIENT" },
		} as never);
		render(<Header />);
		expect(screen.getByText("HeaderDropdown")).toBeInTheDocument();
	});

	it("does not render header nav when user is null", () => {
		mockUseUserStore.mockReturnValue({ user: null } as never);
		render(<Header />);
		expect(screen.queryByText(/HeaderNav/)).not.toBeInTheDocument();
	});

	it("applies sticky positioning and proper z-index", () => {
		mockUseUserStore.mockReturnValue({ user: null } as never);
		const { container } = render(<Header />);
		const header = container.querySelector("header");
		expect(header).toHaveClass("sticky");
		expect(header).toHaveClass("z-50");
	});
});
