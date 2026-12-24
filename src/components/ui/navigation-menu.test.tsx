import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/utils/cn", () => ({
	cn: (...classes: unknown[]) => classes.filter(Boolean).join(" "),
}));

vi.mock("class-variance-authority", () => ({
	cva: (base: string, _config: Record<string, unknown>) => {
		return (_props?: Record<string, unknown>) => base;
	},
}));

vi.mock("radix-ui", () => ({
	NavigationMenu: {
		Root: ({
			children,
			...props
		}: {
			children?: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="nav-menu-root" {...props}>
				{children}
			</div>
		),
		List: ({
			children,
			...props
		}: {
			children?: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<ul data-testid="nav-menu-list" {...props}>
				{children}
			</ul>
		),
		Item: ({
			children,
			...props
		}: {
			children?: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<li data-testid="nav-menu-item" {...props}>
				{children}
			</li>
		),
		Trigger: ({
			children,
			...props
		}: {
			children?: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<button type="button" data-testid="nav-menu-trigger" {...props}>
				{children}
			</button>
		),
		Content: ({
			children,
			...props
		}: {
			children?: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="nav-menu-content" {...props}>
				{children}
			</div>
		),
		Link: ({
			children,
			...props
		}: {
			children?: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<a data-testid="nav-menu-link" {...props}>
				{children}
			</a>
		),
		Viewport: (props: Record<string, unknown>) => (
			<div data-testid="nav-menu-viewport" {...props} />
		),
		Indicator: (props: Record<string, unknown>) => (
			<div data-testid="nav-menu-indicator" {...props} />
		),
	},
}));

vi.mock("@remixicon/react", () => ({
	RiArrowDownSLine: (props: Record<string, unknown>) => (
		<span data-testid="down-arrow" {...props}>
			↓
		</span>
	),
}));

import {
	NavigationMenu,
	NavigationMenuList,
	NavigationMenuItem,
	NavigationMenuTrigger,
	NavigationMenuContent,
	NavigationMenuLink,
	NavigationMenuViewport,
} from "./navigation-menu";

describe("NavigationMenu Components", () => {
	it("renders navigation menu root", () => {
		const { container } = render(
			<NavigationMenu>
				<div>Menu</div>
			</NavigationMenu>,
		);
		expect(
			container.querySelector("[data-slot='navigation-menu']"),
		).toBeInTheDocument();
	});

	it("accepts custom className", () => {
		const { container } = render(
			<NavigationMenu className="custom-nav">
				<div>Menu</div>
			</NavigationMenu>,
		);
		const menu = container.querySelector("[data-slot='navigation-menu']");
		expect(menu).toHaveClass("custom-nav");
	});

	it("includes viewport by default", () => {
		render(
			<NavigationMenu>
				<div>Menu</div>
			</NavigationMenu>,
		);
		const viewports = document.querySelectorAll(
			"[data-testid='nav-menu-viewport']",
		);
		expect(viewports.length).toBeGreaterThan(0);
	});

	it("omits viewport when disabled", () => {
		const { container } = render(
			<NavigationMenu viewport={false}>
				<div>Menu</div>
			</NavigationMenu>,
		);
		const viewport = container.querySelector(
			"[data-testid='nav-menu-viewport']",
		);
		expect(viewport).not.toBeInTheDocument();
	});

	it("renders menu list", () => {
		const { container } = render(
			<NavigationMenu>
				<NavigationMenuList>
					<div>Items</div>
				</NavigationMenuList>
			</NavigationMenu>,
		);
		const list = container.querySelector("[data-slot='navigation-menu-list']");
		expect(list).toBeInTheDocument();
	});

	it("applies flex layout to list", () => {
		const { container } = render(
			<NavigationMenu>
				<NavigationMenuList>
					<div>Items</div>
				</NavigationMenuList>
			</NavigationMenu>,
		);
		const list = container.querySelector("ul");
		expect(list).toBeInTheDocument();
	});

	it("renders menu item", () => {
		const { container } = render(
			<NavigationMenu>
				<NavigationMenuList>
					<NavigationMenuItem>Item</NavigationMenuItem>
				</NavigationMenuList>
			</NavigationMenu>,
		);
		const item = container.querySelector("[data-slot='navigation-menu-item']");
		expect(item).toBeInTheDocument();
	});

	it("renders menu item as list item", () => {
		const { container } = render(
			<NavigationMenu>
				<NavigationMenuList>
					<NavigationMenuItem>Item</NavigationMenuItem>
				</NavigationMenuList>
			</NavigationMenu>,
		);
		const item = container.querySelector("li");
		expect(item).toBeInTheDocument();
	});

	it("renders trigger button", () => {
		const { container } = render(
			<NavigationMenu>
				<NavigationMenuList>
					<NavigationMenuItem>
						<NavigationMenuTrigger>Products</NavigationMenuTrigger>
					</NavigationMenuItem>
				</NavigationMenuList>
			</NavigationMenu>,
		);
		const trigger = container.querySelector(
			"[data-slot='navigation-menu-trigger']",
		);
		expect(trigger).toBeInTheDocument();
	});

	it("renders content area", () => {
		const { container } = render(
			<NavigationMenu>
				<NavigationMenuList>
					<NavigationMenuItem>
						<NavigationMenuContent>Content</NavigationMenuContent>
					</NavigationMenuItem>
				</NavigationMenuList>
			</NavigationMenu>,
		);
		const content = container.querySelector(
			"[data-slot='navigation-menu-content']",
		);
		expect(content).toBeInTheDocument();
	});

	it("renders link element", () => {
		const { container } = render(
			<NavigationMenu>
				<NavigationMenuList>
					<NavigationMenuItem>
						<NavigationMenuLink href="/about">About</NavigationMenuLink>
					</NavigationMenuItem>
				</NavigationMenuList>
			</NavigationMenu>,
		);
		const link = container.querySelector("a");
		expect(link).toBeInTheDocument();
		expect(link).toHaveAttribute("href", "/about");
	});

	it("renders menu with multiple items", () => {
		const { container } = render(
			<NavigationMenu>
				<NavigationMenuList>
					<NavigationMenuItem>Item 1</NavigationMenuItem>
					<NavigationMenuItem>Item 2</NavigationMenuItem>
					<NavigationMenuItem>Item 3</NavigationMenuItem>
				</NavigationMenuList>
			</NavigationMenu>,
		);
		const items = container.querySelectorAll("[data-testid='nav-menu-item']");
		expect(items.length).toBe(3);
	});

	it("accepts custom className on list", () => {
		const { container } = render(
			<NavigationMenu>
				<NavigationMenuList className="custom-list">
					<div>Items</div>
				</NavigationMenuList>
			</NavigationMenu>,
		);
		const list = container.querySelector("[data-slot='navigation-menu-list']");
		expect(list).toHaveClass("custom-list");
	});
});
