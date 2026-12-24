import { render, screen } from "@testing-library/react";
import { Building2, Home, Users } from "lucide-react";
import { describe, expect, it } from "vitest";
import type { NavItem } from "./Header/Header.nav";
import { HeaderNav } from "./Header/HeaderNav";

describe("HeaderNav", () => {
	const mockNavItems: NavItem[] = [
		{ title: "Dashboard", url: "/dashboard", icon: Home },
		{ title: "Profissionais", url: "/professionals", icon: Users },
		{ title: "Clínicas", url: "/clinics", icon: Building2 },
	];

	it("renders all navigation items", () => {
		render(<HeaderNav items={mockNavItems} isActive={() => false} />);

		expect(screen.getByText("Dashboard")).toBeInTheDocument();
		expect(screen.getByText("Profissionais")).toBeInTheDocument();
		expect(screen.getByText("Clínicas")).toBeInTheDocument();
	});

	it("renders navigation as links with correct href", () => {
		render(<HeaderNav items={mockNavItems} isActive={() => false} />);

		const dashboardLink = screen.getByRole("link", { name: /dashboard/i });
		expect(dashboardLink).toHaveAttribute("href", "/dashboard");

		const professionalsLink = screen.getByRole("link", {
			name: /profissionais/i,
		});
		expect(professionalsLink).toHaveAttribute("href", "/professionals");
	});

	it("applies active styling when isActive returns true", () => {
		render(
			<HeaderNav
				items={mockNavItems}
				isActive={(url) => url === "/dashboard"}
			/>,
		);

		const dashboardLink = screen.getByRole("link", { name: /dashboard/i });
		expect(dashboardLink).toHaveClass("bg-primary/10");
		expect(dashboardLink).toHaveClass("text-primary");
	});

	it("applies inactive styling when isActive returns false", () => {
		render(<HeaderNav items={mockNavItems} isActive={() => false} />);

		const dashboardLink = screen.getByRole("link", { name: /dashboard/i });
		expect(dashboardLink).toHaveClass("text-muted-foreground");
		expect(dashboardLink).not.toHaveClass("bg-primary/10");
	});

	it("renders icon for each navigation item", () => {
		const { container } = render(
			<HeaderNav items={mockNavItems} isActive={() => false} />,
		);

		const svgElements = container.querySelectorAll("svg");
		expect(svgElements.length).toBe(mockNavItems.length);
	});

	it("renders empty nav when no items provided", () => {
		const { container } = render(
			<HeaderNav items={[]} isActive={() => false} />,
		);

		const nav = container.querySelector("nav");
		expect(nav).toBeInTheDocument();
		expect(nav?.children.length).toBe(0);
	});

	it("distinguishes between active and inactive items", () => {
		render(
			<HeaderNav
				items={mockNavItems}
				isActive={(url) => url === "/dashboard" || url === "/clinics"}
			/>,
		);

		const dashboardLink = screen.getByRole("link", { name: /dashboard/i });
		const professionalsLink = screen.getByRole("link", {
			name: /profissionais/i,
		});
		const clinicsLink = screen.getByRole("link", { name: /clínicas/i });

		expect(dashboardLink).toHaveClass("bg-primary/10");
		expect(professionalsLink).not.toHaveClass("bg-primary/10");
		expect(clinicsLink).toHaveClass("bg-primary/10");
	});

	it("renders navigation with proper layout classes", () => {
		const { container } = render(
			<HeaderNav items={mockNavItems} isActive={() => false} />,
		);

		const nav = container.querySelector("nav");
		expect(nav).toHaveClass("hidden");
		expect(nav).toHaveClass("lg:flex");
		expect(nav).toHaveClass("gap-0.5");
	});

	it("handles single navigation item", () => {
		const singleItem: NavItem[] = [
			{ title: "Dashboard", url: "/dashboard", icon: Home },
		];

		render(<HeaderNav items={singleItem} isActive={() => false} />);

		expect(screen.getByText("Dashboard")).toBeInTheDocument();
		const link = screen.getByRole("link");
		expect(link).toHaveAttribute("href", "/dashboard");
	});

	it("renders many navigation items correctly", () => {
		const manyItems: NavItem[] = Array.from({ length: 10 }, (_, i) => ({
			title: `Item ${i}`,
			url: `/item-${i}`,
			icon: Home,
		}));

		render(<HeaderNav items={manyItems} isActive={() => false} />);

		for (let i = 0; i < 10; i++) {
			expect(screen.getByText(`Item ${i}`)).toBeInTheDocument();
		}
	});
});
