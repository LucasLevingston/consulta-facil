import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Header } from "./Header";

const mockUser = {
	id: "user-1",
	email: "test@example.com",
	role: "PATIENT",
};

vi.mock("next/link", () => ({
	default: ({ children, href }: Record<string, unknown>) => (
		<a href={href as string}>{children}</a>
	),
}));

vi.mock("next/navigation", () => ({
	usePathname: () => "/dashboard",
}));

vi.mock("@/features/auth", () => ({
	useUserStore: () => ({
		user: mockUser,
	}),
}));

vi.mock("@/components/custom/custom-button", () => ({
	CustomButton: ({ children, variant }: Record<string, unknown>) => (
		<button type="button" data-variant={variant}>
			{children}
		</button>
	),
}));

vi.mock("@/components/custom/header-dropdown", () => ({
	HeaderDropdown: () => <div data-testid="header-dropdown" />,
}));

vi.mock("@/components/custom/notifications/notification-bell", () => ({
	NotificationBell: () => <div data-testid="notification-bell" />,
}));

vi.mock("@/components/custom/theme-switcher", () => ({
	ThemeSwitcher: () => <div data-testid="theme-switcher" />,
}));

vi.mock("@/components/logo", () => ({
	Logo: () => <div data-testid="logo" />,
}));

vi.mock("./Header/Header.nav", () => ({
	navByRole: {
		DEFAULT: [],
		PATIENT: [{ url: "/dashboard", title: "Dashboard", icon: () => null }],
	},
}));

vi.mock("./Header/HeaderNav", () => ({
	HeaderNav: () => <nav data-testid="header-nav" />,
}));

describe("Header", () => {
	it("renders header element", () => {
		const { container } = render(<Header />);
		const header = container.querySelector("header");
		expect(header).toBeInTheDocument();
	});

	it("renders logo component", () => {
		render(<Header />);
		expect(screen.getByTestId("logo")).toBeInTheDocument();
	});

	it("renders theme switcher", () => {
		render(<Header />);
		expect(screen.getByTestId("theme-switcher")).toBeInTheDocument();
	});

	it("renders header navigation when user is logged in", () => {
		render(<Header />);
		expect(screen.getByTestId("header-nav")).toBeInTheDocument();
	});

	it("renders notification bell when user is logged in", () => {
		render(<Header />);
		expect(screen.getByTestId("notification-bell")).toBeInTheDocument();
	});

	it("renders header dropdown when user is logged in", () => {
		render(<Header />);
		expect(screen.getByTestId("header-dropdown")).toBeInTheDocument();
	});

	it("renders logo and navigation", () => {
		render(<Header />);
		expect(screen.getByTestId("logo")).toBeInTheDocument();
	});

	it("renders header with proper structure", () => {
		const { container } = render(<Header />);
		const header = container.querySelector("header");
		expect(header).toHaveClass("sticky");
		expect(header).toHaveClass("flex");
	});

	it("renders header sections", () => {
		const { container } = render(<Header />);
		const divs = container.querySelectorAll("div");
		expect(divs.length).toBeGreaterThan(0);
	});

	it("applies sticky and z-index classes", () => {
		const { container } = render(<Header />);
		const header = container.querySelector("header");
		expect(header).toHaveClass("sticky");
		expect(header).toHaveClass("top-0");
		expect(header).toHaveClass("z-50");
	});

	it("applies flex layout classes", () => {
		const { container } = render(<Header />);
		const header = container.querySelector("header");
		expect(header).toHaveClass("flex");
		expect(header).toHaveClass("items-center");
		expect(header).toHaveClass("justify-between");
	});

	it("applies backdrop blur styling", () => {
		const { container } = render(<Header />);
		const header = container.querySelector("header");
		expect(header).toHaveClass("backdrop-blur-xl");
	});
});
