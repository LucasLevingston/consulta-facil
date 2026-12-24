import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupAction,
	SidebarGroupContent,
	SidebarGroupLabel,
	SidebarHeader,
	SidebarInput,
	SidebarInset,
	SidebarMenu,
	SidebarMenuAction,
	SidebarMenuBadge,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarMenuSkeleton,
	SidebarMenuSub,
	SidebarMenuSubButton,
	SidebarMenuSubItem,
	SidebarProvider,
	SidebarRail,
	SidebarSeparator,
	SidebarTrigger,
} from "./sidebar";

vi.mock("@/hooks/shared/use-mobile", () => ({
	useIsMobile: vi.fn(() => false),
}));

describe("Sidebar Components", () => {
	it("renders SidebarProvider", () => {
		const { container } = render(
			<SidebarProvider>
				<div>Content</div>
			</SidebarProvider>,
		);
		const wrapper = container.querySelector('[data-slot="sidebar-wrapper"]');
		expect(wrapper).toBeInTheDocument();
	});

	it("renders Sidebar with data-slot attribute", () => {
		const { container } = render(
			<SidebarProvider>
				<Sidebar>
					<div>Sidebar Content</div>
				</Sidebar>
			</SidebarProvider>,
		);
		const sidebar = container.querySelector('[data-slot="sidebar"]');
		expect(sidebar).toBeInTheDocument();
	});

	it("renders Sidebar with left side by default", () => {
		const { container } = render(
			<SidebarProvider>
				<Sidebar>Content</Sidebar>
			</SidebarProvider>,
		);
		const sidebar = container.querySelector('[data-side="left"]');
		expect(sidebar).toBeInTheDocument();
	});

	it("renders Sidebar with right side", () => {
		const { container } = render(
			<SidebarProvider>
				<Sidebar side="right">Content</Sidebar>
			</SidebarProvider>,
		);
		const sidebar = container.querySelector('[data-side="right"]');
		expect(sidebar).toBeInTheDocument();
	});

	it("renders SidebarHeader with data-slot attribute", () => {
		const { container } = render(
			<SidebarProvider>
				<Sidebar>
					<SidebarHeader>Header Content</SidebarHeader>
				</Sidebar>
			</SidebarProvider>,
		);
		const header = container.querySelector('[data-slot="sidebar-header"]');
		expect(header).toBeInTheDocument();
	});

	it("renders SidebarContent with data-slot attribute", () => {
		const { container } = render(
			<SidebarProvider>
				<Sidebar>
					<SidebarContent>Main Content</SidebarContent>
				</Sidebar>
			</SidebarProvider>,
		);
		const content = container.querySelector('[data-slot="sidebar-content"]');
		expect(content).toBeInTheDocument();
	});

	it("renders SidebarFooter with data-slot attribute", () => {
		const { container } = render(
			<SidebarProvider>
				<Sidebar>
					<SidebarFooter>Footer Content</SidebarFooter>
				</Sidebar>
			</SidebarProvider>,
		);
		const footer = container.querySelector('[data-slot="sidebar-footer"]');
		expect(footer).toBeInTheDocument();
	});

	it("renders SidebarInset", () => {
		const { container } = render(
			<SidebarProvider>
				<SidebarInset>Main</SidebarInset>
			</SidebarProvider>,
		);
		const inset = container.querySelector('[data-slot="sidebar-inset"]');
		expect(inset).toBeInTheDocument();
		expect(inset?.tagName).toBe("MAIN");
	});

	it("renders SidebarInput with data-slot attribute", () => {
		const { container } = render(
			<SidebarProvider>
				<Sidebar>
					<SidebarInput placeholder="Search" />
				</Sidebar>
			</SidebarProvider>,
		);
		const input = container.querySelector('[data-slot="sidebar-input"]');
		expect(input).toBeInTheDocument();
	});

	it("renders SidebarGroup with data-slot attribute", () => {
		const { container } = render(
			<SidebarProvider>
				<Sidebar>
					<SidebarGroup>Group</SidebarGroup>
				</Sidebar>
			</SidebarProvider>,
		);
		const group = container.querySelector('[data-slot="sidebar-group"]');
		expect(group).toBeInTheDocument();
	});

	it("renders SidebarGroupLabel with data-slot attribute", () => {
		const { container } = render(
			<SidebarProvider>
				<Sidebar>
					<SidebarGroup>
						<SidebarGroupLabel>Label</SidebarGroupLabel>
					</SidebarGroup>
				</Sidebar>
			</SidebarProvider>,
		);
		const label = container.querySelector('[data-slot="sidebar-group-label"]');
		expect(label).toBeInTheDocument();
	});

	it("renders SidebarGroupContent with data-slot attribute", () => {
		const { container } = render(
			<SidebarProvider>
				<Sidebar>
					<SidebarGroup>
						<SidebarGroupContent>Content</SidebarGroupContent>
					</SidebarGroup>
				</Sidebar>
			</SidebarProvider>,
		);
		const content = container.querySelector(
			'[data-slot="sidebar-group-content"]',
		);
		expect(content).toBeInTheDocument();
	});

	it("renders SidebarMenu with data-slot attribute", () => {
		const { container } = render(
			<SidebarProvider>
				<Sidebar>
					<SidebarMenu>
						<SidebarMenuItem>Item</SidebarMenuItem>
					</SidebarMenu>
				</Sidebar>
			</SidebarProvider>,
		);
		const menu = container.querySelector('[data-slot="sidebar-menu"]');
		expect(menu).toBeInTheDocument();
		expect(menu?.tagName).toBe("UL");
	});

	it("renders SidebarMenuItem with data-slot attribute", () => {
		const { container } = render(
			<SidebarProvider>
				<Sidebar>
					<SidebarMenu>
						<SidebarMenuItem>Menu Item</SidebarMenuItem>
					</SidebarMenu>
				</Sidebar>
			</SidebarProvider>,
		);
		const item = container.querySelector('[data-slot="sidebar-menu-item"]');
		expect(item).toBeInTheDocument();
	});

	it("renders SidebarMenuButton with data-slot attribute", () => {
		const { container } = render(
			<SidebarProvider>
				<Sidebar>
					<SidebarMenu>
						<SidebarMenuItem>
							<SidebarMenuButton>Button</SidebarMenuButton>
						</SidebarMenuItem>
					</SidebarMenu>
				</Sidebar>
			</SidebarProvider>,
		);
		const button = container.querySelector('[data-slot="sidebar-menu-button"]');
		expect(button).toBeInTheDocument();
	});

	it("renders SidebarMenuBadge with data-slot attribute", () => {
		const { container } = render(
			<SidebarProvider>
				<Sidebar>
					<SidebarMenu>
						<SidebarMenuItem>
							<SidebarMenuBadge>5</SidebarMenuBadge>
						</SidebarMenuItem>
					</SidebarMenu>
				</Sidebar>
			</SidebarProvider>,
		);
		const badge = container.querySelector('[data-slot="sidebar-menu-badge"]');
		expect(badge).toBeInTheDocument();
		expect(badge?.textContent).toBe("5");
	});

	it("renders SidebarMenuSkeleton with data-slot attribute", () => {
		const { container } = render(
			<SidebarProvider>
				<Sidebar>
					<SidebarMenuSkeleton />
				</Sidebar>
			</SidebarProvider>,
		);
		const skeleton = container.querySelector(
			'[data-slot="sidebar-menu-skeleton"]',
		);
		expect(skeleton).toBeInTheDocument();
	});

	it("renders SidebarMenuSkeleton with icon", () => {
		const { container } = render(
			<SidebarProvider>
				<Sidebar>
					<SidebarMenuSkeleton showIcon />
				</Sidebar>
			</SidebarProvider>,
		);
		const skeletons = container.querySelectorAll(
			'[data-sidebar="menu-skeleton-icon"]',
		);
		expect(skeletons.length).toBeGreaterThan(0);
	});

	it("renders SidebarMenuSub with data-slot attribute", () => {
		const { container } = render(
			<SidebarProvider>
				<Sidebar>
					<SidebarMenu>
						<SidebarMenuItem>
							<SidebarMenuSub>
								<SidebarMenuSubItem>Sub Item</SidebarMenuSubItem>
							</SidebarMenuSub>
						</SidebarMenuItem>
					</SidebarMenu>
				</Sidebar>
			</SidebarProvider>,
		);
		const sub = container.querySelector('[data-slot="sidebar-menu-sub"]');
		expect(sub).toBeInTheDocument();
	});

	it("applies custom className to SidebarHeader", () => {
		const { container } = render(
			<SidebarProvider>
				<Sidebar>
					<SidebarHeader className="my-custom-class">Header</SidebarHeader>
				</Sidebar>
			</SidebarProvider>,
		);
		const header = container.querySelector('[data-slot="sidebar-header"]');
		expect(header).toHaveClass("my-custom-class");
	});

	it("renders SidebarSeparator", () => {
		const { container } = render(
			<SidebarProvider>
				<Sidebar>
					<SidebarSeparator />
				</Sidebar>
			</SidebarProvider>,
		);
		const separator = container.querySelector(
			'[data-slot="sidebar-separator"]',
		);
		expect(separator).toBeInTheDocument();
	});

	it("renders SidebarMenuSubButton", () => {
		const { container } = render(
			<SidebarProvider>
				<Sidebar>
					<SidebarMenu>
						<SidebarMenuItem>
							<SidebarMenuSub>
								<SidebarMenuSubItem>
									<SidebarMenuSubButton>Sub Button</SidebarMenuSubButton>
								</SidebarMenuSubItem>
							</SidebarMenuSub>
						</SidebarMenuItem>
					</SidebarMenu>
				</Sidebar>
			</SidebarProvider>,
		);
		const subButton = container.querySelector(
			'[data-slot="sidebar-menu-sub-button"]',
		);
		expect(subButton).toBeInTheDocument();
	});
});
