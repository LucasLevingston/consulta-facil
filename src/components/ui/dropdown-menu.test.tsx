import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
	DropdownMenu,
	DropdownMenuCheckboxItem,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuPortal,
	DropdownMenuRadioGroup,
	DropdownMenuRadioItem,
	DropdownMenuSeparator,
	DropdownMenuShortcut,
	DropdownMenuSub,
	DropdownMenuSubContent,
	DropdownMenuSubTrigger,
	DropdownMenuTrigger,
} from "./dropdown-menu";

vi.mock("radix-ui", () => {
	// biome-ignore lint/suspicious/noExplicitAny: test mock
	const React = require("react") as any;
	return {
		DropdownMenu: {
			Root: ({ children, ...props }: { children: React.ReactNode }) => (
				<div data-slot="dropdown-menu" {...props}>
					{children}
				</div>
			),
			Portal: ({ children }: { children: React.ReactNode }) => (
				<div data-slot="dropdown-menu-portal">{children}</div>
			),
			Trigger: ({ children, ...props }: { children: React.ReactNode }) => (
				<button data-slot="dropdown-menu-trigger" type="button" {...props}>
					{children}
				</button>
			),
			Content: ({ children, ...props }: { children: React.ReactNode }) => (
				<div data-slot="dropdown-menu-content" {...props}>
					{children}
				</div>
			),
			Group: ({ children, ...props }: { children: React.ReactNode }) => (
				<div data-slot="dropdown-menu-group" {...props}>
					{children}
				</div>
			),
			Item: ({ children, ...props }: { children: React.ReactNode }) => (
				<div data-slot="dropdown-menu-item" {...props}>
					{children}
				</div>
			),
			CheckboxItem: ({ children, ...props }: { children: React.ReactNode }) => (
				<div data-slot="dropdown-menu-checkbox-item" {...props}>
					{children}
				</div>
			),
			ItemIndicator: ({ children }: { children: React.ReactNode }) => (
				<span data-slot="dropdown-menu-item-indicator">{children}</span>
			),
			RadioGroup: ({ children, ...props }: { children: React.ReactNode }) => (
				<div data-slot="dropdown-menu-radio-group" {...props}>
					{children}
				</div>
			),
			RadioItem: ({ children, ...props }: { children: React.ReactNode }) => (
				<div data-slot="dropdown-menu-radio-item" {...props}>
					{children}
				</div>
			),
			Label: ({ children, ...props }: { children: React.ReactNode }) => (
				<div data-slot="dropdown-menu-label" {...props}>
					{children}
				</div>
			),
			Separator: (props: any) => (
				<div data-slot="dropdown-menu-separator" {...props} />
			),
			Sub: ({ children, ...props }: { children: React.ReactNode }) => (
				<div data-slot="dropdown-menu-sub" {...props}>
					{children}
				</div>
			),
			SubTrigger: ({ children, ...props }: { children: React.ReactNode }) => (
				<div data-slot="dropdown-menu-sub-trigger" {...props}>
					{children}
				</div>
			),
			SubContent: ({ children, ...props }: { children: React.ReactNode }) => (
				<div data-slot="dropdown-menu-sub-content" {...props}>
					{children}
				</div>
			),
		} as never,
	};
});

vi.mock("@remixicon/react", () => ({
	RiCheckLine: () => <span data-testid="check-icon">✓</span>,
	RiArrowRightSLine: () => <span data-testid="arrow-icon">→</span>,
}));

