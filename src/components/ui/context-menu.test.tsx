import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
	ContextMenu,
	ContextMenuCheckboxItem,
	ContextMenuContent,
	ContextMenuGroup,
	ContextMenuItem,
	ContextMenuLabel,
	ContextMenuPortal,
	ContextMenuRadioGroup,
	ContextMenuRadioItem,
	ContextMenuSeparator,
	ContextMenuShortcut,
	ContextMenuSub,
	ContextMenuSubContent,
	ContextMenuSubTrigger,
	ContextMenuTrigger,
} from "./context-menu";

vi.mock("radix-ui", () => {
	// biome-ignore lint/suspicious/noExplicitAny: test mock
	const React = require("react") as any;
	return {
		ContextMenu: {
			Root: ({ children, ...props }: { children: React.ReactNode }) => (
				<div data-slot="context-menu" {...props}>
					{children}
				</div>
			),
			Trigger: ({
				className,
				children,
				...props
			}: {
				className?: string;
				children?: React.ReactNode;
			}) => (
				<div data-slot="context-menu-trigger" className={className} {...props}>
					{children}
				</div>
			),
			Portal: ({ children }: { children: React.ReactNode }) => (
				<div data-slot="context-menu-portal">{children}</div>
			),
			Content: ({ children, ...props }: { children: React.ReactNode }) => (
				<div data-slot="context-menu-content" {...props}>
					{children}
				</div>
			),
			Group: ({ children, ...props }: { children: React.ReactNode }) => (
				<div data-slot="context-menu-group" {...props}>
					{children}
				</div>
			),
			Item: ({ children, ...props }: { children: React.ReactNode }) => (
				<div data-slot="context-menu-item" {...props}>
					{children}
				</div>
			),
			CheckboxItem: ({ children, ...props }: { children: React.ReactNode }) => (
				<div data-slot="context-menu-checkbox-item" {...props}>
					{children}
				</div>
			),
			ItemIndicator: ({ children }: { children: React.ReactNode }) => (
				<span data-slot="context-menu-item-indicator">{children}</span>
			),
			RadioGroup: ({ children, ...props }: { children: React.ReactNode }) => (
				<div data-slot="context-menu-radio-group" {...props}>
					{children}
				</div>
			),
			RadioItem: ({ children, ...props }: { children: React.ReactNode }) => (
				<div data-slot="context-menu-radio-item" {...props}>
					{children}
				</div>
			),
			Label: ({ children, ...props }: { children: React.ReactNode }) => (
				<div data-slot="context-menu-label" {...props}>
					{children}
				</div>
			),
			Separator: (props: any) => (
				<div data-slot="context-menu-separator" {...props} />
			),
			Sub: ({ children, ...props }: { children: React.ReactNode }) => (
				<div data-slot="context-menu-sub" {...props}>
					{children}
				</div>
			),
			SubTrigger: ({ children, ...props }: { children: React.ReactNode }) => (
				<div data-slot="context-menu-sub-trigger" {...props}>
					{children}
				</div>
			),
			SubContent: ({ children, ...props }: { children: React.ReactNode }) => (
				<div data-slot="context-menu-sub-content" {...props}>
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

describe("ContextMenu components", () => {
	it("renders ContextMenu wrapper with correct slot", () => {
		const { container } = render(
			<ContextMenu>
				<div>Menu content</div>
			</ContextMenu>,
		);

		expect(
			container.querySelector('[data-slot="context-menu"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Menu content")).toBeInTheDocument();
	});

	it("renders ContextMenuTrigger with select-none class", () => {
		const { container } = render(
			<ContextMenuTrigger>
				<div>Trigger area</div>
			</ContextMenuTrigger>,
		);

		const trigger = container.querySelector(
			'[data-slot="context-menu-trigger"]',
		);
		expect(trigger).toHaveClass("select-none");
		expect(screen.getByText("Trigger area")).toBeInTheDocument();
	});

	it("renders ContextMenuPortal", () => {
		const { container } = render(
			<ContextMenuPortal>
				<div>Portal content</div>
			</ContextMenuPortal>,
		);

		expect(
			container.querySelector('[data-slot="context-menu-portal"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Portal content")).toBeInTheDocument();
	});

	it("renders ContextMenuContent with correct slot", () => {
		const { container } = render(
			<ContextMenuContent>
				<div>Menu items</div>
			</ContextMenuContent>,
		);

		expect(
			container.querySelector('[data-slot="context-menu-content"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Menu items")).toBeInTheDocument();
	});

	it("renders ContextMenuGroup with correct slot", () => {
		const { container } = render(
			<ContextMenuGroup>
				<div>Grouped items</div>
			</ContextMenuGroup>,
		);

		expect(
			container.querySelector('[data-slot="context-menu-group"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Grouped items")).toBeInTheDocument();
	});

	it("renders ContextMenuItem with correct slot", () => {
		const { container } = render(
			<ContextMenuItem>
				<div>Item</div>
			</ContextMenuItem>,
		);

		expect(
			container.querySelector('[data-slot="context-menu-item"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Item")).toBeInTheDocument();
	});

	it("renders ContextMenuCheckboxItem with correct slot", () => {
		const { container } = render(
			<ContextMenuCheckboxItem checked={false}>Option</ContextMenuCheckboxItem>,
		);

		expect(
			container.querySelector('[data-slot="context-menu-checkbox-item"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Option")).toBeInTheDocument();
	});

	it("renders ContextMenuRadioGroup with correct slot", () => {
		const { container } = render(
			<ContextMenuRadioGroup value="option1">
				<div>Radio options</div>
			</ContextMenuRadioGroup>,
		);

		expect(
			container.querySelector('[data-slot="context-menu-radio-group"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Radio options")).toBeInTheDocument();
	});

	it("renders ContextMenuRadioItem with correct slot", () => {
		const { container } = render(
			<ContextMenuRadioItem value="option1">Option 1</ContextMenuRadioItem>,
		);

		expect(
			container.querySelector('[data-slot="context-menu-radio-item"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Option 1")).toBeInTheDocument();
	});

	it("renders ContextMenuLabel with correct slot", () => {
		const { container } = render(
			<ContextMenuLabel>Label Text</ContextMenuLabel>,
		);

		expect(
			container.querySelector('[data-slot="context-menu-label"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Label Text")).toBeInTheDocument();
	});

	it("renders ContextMenuSeparator with correct slot", () => {
		const { container } = render(
			<ContextMenu>
				<ContextMenuSeparator />
			</ContextMenu>,
		);

		expect(
			container.querySelector('[data-slot="context-menu-separator"]'),
		).toBeInTheDocument();
	});

	it("renders ContextMenuShortcut text", () => {
		render(<ContextMenuShortcut>Ctrl+C</ContextMenuShortcut>);

		expect(screen.getByText("Ctrl+C")).toBeInTheDocument();
	});

	it("renders ContextMenuSub with correct slot", () => {
		const { container } = render(
			<ContextMenuSub>
				<div>Submenu</div>
			</ContextMenuSub>,
		);

		expect(
			container.querySelector('[data-slot="context-menu-sub"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Submenu")).toBeInTheDocument();
	});

	it("renders ContextMenuSubTrigger with correct slot", () => {
		const { container } = render(
			<ContextMenuSubTrigger>
				<div>Open submenu</div>
			</ContextMenuSubTrigger>,
		);

		expect(
			container.querySelector('[data-slot="context-menu-sub-trigger"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Open submenu")).toBeInTheDocument();
	});

	it("renders ContextMenuSubContent with correct slot", () => {
		const { container } = render(
			<ContextMenuSubContent>
				<div>Submenu items</div>
			</ContextMenuSubContent>,
		);

		expect(
			container.querySelector('[data-slot="context-menu-sub-content"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Submenu items")).toBeInTheDocument();
	});

	it("renders menu item with inset variant", () => {
		const { container } = render(
			<ContextMenuItem inset={true}>
				<div>Inset item</div>
			</ContextMenuItem>,
		);

		const item = container.querySelector('[data-slot="context-menu-item"]');
		expect(item).toHaveAttribute("data-inset", "true");
	});

	it("renders menu item with destructive variant", () => {
		const { container } = render(
			<ContextMenuItem variant="destructive">
				<div>Delete</div>
			</ContextMenuItem>,
		);

		const item = container.querySelector('[data-slot="context-menu-item"]');
		expect(item).toHaveAttribute("data-variant", "destructive");
	});

	it("renders checkbox item with inset variant", () => {
		const { container } = render(
			<ContextMenuCheckboxItem checked={false} inset={true}>
				<div>Inset option</div>
			</ContextMenuCheckboxItem>,
		);

		const item = container.querySelector(
			'[data-slot="context-menu-checkbox-item"]',
		);
		expect(item).toHaveAttribute("data-inset", "true");
	});

	it("renders trigger with custom className", () => {
		const { container } = render(
			<ContextMenuTrigger className="custom-trigger">
				<div>Content</div>
			</ContextMenuTrigger>,
		);

		const trigger = container.querySelector(
			'[data-slot="context-menu-trigger"]',
		);
		expect(trigger).toHaveClass("custom-trigger");
	});
});
