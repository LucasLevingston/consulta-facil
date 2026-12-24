import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@remixicon/react", () => ({
	RiArrowDownSLine: () => <span data-testid="arrow-down-icon">↓</span>,
	RiCheckLine: () => <span data-testid="check-icon">✓</span>,
	RiCloseLine: () => <span data-testid="close-icon">✕</span>,
}));

vi.mock("@/lib/utils/cn", () => ({
	cn: (...classes: unknown[]) => classes.filter(Boolean).join(" "),
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		...props
	}: {
		children: React.ReactNode;
		[key: string]: unknown;
	}) => (
		<button type="button" data-testid="button" {...props}>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/input-group", () => ({
	InputGroup: ({
		children,
		...props
	}: {
		children: React.ReactNode;
		[key: string]: unknown;
	}) => (
		<div data-testid="input-group" data-slot="input-group" {...props}>
			{children}
		</div>
	),
	InputGroupAddon: ({
		children,
		...props
	}: {
		children: React.ReactNode;
		[key: string]: unknown;
	}) => (
		<div data-testid="input-group-addon" {...props}>
			{children}
		</div>
	),
	InputGroupButton: ({
		children,
		...props
	}: {
		children: React.ReactNode;
		[key: string]: unknown;
	}) => (
		<button type="button" data-testid="input-group-button" {...props}>
			{children}
		</button>
	),
	InputGroupInput: ({ ...props }: { [key: string]: unknown }) => (
		<input data-testid="input-group-input" {...props} />
	),
}));

