import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/utils/cn", () => ({
	cn: (...classes: unknown[]) => classes.filter(Boolean).join(" "),
}));

vi.mock("radix-ui", () => ({
	Select: {
		Root: ({
			children,
			...props
		}: {
			children?: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="select-root" {...props}>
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
			<div data-testid="select-group" {...props}>
				{children}
			</div>
		),
		Value: (props: Record<string, unknown>) => (
			<div data-testid="select-value" {...props} />
		),
		Trigger: ({
			children,
			...props
		}: {
			children?: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<button type="button" data-testid="select-trigger" {...props}>
				{children}
			</button>
		),
		Portal: ({ children }: { children?: React.ReactNode }) => (
			<div data-testid="select-portal">{children}</div>
		),
		Content: ({
			children,
			...props
		}: {
			children?: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="select-content" {...props}>
				{children}
			</div>
		),
		Item: ({
			children,
			...props
		}: {
			children?: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="select-item" {...props}>
				{children}
			</div>
		),
		ItemText: ({ children }: { children?: React.ReactNode }) => (
			<span data-testid="select-item-text">{children}</span>
		),
		ItemIndicator: ({ children }: { children?: React.ReactNode }) => (
			<span data-testid="select-item-indicator">{children}</span>
		),
		ScrollUpButton: (props: Record<string, unknown>) => (
			<button type="button" data-testid="select-scroll-up" {...props} />
		),
		ScrollDownButton: (props: Record<string, unknown>) => (
			<button type="button" data-testid="select-scroll-down" {...props} />
		),
		Icon: ({
			children,
			...props
		}: {
			children?: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="select-icon" {...props}>
				{children}
			</div>
		),
		Separator: (props: Record<string, unknown>) => (
			<div data-testid="select-separator" {...props} />
		),
		Label: ({
			children,
			...props
		}: {
			children?: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="select-label" {...props}>
				{children}
			</div>
		),
		Viewport: (props: Record<string, unknown>) => (
			<div data-testid="select-viewport" {...props} />
		),
	},
}));

vi.mock("@remixicon/react", () => ({
	RiArrowDownSLine: (props: Record<string, unknown>) => (
		<span data-testid="down-arrow" {...props}>
			↓
		</span>
	),
	RiArrowUpSLine: (props: Record<string, unknown>) => (
		<span data-testid="up-arrow" {...props}>
			↑
		</span>
	),
	RiCheckLine: (props: Record<string, unknown>) => (
		<span data-testid="check-icon" {...props}>
			✓
		</span>
	),
}));

import {
	Select,
	SelectGroup,
	SelectValue,
	SelectTrigger,
	SelectContent,
	SelectItem,
	SelectLabel,
	SelectSeparator,
	SelectScrollUpButton,
	SelectScrollDownButton,
} from "./select";

describe("Select Components", () => {
	describe("Select", () => {
		it("renders select root", () => {
			render(
				<Select>
					<div>Content</div>
				</Select>,
			);
			expect(screen.getByTestId("select-root")).toBeInTheDocument();
		});

		it("applies data-slot attribute", () => {
			const { container } = render(
				<Select>
					<div>Content</div>
				</Select>,
			);
			const select = container.querySelector("[data-slot='select']");
			expect(select).toBeInTheDocument();
		});
	});

	describe("SelectGroup", () => {
		it("renders select group", () => {
			render(
				<Select>
					<SelectGroup>
						<div>Items</div>
					</SelectGroup>
				</Select>,
			);
			expect(screen.getByTestId("select-group")).toBeInTheDocument();
		});

		it("applies data-slot attribute", () => {
			const { container } = render(
				<Select>
					<SelectGroup>
						<div>Items</div>
					</SelectGroup>
				</Select>,
			);
			const group = container.querySelector("[data-slot='select-group']");
			expect(group).toBeInTheDocument();
		});

		it("accepts custom className", () => {
			const { container } = render(
				<Select>
					<SelectGroup className="custom-group">
						<div>Items</div>
					</SelectGroup>
				</Select>,
			);
			const group = container.querySelector("[data-slot='select-group']");
			expect(group).toHaveClass("custom-group");
		});
	});

	describe("SelectValue", () => {
		it("renders select value", () => {
			render(
				<Select>
					<SelectTrigger>
						<SelectValue placeholder="Select..." />
					</SelectTrigger>
				</Select>,
			);
			expect(screen.getByTestId("select-value")).toBeInTheDocument();
		});

		it("applies data-slot attribute", () => {
			const { container } = render(
				<Select>
					<SelectValue />
				</Select>,
			);
			const value = container.querySelector("[data-slot='select-value']");
			expect(value).toBeInTheDocument();
		});
	});

	describe("SelectTrigger", () => {
		it("renders trigger button", () => {
			render(
				<Select>
					<SelectTrigger>Open</SelectTrigger>
				</Select>,
			);
			expect(screen.getByRole("button", { name: /Open/ })).toBeInTheDocument();
		});

		it("applies data-slot attribute", () => {
			const { container } = render(
				<Select>
					<SelectTrigger>Select</SelectTrigger>
				</Select>,
			);
			const trigger = container.querySelector("[data-slot='select-trigger']");
			expect(trigger).toBeInTheDocument();
		});

		it("applies default size", () => {
			const { container } = render(
				<Select>
					<SelectTrigger>Default</SelectTrigger>
				</Select>,
			);
			const trigger = container.querySelector("[data-slot='select-trigger']");
			expect(trigger).toHaveAttribute("data-size", "default");
		});

		it("applies sm size", () => {
			const { container } = render(
				<Select>
					<SelectTrigger size="sm">Small</SelectTrigger>
				</Select>,
			);
			const trigger = container.querySelector("[data-slot='select-trigger']");
			expect(trigger).toHaveAttribute("data-size", "sm");
		});

		it("includes down arrow icon", () => {
			render(
				<Select>
					<SelectTrigger>Select</SelectTrigger>
				</Select>,
			);
			expect(screen.getByTestId("down-arrow")).toBeInTheDocument();
		});
	});

	describe("SelectContent", () => {
		it("renders content with portal", () => {
			render(
				<Select>
					<SelectContent>
						<div>Options</div>
					</SelectContent>
				</Select>,
			);
			expect(screen.getByTestId("select-content")).toBeInTheDocument();
		});

		it("applies data-slot attribute", () => {
			const { container } = render(
				<Select>
					<SelectContent>Content</SelectContent>
				</Select>,
			);
			const content = container.querySelector("[data-slot='select-content']");
			expect(content).toBeInTheDocument();
		});

		it("accepts custom className", () => {
			const { container } = render(
				<Select>
					<SelectContent className="custom-content">Content</SelectContent>
				</Select>,
			);
			const content = container.querySelector("[data-slot='select-content']");
			expect(content).toHaveClass("custom-content");
		});
	});

	describe("SelectItem", () => {
		it("renders select item", () => {
			render(
				<Select>
					<SelectContent>
						<SelectItem value="opt1">Option 1</SelectItem>
					</SelectContent>
				</Select>,
			);
			expect(screen.getByText("Option 1")).toBeInTheDocument();
		});

		it("applies data-slot attribute", () => {
			const { container } = render(
				<Select>
					<SelectContent>
						<SelectItem value="val">Item</SelectItem>
					</SelectContent>
				</Select>,
			);
			const item = container.querySelector("[data-slot='select-item']");
			expect(item).toBeInTheDocument();
		});

		it("accepts custom className", () => {
			const { container } = render(
				<Select>
					<SelectContent>
						<SelectItem value="val" className="custom-item">
							Item
						</SelectItem>
					</SelectContent>
				</Select>,
			);
			const item = container.querySelector("[data-slot='select-item']");
			expect(item).toHaveClass("custom-item");
		});
	});

	describe("SelectLabel", () => {
		it("renders label", () => {
			render(
				<Select>
					<SelectContent>
						<SelectLabel>Group Label</SelectLabel>
					</SelectContent>
				</Select>,
			);
			expect(screen.getByText("Group Label")).toBeInTheDocument();
		});

		it("applies data-slot attribute", () => {
			const { container } = render(
				<Select>
					<SelectContent>
						<SelectLabel>Label</SelectLabel>
					</SelectContent>
				</Select>,
			);
			const label = container.querySelector("[data-slot='select-label']");
			expect(label).toBeInTheDocument();
		});
	});

	describe("SelectSeparator", () => {
		it("renders separator", () => {
			render(
				<Select>
					<SelectContent>
						<SelectItem value="1">Item 1</SelectItem>
						<SelectSeparator />
						<SelectItem value="2">Item 2</SelectItem>
					</SelectContent>
				</Select>,
			);
			expect(screen.getByTestId("select-separator")).toBeInTheDocument();
		});

		it("applies data-slot attribute", () => {
			const { container } = render(
				<Select>
					<SelectContent>
						<SelectSeparator />
					</SelectContent>
				</Select>,
			);
			const separator = container.querySelector(
				"[data-slot='select-separator']",
			);
			expect(separator).toBeInTheDocument();
		});
	});
});