describe("DropdownMenu components", () => {
	it("renders DropdownMenu wrapper with correct slot", () => {
		const { container } = render(
			<DropdownMenu>
				<div>Menu content</div>
			</DropdownMenu>,
		);

		expect(
			container.querySelector('[data-slot="dropdown-menu"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Menu content")).toBeInTheDocument();
	});

	it("renders DropdownMenuTrigger button", () => {
		const { container } = render(
			<DropdownMenuTrigger>
				<button type="button">Menu</button>
			</DropdownMenuTrigger>,
		);

		expect(
			container.querySelector('[data-slot="dropdown-menu-trigger"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Menu")).toBeInTheDocument();
	});

	it("renders DropdownMenuPortal", () => {
		const { container } = render(
			<DropdownMenuPortal>
				<div>Portal content</div>
			</DropdownMenuPortal>,
		);

		expect(
			container.querySelector('[data-slot="dropdown-menu-portal"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Portal content")).toBeInTheDocument();
	});

	it("renders DropdownMenuContent with correct slot", () => {
		const { container } = render(
			<DropdownMenuContent>
				<div>Menu items</div>
			</DropdownMenuContent>,
		);

		expect(
			container.querySelector('[data-slot="dropdown-menu-content"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Menu items")).toBeInTheDocument();
	});

	it("renders DropdownMenuGroup with correct slot", () => {
		const { container } = render(
			<DropdownMenuGroup>
				<div>Grouped items</div>
			</DropdownMenuGroup>,
		);

		expect(
			container.querySelector('[data-slot="dropdown-menu-group"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Grouped items")).toBeInTheDocument();
	});

	it("renders DropdownMenuItem with correct slot", () => {
		const { container } = render(
			<DropdownMenuItem>
				<div>Item</div>
			</DropdownMenuItem>,
		);

		expect(
			container.querySelector('[data-slot="dropdown-menu-item"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Item")).toBeInTheDocument();
	});

	it("renders DropdownMenuCheckboxItem with correct slot", () => {
		const { container } = render(
			<DropdownMenuCheckboxItem checked={false}>
				Option
			</DropdownMenuCheckboxItem>,
		);

		expect(
			container.querySelector('[data-slot="dropdown-menu-checkbox-item"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Option")).toBeInTheDocument();
	});

	it("renders DropdownMenuRadioGroup with correct slot", () => {
		const { container } = render(
			<DropdownMenuRadioGroup value="option1">
				<div>Radio options</div>
			</DropdownMenuRadioGroup>,
		);

		expect(
			container.querySelector('[data-slot="dropdown-menu-radio-group"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Radio options")).toBeInTheDocument();
	});

	it("renders DropdownMenuRadioItem with correct slot", () => {
		const { container } = render(
			<DropdownMenuRadioItem value="option1">Option 1</DropdownMenuRadioItem>,
		);

		expect(
			container.querySelector('[data-slot="dropdown-menu-radio-item"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Option 1")).toBeInTheDocument();
	});

	it("renders DropdownMenuLabel with correct slot", () => {
		const { container } = render(
			<DropdownMenuLabel>Label Text</DropdownMenuLabel>,
		);

		expect(
			container.querySelector('[data-slot="dropdown-menu-label"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Label Text")).toBeInTheDocument();
	});

	it("renders DropdownMenuSeparator with correct slot", () => {
		const { container } = render(
			<DropdownMenu>
				<DropdownMenuSeparator />
			</DropdownMenu>,
		);

		expect(
			container.querySelector('[data-slot="dropdown-menu-separator"]'),
		).toBeInTheDocument();
	});

	it("renders DropdownMenuShortcut text", () => {
		render(<DropdownMenuShortcut>Ctrl+S</DropdownMenuShortcut>);

		expect(screen.getByText("Ctrl+S")).toBeInTheDocument();
	});

	it("renders DropdownMenuSub with correct slot", () => {
		const { container } = render(
			<DropdownMenuSub>
				<div>Submenu</div>
			</DropdownMenuSub>,
		);

		expect(
			container.querySelector('[data-slot="dropdown-menu-sub"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Submenu")).toBeInTheDocument();
	});

	it("renders DropdownMenuSubTrigger with correct slot", () => {
		const { container } = render(
			<DropdownMenuSubTrigger>
				<div>Open submenu</div>
			</DropdownMenuSubTrigger>,
		);

		expect(
			container.querySelector('[data-slot="dropdown-menu-sub-trigger"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Open submenu")).toBeInTheDocument();
	});

	it("renders DropdownMenuSubContent with correct slot", () => {
		const { container } = render(
			<DropdownMenuSubContent>
				<div>Submenu items</div>
			</DropdownMenuSubContent>,
		);

		expect(
			container.querySelector('[data-slot="dropdown-menu-sub-content"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Submenu items")).toBeInTheDocument();
	});

	it("renders menu item with inset variant", () => {
		const { container } = render(
			<DropdownMenuItem inset={true}>
				<div>Inset item</div>
			</DropdownMenuItem>,
		);

		const item = container.querySelector('[data-slot="dropdown-menu-item"]');
		expect(item).toHaveAttribute("data-inset", "true");
	});

	it("renders menu item with destructive variant", () => {
		const { container } = render(
			<DropdownMenuItem variant="destructive">
				<div>Delete</div>
			</DropdownMenuItem>,
		);

		const item = container.querySelector('[data-slot="dropdown-menu-item"]');
		expect(item).toHaveAttribute("data-variant", "destructive");
	});
});
