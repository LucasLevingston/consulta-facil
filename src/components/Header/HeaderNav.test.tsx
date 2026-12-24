import { render, screen } from "@testing-library/react";
import { Users } from "lucide-react";
import { describe, expect, it } from "vitest";
import type { NavItem } from "./Header.nav";
import { HeaderNav } from "./HeaderNav";

const mockIcon = Users;

describe("HeaderNav", () => {
	const mockItems: NavItem[] = [
		{
			url: "/dashboard",
			title: "Dashboard",
			icon: mockIcon,
		},
		{
			url: "/appointments",
			title: "Appointments",
			icon: mockIcon,
		},
		{
			url: "/settings",
			title: "Settings",
			icon: mockIcon,
		},
	];

	it("renders all navigation items", () => {
		render(<HeaderNav items={mockItems} isActive={() => false} />);
		expect(
			screen.getByRole("link", { name: /dashboard/i }),
		).toBeInTheDocument();
		expect(
			screen.getByRole("link", { name: /appointments/i }),
		).toBeInTheDocument();
		expect(screen.getByRole("link", { name: /settings/i })).toBeInTheDocument();
	});

	it("renders navigation with correct href", () => {
		render(<HeaderNav items={mockItems} isActive={() => false} />);
		expect(screen.getByRole("link", { name: /dashboard/i })).toHaveAttribute(
			"href",
			"/dashboard",
		);
		expect(screen.getByRole("link", { name: /appointments/i })).toHaveAttribute(
			"href",
			"/appointments",
		);
	});

	it("applies active class to active link", () => {
		const isActive = (url: string) => url === "/dashboard";
		render(<HeaderNav items={mockItems} isActive={isActive} />);
		const dashboardLink = screen.getByRole("link", { name: /dashboard/i });
		expect(dashboardLink).toHaveClass("bg-primary/10");
		expect(dashboardLink).toHaveClass("text-primary");
	});

	it("applies inactive class to inactive links", () => {
		const isActive = (url: string) => url === "/dashboard";
		render(<HeaderNav items={mockItems} isActive={isActive} />);
		const appointmentsLink = screen.getByRole("link", {
			name: /appointments/i,
		});
		expect(appointmentsLink).toHaveClass("text-muted-foreground");
	});

	it("renders navigation bar in a nav element", () => {
		render(<HeaderNav items={mockItems} isActive={() => false} />);
		expect(screen.getByRole("navigation")).toBeInTheDocument();
	});

	it("renders empty nav when items array is empty", () => {
		render(<HeaderNav items={[]} isActive={() => false} />);
		const nav = screen.getByRole("navigation");
		expect(nav.children.length).toBe(0);
	});

	it("renders each item with an icon", () => {
		render(<HeaderNav items={mockItems} isActive={() => false} />);
		const links = screen.getAllByRole("link");
		links.forEach((link) => {
			const svg = link.querySelector("svg");
			expect(svg).toBeInTheDocument();
		});
	});

	it("applies correct styling classes to nav container", () => {
		render(<HeaderNav items={mockItems} isActive={() => false} />);
		const nav = screen.getByRole("navigation");
		expect(nav).toHaveClass("hidden");
		expect(nav).toHaveClass("lg:flex");
	});
});
