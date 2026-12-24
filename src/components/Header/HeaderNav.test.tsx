import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/link", () => ({
	default: ({ children, href, className }: Record<string, unknown>) => (
		<a href={String(href)} className={String(className)}>
			{children}
		</a>
	),
}));

vi.mock("@/lib/utils/cn", () => ({
	cn: (...args: unknown[]) => args.filter(Boolean).join(" "),
}));

import type { NavItem } from "./Header.nav";
import { HeaderNav } from "./HeaderNav";

describe("HeaderNav", () => {
	const mockIcon = vi.fn(() => null);

	const mockItems: NavItem[] = [
		{ title: "Dashboard", url: "/dashboard", icon: mockIcon },
		{ title: "Profissionais", url: "/professionals", icon: mockIcon },
		{ title: "Clínicas", url: "/clinics", icon: mockIcon },
	];

	it("renders nav element", () => {
		const { container } = render(
			<HeaderNav items={mockItems} isActive={() => false} />,
		);
		expect(container.querySelector("nav")).toBeInTheDocument();
	});

	it("renders all nav items", () => {
		render(<HeaderNav items={mockItems} isActive={() => false} />);
		expect(screen.getByRole("link", { name: /Dashboard/ })).toBeInTheDocument();
		expect(
			screen.getByRole("link", { name: /Profissionais/ }),
		).toBeInTheDocument();
		expect(screen.getByRole("link", { name: /Clínicas/ })).toBeInTheDocument();
	});

	it("renders links with correct hrefs", () => {
		render(<HeaderNav items={mockItems} isActive={() => false} />);
		expect(screen.getByRole("link", { name: /Dashboard/ })).toHaveAttribute(
			"href",
			"/dashboard",
		);
		expect(screen.getByRole("link", { name: /Profissionais/ })).toHaveAttribute(
			"href",
			"/professionals",
		);
	});

	it("applies active styling to active link", () => {
		const isActive = (url: string) => url === "/dashboard";
		render(<HeaderNav items={mockItems} isActive={isActive} />);
		const dashboardLink = screen.getByRole("link", { name: /Dashboard/ });
		expect(dashboardLink).toHaveClass("bg-primary/10");
		expect(dashboardLink).toHaveClass("text-primary");
	});

	it("applies inactive styling to non-active links", () => {
		const isActive = (url: string) => url === "/dashboard";
		render(<HeaderNav items={mockItems} isActive={isActive} />);
		const professionalsLink = screen.getByRole("link", {
			name: /Profissionais/,
		});
		expect(professionalsLink).toHaveClass("text-muted-foreground");
	});

	it("renders empty nav when items array is empty", () => {
		const { container } = render(
			<HeaderNav items={[]} isActive={() => false} />,
		);
		const links = container.querySelectorAll("a");
		expect(links.length).toBe(0);
	});

	it("applies flex and gap classes to nav", () => {
		const { container } = render(
			<HeaderNav items={mockItems} isActive={() => false} />,
		);
		const nav = container.querySelector("nav");
		expect(nav?.className).toContain("flex");
		expect(nav?.className).toContain("gap-0.5");
	});

	it("renders item titles correctly", () => {
		render(<HeaderNav items={mockItems} isActive={() => false} />);
		expect(screen.getByText("Dashboard")).toBeInTheDocument();
		expect(screen.getByText("Profissionais")).toBeInTheDocument();
		expect(screen.getByText("Clínicas")).toBeInTheDocument();
	});
});