vi.mock("@base-ui/react", () => ({
	Combobox: {
		Root: ({
			children,
			...props
		}: {
			children: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="combobox-root" {...props}>
				{children}
			</div>
		),
		Value: ({ ...props }: { [key: string]: unknown }) => (
			<div data-testid="combobox-value" data-slot="combobox-value" {...props} />
		),
		Trigger: ({
			children,
			...props
		}: {
			children: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<button data-testid="combobox-trigger" type="button" {...props}>
				{children}
			</button>
		),
		Clear: ({
			children,
			...props
		}: {
			children: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="combobox-clear" data-slot="combobox-clear" {...props}>
				{children}
			</div>
		),
		Input: ({
			children,
			...props
		}: {
			children: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="combobox-input" {...props}>
				{children}
			</div>
		),
		Portal: ({ children }: { children: React.ReactNode }) => <>{children}</>,
		Positioner: ({
			children,
			...props
		}: {
			children: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="combobox-positioner" {...props}>
				{children}
			</div>
		),
		Popup: ({
			children,
			...props
		}: {
			children: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="combobox-popup" data-slot="combobox-content" {...props}>
				{children}
			</div>
		),
		List: ({
			children,
			...props
		}: {
			children: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="combobox-list" data-slot="combobox-list" {...props}>
				{children}
			</div>
		),
		Item: ({
			children,
			...props
		}: {
			children: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="combobox-item" data-slot="combobox-item" {...props}>
				{children}
			</div>
		),
		ItemIndicator: ({
			children,
			...props
		}: {
			children: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<span data-testid="item-indicator" {...props}>
				{children}
			</span>
		),
		Group: ({
			children,
			...props
		}: {
			children: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="combobox-group" data-slot="combobox-group" {...props}>
				{children}
			</div>
		),
		GroupLabel: ({
			children,
			...props
		}: {
			children: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="combobox-label" data-slot="combobox-label" {...props}>
				{children}
			</div>
		),
		Collection: ({ ...props }: { [key: string]: unknown }) => (
			<div
				data-testid="combobox-collection"
				data-slot="combobox-collection"
				{...props}
			/>
		),
		Empty: ({
			children,
			...props
		}: {
			children: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="combobox-empty" data-slot="combobox-empty" {...props}>
				{children}
			</div>
		),
		Separator: ({ ...props }: { [key: string]: unknown }) => (
			<div
				data-testid="combobox-separator"
				data-slot="combobox-separator"
				{...props}
			/>
		),
		Chips: ({
			children,
			...props
		}: {
			children: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="combobox-chips" data-slot="combobox-chips" {...props}>
				{children}
			</div>
		),
		Chip: ({
			children,
			...props
		}: {
			children: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="combobox-chip" data-slot="combobox-chip" {...props}>
				{children}
			</div>
		),
		ChipRemove: ({
			children,
			...props
		}: {
			children: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<button
				data-testid="combobox-chip-remove"
				data-slot="combobox-chip-remove"
				type="button"
				{...props}
			>
				{children}
			</button>
		),
	},
}));

import {
	ComboboxContent,
	ComboboxEmpty,
	ComboboxInput,
	ComboboxItem,
	ComboboxLabel,
	ComboboxList,
	ComboboxSeparator,
	ComboboxValue,
} from "./combobox";

describe("Combobox components", () => {
	it("renders ComboboxValue with data-slot", () => {
		render(<ComboboxValue />);
		expect(screen.getByTestId("combobox-value")).toHaveAttribute(
			"data-slot",
			"combobox-value",
		);
	});

	it("renders ComboboxInput with InputGroup", () => {
		render(<ComboboxInput />);
		expect(screen.getByTestId("input-group")).toBeInTheDocument();
	});

	it("renders ComboboxInput with trigger button by default", () => {
		render(<ComboboxInput />);
		expect(screen.getByTestId("arrow-down-icon")).toBeInTheDocument();
	});

	it("hides trigger when showTrigger is false", () => {
		render(<ComboboxInput showTrigger={false} />);
		expect(screen.queryByTestId("arrow-down-icon")).not.toBeInTheDocument();
	});

	it("renders ComboboxInput with clear button when showClear is true", () => {
		render(<ComboboxInput showClear />);
		expect(screen.getByTestId("close-icon")).toBeInTheDocument();
	});

	it("renders ComboboxContent with data-slot", () => {
		render(<ComboboxContent />);
		expect(screen.getByTestId("combobox-popup")).toHaveAttribute(
			"data-slot",
			"combobox-content",
		);
	});

	it("renders ComboboxList with data-slot", () => {
		render(<ComboboxList />);
		expect(screen.getByTestId("combobox-list")).toHaveAttribute(
			"data-slot",
			"combobox-list",
		);
	});

	it("renders ComboboxItem with data-slot", () => {
		render(<ComboboxItem>Option 1</ComboboxItem>);
		expect(screen.getByTestId("combobox-item")).toHaveAttribute(
			"data-slot",
			"combobox-item",
		);
	});

	it("renders ComboboxItem with text content", () => {
		render(<ComboboxItem>Select this</ComboboxItem>);
		expect(screen.getByText("Select this")).toBeInTheDocument();
	});

	it("renders ComboboxItem with check indicator", () => {
		render(<ComboboxItem>Option</ComboboxItem>);
		expect(screen.getByTestId("check-icon")).toBeInTheDocument();
	});

	it("renders ComboboxLabel with data-slot", () => {
		render(<ComboboxLabel>Category</ComboboxLabel>);
		expect(screen.getByTestId("combobox-label")).toHaveAttribute(
			"data-slot",
			"combobox-label",
		);
	});

	it("renders ComboboxLabel text", () => {
		render(<ComboboxLabel>Group Name</ComboboxLabel>);
		expect(screen.getByText("Group Name")).toBeInTheDocument();
	});

	it("renders ComboboxSeparator with data-slot", () => {
		render(<ComboboxSeparator />);
		expect(screen.getByTestId("combobox-separator")).toHaveAttribute(
			"data-slot",
			"combobox-separator",
		);
	});

	it("renders ComboboxEmpty with data-slot", () => {
		render(<ComboboxEmpty>No results</ComboboxEmpty>);
		expect(screen.getByTestId("combobox-empty")).toHaveAttribute(
			"data-slot",
			"combobox-empty",
		);
	});

	it("renders ComboboxEmpty text", () => {
		render(<ComboboxEmpty>No matching items</ComboboxEmpty>);
		expect(screen.getByText("No matching items")).toBeInTheDocument();
	});

	it("accepts custom className on ComboboxContent", () => {
		render(<ComboboxContent className="custom-class" />);
		expect(screen.getByTestId("combobox-popup")).toHaveClass("custom-class");
	});
});
