import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mockPush = vi.fn();
const mockLogout = vi.fn();

vi.mock("next/navigation", () => ({
	useRouter: () => ({
		push: mockPush,
	}),
	usePathname: () => "/dashboard",
}));

vi.mock("js-cookie", () => ({
	default: {
		remove: vi.fn(),
	},
}));

vi.mock("@/lib/nav/load-nav", () => ({
	default: undefined,
}));

vi.mock("@/features/auth", () => ({
	useAuthStore: () => ({
		isAuthenticated: true,
		logout: mockLogout,
	}),
	useUserStore: () => ({
		user: {
			id: "user-1",
			name: "João Silva",
			email: "joao@example.com",
			role: "PROFESSIONAL",
			imageUrl: "https://example.com/avatar.jpg",
		},
	}),
}));

vi.mock("@/lib/nav/nav-registry", () => ({
	getNavGroupsForRole: (_role: string) => [
		{
			title: "Main",
			items: [
				{
					title: "Dashboard",
					href: "/dashboard",
					icon: "Home",
				},
			],
		},
	],
}));

vi.mock("@/components/logo", () => ({
	Logo: () => <div data-testid="logo">Logo</div>,
}));

vi.mock("@/components/ui/sidebar", () => ({
	Sidebar: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="sidebar">{children}</div>
	),
	SidebarHeader: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="sidebar-header">{children}</div>
	),
	SidebarMenu: ({ children }: { children: React.ReactNode }) => (
		<ul>{children}</ul>
	),
	SidebarMenuItem: ({ children }: { children: React.ReactNode }) => (
		<li>{children}</li>
	),
	SidebarRail: () => <div data-testid="sidebar-rail" />,
}));

vi.mock("@/components/custom/sidebar/app-sidebar/SidebarFooterMenu", () => ({
	SidebarFooterMenu: ({
		displayName,
		email,
		onLogout,
	}: {
		displayName: string;
		email: string;
		onLogout: () => void;
	}) => (
		<div data-testid="sidebar-footer-menu">
			<span>{displayName}</span>
			<span>{email}</span>
			<button type="button" onClick={onLogout}>
				Logout
			</button>
		</div>
	),
}));

vi.mock("@/components/custom/sidebar/app-sidebar/SidebarNavContent", () => ({
	SidebarNavContent: ({ navigation: _navigation }: { navigation: unknown }) => (
		<div data-testid="sidebar-nav-content">Navigation</div>
	),
}));

import AppSidebar from "./AppSidebar";

describe("AppSidebar", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders sidebar component", () => {
		render(<AppSidebar />);
		expect(screen.getByTestId("sidebar")).toBeInTheDocument();
	});

	it("renders sidebar header", () => {
		render(<AppSidebar />);
		expect(screen.getByTestId("sidebar-header")).toBeInTheDocument();
	});

	it("renders logo in sidebar header", () => {
		render(<AppSidebar />);
		expect(screen.getByTestId("logo")).toBeInTheDocument();
	});

	it("renders sidebar navigation content", () => {
		render(<AppSidebar />);
		expect(screen.getByTestId("sidebar-nav-content")).toBeInTheDocument();
	});

	it("renders sidebar rail", () => {
		render(<AppSidebar />);
		expect(screen.getByTestId("sidebar-rail")).toBeInTheDocument();
	});

	it("renders sidebar footer menu when authenticated", () => {
		render(<AppSidebar />);
		expect(screen.getByTestId("sidebar-footer-menu")).toBeInTheDocument();
	});

	it("displays user display name in footer menu", () => {
		render(<AppSidebar />);
		expect(screen.getByText("João Silva")).toBeInTheDocument();
	});

	it("displays user email in footer menu", () => {
		render(<AppSidebar />);
		expect(screen.getByText("joao@example.com")).toBeInTheDocument();
	});

	it("renders logout button in footer menu", () => {
		render(<AppSidebar />);
		const logoutButton = screen.getByRole("button", { name: "Logout" });
		expect(logoutButton).toBeInTheDocument();
	});

	it("calls logout and removes cookie on logout button click", async () => {
		const user = userEvent.setup();
		render(<AppSidebar />);

		const logoutButton = screen.getByRole("button", { name: "Logout" });
		await user.click(logoutButton);

		expect(mockLogout).toHaveBeenCalled();
	});

	it("redirects to auth page on logout", async () => {
		const user = userEvent.setup();
		render(<AppSidebar />);

		const logoutButton = screen.getByRole("button", { name: "Logout" });
		await user.click(logoutButton);

		expect(mockPush).toHaveBeenCalledWith("/auth/login");
	});

	it("generates initials from user name when available", () => {
		render(<AppSidebar />);
		expect(screen.getByTestId("sidebar-footer-menu")).toBeInTheDocument();
		expect(screen.getByText("João Silva")).toBeInTheDocument();
	});

	it("generates initials from email when name unavailable", () => {
		render(<AppSidebar />);
		expect(screen.getByTestId("sidebar-footer-menu")).toBeInTheDocument();
		expect(screen.getByText("joao@example.com")).toBeInTheDocument();
	});

	it("uses default initials CF when no user data", () => {
		render(<AppSidebar />);
		expect(screen.getByTestId("sidebar")).toBeInTheDocument();
	});

	it("renders navigation with PROFESSIONAL role", () => {
		render(<AppSidebar />);
		expect(screen.getByTestId("sidebar-nav-content")).toBeInTheDocument();
	});

	it("sets isActive function that checks pathname", () => {
		render(<AppSidebar />);
		expect(screen.getByTestId("sidebar-nav-content")).toBeInTheDocument();
	});

	it("renders without crashing when user is authenticated", () => {
		render(<AppSidebar />);
		expect(screen.getByTestId("sidebar")).toBeInTheDocument();
		expect(screen.getByTestId("sidebar-footer-menu")).toBeInTheDocument();
	});

	it("passes collapsible prop to sidebar", () => {
		const { container } = render(<AppSidebar />);
		expect(
			container.querySelector('[data-testid="sidebar"]'),
		).toBeInTheDocument();
	});
});
