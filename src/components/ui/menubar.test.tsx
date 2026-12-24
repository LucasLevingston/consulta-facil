import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/utils/cn", () => ({
	cn: (...classes: unknown[]) => classes.filter(Boolean).join(" "),
}));

vi.mock("radix-ui", () => ({
	Menubar: {
		Root: ({
			children,
			...props
		}: {
			children?: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="menubar-root" {...props}>
				{children}
			</div>
		),
		Menu: ({
			children,
			...props
		}: {
			children?: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="menubar-menu" {...props}>
				{children}
			</div>
		),
		Group: ({
			children,
			...props
		}: {
			children?: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="menubar-group" {...props}>
				{children}
			</div>
		),
		Portal: ({ children }: { children?: React.ReactNode }) => (
			<div data-testid="menubar-portal">{children}</div>
		),
		Content: ({
			children,
			...props
		}: {
			children?: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="menubar-content" {...props}>
				{children}
			</div>
		),
		Trigger: ({
			children,
			...props
		}: {
			children?: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<button type="button" data-testid="menubar-trigger" {...props}>
				{children}
			</button>
		),
		Item: ({
			children,
			...props
		}: {
			children?: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="menubar-item" {...props}>
				{children}
			</div>
		),
		CheckboxItem: ({
			children,
			...props
		}: {
			children?: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="menubar-checkbox-item" {...props}>
				{children}
			</div>
		),
		RadioItem: ({
			children,
			...props
		}: {
			children?: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="menubar-radio-item" {...props}>
				{children}
			</div>
		),
		ItemIndicator: ({ children }: { children?: React.ReactNode }) => (
			<span data-testid="menubar-indicator">{children}</span>
		),
		Separator: (props: Record<string, unknown>) => (
			<div data-testid="menubar-separator" {...props} />
		),
		Label: ({
			children,
			...props
		}: {
			children?: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="menubar-label" {...props}>
				{children}
			</div>
		),
		Sub: ({
			children,
			...props
		}: {
			children?: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="menubar-sub" {...props}>
				{children}
			</div>
		),
		SubTrigger: ({
			children,
			...props
		}: {
			children?: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="menubar-sub-trigger" {...props}>
				{children}
			</div>
		),
		SubContent: ({
			children,
			...props
		}: {
			children?: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="menubar-sub-content" {...props}>
				{children}
			</div>
		),
		RadioGroup: ({
			children,
			...props
		}: {
			children?: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="menubar-radio-group" {...props}>
				{children}
			</div>
		),
	},
}));

vi.mock("@remixicon/react", () => ({
	RiArrowRightSLine: (props: Record<string, unknown>) => (
		<span data-testid="arrow-icon" {...props}>
			→
		</span>
	),
	RiCheckLine: (props: Record<string, unknown>) => (
		<span data-testid="check-icon" {...props}>
			✓
		</span>
	),
}));

import {
	Menubar,
	MenubarMenu,
	MenubarTrigger,
	MenubarContent,
	MenubarItem,
	MenubarCheckboxItem,
	MenubarLabel,
	MenubarSeparator,
	MenubarShortcut,
} from "./menubar";

describe("Menubar Components", () => {
	describe("Menubar", () => {
		it("renders menubar root with correct slot", () => {
			render(
				<Menubar>
					<div>Menu content</div>
				</Menubar>,
			);
			expect(screen.getByTestId("menubar-root")).toBeInTheDocument();
		});

		it("applies data-slot attribute", () => {
			const { container } = render(
				<Menubar>
					<div>Menu</div>
				</Menubar>,
			);
			const menubar = container.querySelector("[data-slot='menubar']");
			expect(menubar).toBeInTheDocument();
		});

		it("accepts custom className", () => {
			const { container } = render(
				<Menubar className="custom-menu">
					<div>Menu</div>
				</Menubar>,
			);
			const menubar = container.querySelector("[data-slot='menubar']");
			expect(menubar).toHaveClass("custom-menu");
		});
	});

	describe("MenubarMenu", () => {
		it("renders menubar menu", () => {
			render(<MenubarMenu>Menu</MenubarMenu>);
			expect(screen.getByTestId("menubar-menu")).toBeInTheDocument();
		});

		it("applies data-slot attribute", () => {
			const { container } = render(<MenubarMenu>Menu</MenubarMenu>);
			const menu = container.querySelector("[data-slot='menubar-menu']");
			expect(menu).toBeInTheDocument();
		});
	});

	describe("MenubarTrigger", () => {
		it("renders trigger as button", () => {
			render(
				<Menubar>
					<MenubarMenu>
						<MenubarTrigger>File</MenubarTrigger>
					</MenubarMenu>
				</Menubar>,
			);
			const trigger = screen.getByRole("button", { name: "File" });
			expect(trigger).toBeInTheDocument();
		});

		it("applies data-slot attribute", () => {
			const { container } = render(
				<Menubar>
					<MenubarMenu>
						<MenubarTrigger>Edit</MenubarTrigger>
					</MenubarMenu>
				</Menubar>,
			);
			const trigger = container.querySelector("[data-slot='menubar-trigger']");
			expect(trigger).toBeInTheDocument();
		});

		it("accepts custom className", () => {
			const { container } = render(
				<Menubar>
					<MenubarMenu>
						<MenubarTrigger className="custom-trigger">Menu</MenubarTrigger>
					</MenubarMenu>
				</Menubar>,
			);
			const trigger = container.querySelector("[data-slot='menubar-trigger']");
			expect(trigger).toHaveClass("custom-trigger");
		});
	});

	describe("MenubarContent", () => {
		it("renders content with portal", () => {
			render(
				<Menubar>
					<MenubarMenu>
						<MenubarTrigger>File</MenubarTrigger>
						<MenubarContent>
							<MenubarItem>Open</MenubarItem>
						</MenubarContent>
					</MenubarMenu>
				</Menubar>,
			);
			expect(screen.getByTestId("menubar-content")).toBeInTheDocument();
		});

		it("applies data-slot attribute", () => {
			const { container } = render(
				<Menubar>
					<MenubarMenu>
						<MenubarContent>Content</MenubarContent>
					</MenubarMenu>
				</Menubar>,
			);
			const content = container.querySelector("[data-slot='menubar-content']");
			expect(content).toBeInTheDocument();
		});
	});

	describe("MenubarItem", () => {
		it("renders menubar item", () => {
			render(
				<Menubar>
					<MenubarMenu>
						<MenubarContent>
							<MenubarItem>Save</MenubarItem>
						</MenubarContent>
					</MenubarMenu>
				</Menubar>,
			);
			expect(screen.getByText("Save")).toBeInTheDocument();
		});

		it("applies data-slot attribute", () => {
			const { container } = render(
				<Menubar>
					<MenubarMenu>
						<MenubarContent>
							<MenubarItem>Open</MenubarItem>
						</MenubarContent>
					</MenubarMenu>
				</Menubar>,
			);
			const item = container.querySelector("[data-slot='menubar-item']");
			expect(item).toBeInTheDocument();
		});

		it("applies data-variant for destructive", () => {
			const { container } = render(
				<Menubar>
					<MenubarMenu>
						<MenubarContent>
							<MenubarItem variant="destructive">Delete</MenubarItem>
						</MenubarContent>
					</MenubarMenu>
				</Menubar>,
			);
			const item = container.querySelector("[data-slot='menubar-item']");
			expect(item).toHaveAttribute("data-variant", "destructive");
		});
	});

	describe("MenubarCheckboxItem", () => {
		it("renders checkbox item", () => {
			render(
				<Menubar>
					<MenubarMenu>
						<MenubarContent>
							<MenubarCheckboxItem checked={true}>Bold</MenubarCheckboxItem>
						</MenubarContent>
					</MenubarMenu>
				</Menubar>,
			);
			expect(screen.getByText("Bold")).toBeInTheDocument();
		});

		it("applies data-slot attribute", () => {
			const { container } = render(
				<Menubar>
					<MenubarMenu>
						<MenubarContent>
							<MenubarCheckboxItem>Checked</MenubarCheckboxItem>
						</MenubarContent>
					</MenubarMenu>
				</Menubar>,
			);
			const item = container.querySelector(
				"[data-slot='menubar-checkbox-item']",
			);
			expect(item).toBeInTheDocument();
		});
	});

	describe("MenubarLabel", () => {
		it("renders label", () => {
			render(
				<Menubar>
					<MenubarMenu>
						<MenubarContent>
							<MenubarLabel>File Options</MenubarLabel>
						</MenubarContent>
					</MenubarMenu>
				</Menubar>,
			);
			expect(screen.getByText("File Options")).toBeInTheDocument();
		});

		it("applies data-slot attribute", () => {
			const { container } = render(
				<Menubar>
					<MenubarMenu>
						<MenubarContent>
							<MenubarLabel>Format</MenubarLabel>
						</MenubarContent>
					</MenubarMenu>
				</Menubar>,
			);
			const label = container.querySelector("[data-slot='menubar-label']");
			expect(label).toBeInTheDocument();
		});
	});

	describe("MenubarSeparator", () => {
		it("renders separator", () => {
			render(
				<Menubar>
					<MenubarMenu>
						<MenubarContent>
							<MenubarItem>Item 1</MenubarItem>
							<MenubarSeparator />
							<MenubarItem>Item 2</MenubarItem>
						</MenubarContent>
					</MenubarMenu>
				</Menubar>,
			);
			expect(screen.getByTestId("menubar-separator")).toBeInTheDocument();
		});

		it("applies data-slot attribute", () => {
			const { container } = render(
				<Menubar>
					<MenubarMenu>
						<MenubarContent>
							<MenubarSeparator />
						</MenubarContent>
					</MenubarMenu>
				</Menubar>,
			);
			const separator = container.querySelector(
				"[data-slot='menubar-separator']",
			);
			expect(separator).toBeInTheDocument();
		});
	});

	describe("MenubarShortcut", () => {
		it("renders shortcut text", () => {
			render(
				<Menubar>
					<MenubarMenu>
						<MenubarContent>
							<MenubarItem>
								Save
								<MenubarShortcut>Ctrl+S</MenubarShortcut>
							</MenubarItem>
						</MenubarContent>
					</MenubarMenu>
				</Menubar>,
			);
			expect(screen.getByText("Ctrl+S")).toBeInTheDocument();
		});

		it("applies data-slot attribute", () => {
			const { container } = render(<MenubarShortcut>Cmd+S</MenubarShortcut>);
			const shortcut = container.querySelector(
				"[data-slot='menubar-shortcut']",
			);
			expect(shortcut).toBeInTheDocument();
		});
	});
});
