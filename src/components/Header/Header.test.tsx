import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mockUsePathname = vi.hoisted(() => vi.fn());
const mockUseUserStore = vi.hoisted(() => vi.fn());

vi.mock("next/navigation", () => ({
	usePathname: mockUsePathname,
}));

vi.mock("@/features/auth", () => ({
	useUserStore: mockUseUserStore,
}));

vi.mock("@/components/logo", () => ({
	Logo: () => <div data-testid="logo">Logo</div>,
}));

vi.mock("@/components/custom/theme-switcher", () => ({
	ThemeSwitcher: () => <div data-testid="theme-switcher">Theme Switcher</div>,
}));

vi.mock("@/components/custom/notifications/notification-bell", () => ({
	NotificationBell: () => <div data-testid="notification-bell">Bell</div>,
}));

vi.mock("@/components/custom/header-dropdown", () => ({
	HeaderDropdown: ({ user }: { user: { role: string } }) => (
		<div data-testid="header-dropdown">Dropdown {user.role}</div>
	),
}));

vi.mock("@/components/Header/HeaderNav", () => ({
	HeaderNav: ({ items }: { items: Array<{ url: string; title: string }> }) => (
		<nav data-testid="header-nav">
			{items.map((item) => (
				<a key={item.url} href={item.url}>
					{item.title}
				</a>
			))}
		</nav>
	),
}));

import { Header } from "./Header";

describe("Header", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders logo", () => {
		mockUsePathname.mockReturnValue("/");
		mockUseUserStore.mockReturnValue({ user: null });
		render(<Header />);
		expect(screen.getByTestId("logo")).toBeInTheDocument();
	});

	it("renders theme switcher", () => {
		mockUsePathname.mockReturnValue("/");
		mockUseUserStore.mockReturnValue({ user: null });
		render(<Header />);
		expect(screen.getByTestId("theme-switcher")).toBeInTheDocument();
	});

	it("renders login button when user is not authenticated", () => {
		mockUsePathname.mockReturnValue("/");
		mockUseUserStore.mockReturnValue({ user: null });
		render(<Header />);
		expect(screen.getByRole("link", { name: /entrar/i })).toBeInTheDocument();
	});

	it("renders pricing link when user is not authenticated", () => {
		mockUsePathname.mockReturnValue("/");
		mockUseUserStore.mockReturnValue({ user: null });
		render(<Header />);
		expect(screen.getByRole("link", { name: /planos/i })).toBeInTheDocument();
	});

	it("renders create account link when user is not authenticated", () => {
		mockUsePathname.mockReturnValue("/");
		mockUseUserStore.mockReturnValue({ user: null });
		render(<Header />);
		expect(
			screen.getByRole("link", { name: /criar conta/i }),
		).toBeInTheDocument();
	});

	it("renders notification bell when user is authenticated", () => {
		mockUsePathname.mockReturnValue("/dashboard");
		mockUseUserStore.mockReturnValue({
			user: { role: "PROFESSIONAL", id: 1, name: "John" },
		});
		render(<Header />);
		expect(screen.getByTestId("notification-bell")).toBeInTheDocument();
	});

	it("renders header dropdown when user is authenticated", () => {
		mockUsePathname.mockReturnValue("/dashboard");
		mockUseUserStore.mockReturnValue({
			user: { role: "PROFESSIONAL", id: 1, name: "John" },
		});
		render(<Header />);
		expect(screen.getByTestId("header-dropdown")).toBeInTheDocument();
	});

	it("renders header nav when user is authenticated", () => {
		mockUsePathname.mockReturnValue("/dashboard");
		mockUseUserStore.mockReturnValue({
			user: { role: "PROFESSIONAL", id: 1, name: "John" },
		});
		render(<Header />);
		expect(screen.getByTestId("header-nav")).toBeInTheDocument();
	});

	it("does not render header nav when user is not authenticated", () => {
		mockUsePathname.mockReturnValue("/");
		mockUseUserStore.mockReturnValue({ user: null });
		render(<Header />);
		expect(screen.queryByTestId("header-nav")).not.toBeInTheDocument();
	});
});
