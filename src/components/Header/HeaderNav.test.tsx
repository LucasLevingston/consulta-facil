import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/link", () => {
	return {
		default: ({
			href,
			children,
			className,
		}: {
			href: string;
			children: React.ReactNode;
			className?: string;
		}) => (
			<a href={href} className={className}>
				{children}
			</a>
		),
	};
});

vi.mock("@/lib/utils/cn", () => ({
	cn: (...classes: unknown[]) => classes.filter(Boolean).join(" "),
}));

import type { NavItem } from "./Header.nav";
import { HeaderNav } from "./HeaderNav";

describe("HeaderNav", () => {
	const mockNavItems: NavItem[] = [
		{
			title: "Home",
			url: "/",
			icon: () => <span data-testid="home-icon"></span>,
		},
		{
			title: "About",
			url: "/about",
			icon: () => <span data-testid="about-icon"></span>,
		},
		{
			title: "Services",
			url: "/services",
			icon: () => <span data-testid="services-icon"></span>,
		},
	];

	const mockIsActive = (url: string) => url === "/";

	it("renders nav element", () => {
		const { container } = render(
			<HeaderNav items={mockNavItems} isActive={mockIsActive} />,
		);

		const nav = container.querySelector("nav");
		expect(nav).toBeInTheDocument();
	});

	it("renders all navigation links", () => {
		render(<HeaderNav items={mockNavItems} isActive={mockIsActive} />);

		expect(screen.getByRole("link", { name: /Home/i })).toBeInTheDocument();
		expect(screen.getByRole("link", { name: /About/i })).toBeInTheDocument();
		expect(screen.getByRole("link", { name: /Services/i })).toBeInTheDocument();
	});

	it("creates links with correct hrefs", () => {
		render(<HeaderNav items={mockNavItems} isActive={mockIsActive} />);

		expect(screen.getByRole("link", { name: /Home/i })).toHaveAttribute(
			"href",
			"/",
		);
		expect(screen.getByRole("link", { name: /About/i })).toHaveAttribute(
			"href",
			"/about",
		);
		expect(screen.getByRole("link", { name: /Services/i })).toHaveAttribute(
			"href",
			"/services",
		);
	});

	it("displays nav item icons", () => {
		render(<HeaderNav items={mockNavItems} isActive={mockIsActive} />);

		expect(screen.getByTestId("home-icon")).toBeInTheDocument();
		expect(screen.getByTestId("about-icon")).toBeInTheDocument();
		expect(screen.getByTestId("services-icon")).toBeInTheDocument();
	});

	it("displays nav item titles", () => {
		render(<HeaderNav items={mockNavItems} isActive={mockIsActive} />);

		expect(screen.getByText("Home")).toBeInTheDocument();
		expect(screen.getByText("About")).toBeInTheDocument();
		expect(screen.getByText("Services")).toBeInTheDocument();
	});

	it("applies active styling to active link", () => {
		render(<HeaderNav items={mockNavItems} isActive={mockIsActive} />);

		const homeLink = screen.getByRole("link", { name: /Home/i });
		expect(homeLink).toHaveClass("bg-primary/10", "text-primary");
	});

	it("applies inactive styling to inactive links", () => {
		render(<HeaderNav items={mockNavItems} isActive={mockIsActive} />);

		const aboutLink = screen.getByRole("link", { name: /About/i });
		expect(aboutLink).toHaveClass(
			"text-muted-foreground",
			"hover:bg-muted",
			"hover:text-foreground",
		);
	});

	it("applies shared styling classes to all links", () => {
		render(<HeaderNav items={mockNavItems} isActive={mockIsActive} />);

		const homeLink = screen.getByRole("link", { name: /Home/i });
		expect(homeLink).toHaveClass(
			"flex",
			"items-center",
			"gap-1.5",
			"rounded-xl",
			"px-3",
			"py-2",
			"text-sm",
			"font-medium",
			"whitespace-nowrap",
			"transition-colors",
		);
	});

	it("renders different active link when isActive changes", () => {
		const isActiveAbout = (url: string) => url === "/about";

		render(<HeaderNav items={mockNavItems} isActive={isActiveAbout} />);

		const aboutLink = screen.getByRole("link", { name: /About/i });
		expect(aboutLink).toHaveClass("bg-primary/10", "text-primary");

		const homeLink = screen.getByRole("link", { name: /Home/i });
		expect(homeLink).not.toHaveClass("bg-primary/10");
	});

	it("renders empty nav when no items provided", () => {
		const { container } = render(
			<HeaderNav items={[]} isActive={mockIsActive} />,
		);

		const nav = container.querySelector("nav");
		expect(nav).toBeInTheDocument();
		expect(screen.queryAllByRole("link")).toHaveLength(0);
	});

	it("renders single nav item correctly", () => {
		const singleItem: NavItem[] = [
			{
				title: "Dashboard",
				url: "/dashboard",
				icon: () => <span data-testid="dashboard-icon"></span>,
			},
		];

		render(<HeaderNav items={singleItem} isActive={() => true} />);

		expect(
			screen.getByRole("link", { name: /Dashboard/i }),
		).toBeInTheDocument();
	});

	it("renders multiple active links based on isActive function", () => {
		const multipleActive = (url: string) => url === "/" || url === "/about";

		render(<HeaderNav items={mockNavItems} isActive={multipleActive} />);

		const homeLink = screen.getByRole("link", { name: /Home/i });
		const aboutLink = screen.getByRole("link", { name: /About/i });

		expect(homeLink).toHaveClass("bg-primary/10");
		expect(aboutLink).toHaveClass("bg-primary/10");
	});
});
