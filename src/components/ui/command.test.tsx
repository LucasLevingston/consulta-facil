import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
	Command,
	CommandDialog,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
	CommandSeparator,
	CommandShortcut,
} from "./command";

vi.mock("cmdk", () => {
	// biome-ignore lint/suspicious/noExplicitAny: test mock
	const React = require("react") as any;
	return {
		Command: Object.assign(
			({ children, ...props }: { children: React.ReactNode }) => (
				<div data-slot="command" {...props}>
					{children}
				</div>
			),
			{
				Root: ({ children, ...props }: { children: React.ReactNode }) => (
					<div data-slot="command" {...props}>
						{children}
					</div>
				),
				Input: (props: any) => <input type="text" {...props} />,
				List: ({ children, ...props }: { children: React.ReactNode }) => (
					<div data-slot="command-list" {...props}>
						{children}
					</div>
				),
				Empty: ({ children, ...props }: { children: React.ReactNode }) => (
					<div data-slot="command-empty" {...props}>
						{children}
					</div>
				),
				Group: ({ children, ...props }: { children: React.ReactNode }) => (
					<div data-slot="command-group" {...props}>
						{children}
					</div>
				),
				Item: ({ children, ...props }: { children: React.ReactNode }) => (
					<div data-slot="command-item" {...props}>
						{children}
					</div>
				),
				Separator: (props: any) => (
					<div data-slot="command-separator" {...props} />
				),
			},
		),
	};
});

vi.mock("@/components/ui/dialog", () => ({
	Dialog: ({ children, ...props }: unknown) => (
		<div data-testid="dialog-mock" {...props}>
			{children}
		</div>
	),
	DialogContent: ({ children, ...props }: unknown) => (
		<div data-testid="dialog-content-mock" {...props}>
			{children}
		</div>
	),
	DialogHeader: ({ children }: unknown) => (
		<div data-testid="dialog-header-mock">{children}</div>
	),
	DialogTitle: ({ children }: unknown) => (
		<div data-testid="dialog-title-mock">{children}</div>
	),
	DialogDescription: ({ children }: unknown) => (
		<div data-testid="dialog-description-mock">{children}</div>
	),
}));

vi.mock("@/components/ui/input-group", () => ({
	InputGroup: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="input-group-mock">{children}</div>
	),
	InputGroupAddon: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="input-group-addon-mock">{children}</div>
	),
}));

describe("Command components", () => {
	it("renders Command wrapper with correct slot", () => {
		const { container } = render(
			<Command>
				<div>Content</div>
			</Command>,
		);

		expect(
			container.querySelector('[data-slot="command"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Content")).toBeInTheDocument();
	});

	it("renders CommandInput with text input", async () => {
		const user = userEvent.setup();
		render(
			<CommandInput
				placeholder="Search commands..."
				data-testid="command-input"
			/>,
		);

		const input = screen.getByTestId("command-input") as HTMLInputElement;
		expect(input).toBeInTheDocument();

		await user.type(input, "test");
		expect(input.value).toBe("test");
	});

	it("renders CommandList with correct slot", () => {
		const { container } = render(
			<CommandList>
				<div>List items</div>
			</CommandList>,
		);

		expect(
			container.querySelector('[data-slot="command-list"]'),
		).toBeInTheDocument();
		expect(screen.getByText("List items")).toBeInTheDocument();
	});

	it("renders CommandEmpty with correct slot", () => {
		const { container } = render(<CommandEmpty>No results found</CommandEmpty>);

		expect(
			container.querySelector('[data-slot="command-empty"]'),
		).toBeInTheDocument();
		expect(screen.getByText("No results found")).toBeInTheDocument();
	});

	it("renders CommandGroup with correct slot", () => {
		const { container } = render(
			<CommandGroup>
				<div>Group content</div>
			</CommandGroup>,
		);

		expect(
			container.querySelector('[data-slot="command-group"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Group content")).toBeInTheDocument();
	});

	it("renders CommandItem with correct slot", () => {
		const { container } = render(
			<CommandItem>
				<div>Item content</div>
			</CommandItem>,
		);

		expect(
			container.querySelector('[data-slot="command-item"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Item content")).toBeInTheDocument();
	});

	it("renders CommandSeparator with correct slot", () => {
		const { container } = render(
			<Command>
				<CommandSeparator />
			</Command>,
		);

		expect(
			container.querySelector('[data-slot="command-separator"]'),
		).toBeInTheDocument();
	});

	it("renders CommandShortcut text", () => {
		render(<CommandShortcut>Ctrl+K</CommandShortcut>);

		expect(screen.getByText("Ctrl+K")).toBeInTheDocument();
	});

	it("renders CommandDialog with title and description", () => {
		render(
			<CommandDialog
				title="Commands"
				description="Search for commands..."
				open={true}
			>
				<Command>
					<div>Dialog content</div>
				</Command>
			</CommandDialog>,
		);

		expect(screen.getByTestId("dialog-title-mock")).toBeInTheDocument();
		expect(screen.getByTestId("dialog-description-mock")).toBeInTheDocument();
		expect(screen.getByText("Dialog content")).toBeInTheDocument();
	});

	it("renders CommandDialog with custom className", () => {
		const { container } = render(
			<CommandDialog className="custom-class" open={true}>
				<div>Content</div>
			</CommandDialog>,
		);

		const dialogContent = screen.getByTestId("dialog-content-mock");
		expect(dialogContent).toHaveClass("custom-class");
	});

	it("renders CommandDialog with showCloseButton prop", () => {
		render(
			<CommandDialog showCloseButton={true} open={true}>
				<div>Content</div>
			</CommandDialog>,
		);

		expect(screen.getByTestId("dialog-content-mock")).toBeInTheDocument();
	});
});
