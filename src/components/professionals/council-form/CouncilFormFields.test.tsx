import { render, screen } from "@testing-library/react";
import type { Control } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	Save: () => null,
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		onClick,
		disabled,
		children,
		type,
		...props
	}: {
		onClick?: () => void;
		disabled?: boolean;
		children: React.ReactNode;
		type?: string;
		[key: string]: unknown;
	}) => (
		<button type={type} onClick={onClick} disabled={disabled} {...props}>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/form", () => ({
	FormControl: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormField: ({
		render,
		name,
	}: {
		render: (props: unknown) => React.ReactNode;
		name: string;
	}) => render({ field: { value: "", onChange: vi.fn() } }),
	FormItem: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormLabel: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormMessage: () => null,
}));

vi.mock("@/components/ui/input", () => ({
	Input: ({
		placeholder,
		type,
		maxLength,
		value,
		...props
	}: {
		placeholder?: string;
		type?: string;
		maxLength?: number;
		value?: unknown;
		[key: string]: unknown;
	}) => (
		<input
			placeholder={placeholder}
			type={type}
			maxLength={maxLength}
			value={typeof value === "string" ? value : ""}
			{...props}
		/>
	),
}));

vi.mock("@/components/ui/select", () => ({
	Select: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	SelectContent: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	SelectItem: ({
		children,
		value,
	}: {
		children: React.ReactNode;
		value: string;
	}) => <div data-value={value}>{children}</div>,
	SelectTrigger: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	SelectValue: ({ placeholder }: { placeholder?: string }) => (
		<div>{placeholder}</div>
	),
}));

import { CouncilFormFields } from "./CouncilFormFields";

describe("CouncilFormFields", () => {
	const mockOnSubmit = vi.fn((e: unknown) => {
		e.preventDefault();
	});

	it("renders form element", () => {
		const { container } = render(
			<CouncilFormFields
				control={{} as Control}
				onSubmit={mockOnSubmit}
				isPending={false}
			/>,
		);
		expect(container.querySelector("form")).toBeInTheDocument();
	});

	it("renders council type label", () => {
		render(
			<CouncilFormFields
				control={{} as Control}
				onSubmit={mockOnSubmit}
				isPending={false}
			/>,
		);
		expect(screen.getByText("Tipo")).toBeInTheDocument();
	});

	it("renders state field label", () => {
		render(
			<CouncilFormFields
				control={{} as Control}
				onSubmit={mockOnSubmit}
				isPending={false}
			/>,
		);
		expect(screen.getByText("UF")).toBeInTheDocument();
	});

	it("renders state input field", () => {
		render(
			<CouncilFormFields
				control={{} as Control}
				onSubmit={mockOnSubmit}
				isPending={false}
			/>,
		);
		const input = screen.getByPlaceholderText("SP");
		expect(input).toBeInTheDocument();
	});

	it("state input has max length of 2", () => {
		render(
			<CouncilFormFields
				control={{} as Control}
				onSubmit={mockOnSubmit}
				isPending={false}
			/>,
		);
		const input = screen.getByPlaceholderText("SP");
		expect(input).toHaveAttribute("maxLength", "2");
	});

	it("renders save button", () => {
		render(
			<CouncilFormFields
				control={{} as Control}
				onSubmit={mockOnSubmit}
				isPending={false}
			/>,
		);
		expect(screen.getByRole("button", { name: /salvar/i })).toBeInTheDocument();
	});

	it("displays correct button text when not pending", () => {
		render(
			<CouncilFormFields
				control={{} as Control}
				onSubmit={mockOnSubmit}
				isPending={false}
			/>,
		);
		expect(screen.getByText("Salvar")).toBeInTheDocument();
	});

	it("displays loading text when pending", () => {
		render(
			<CouncilFormFields
				control={{} as Control}
				onSubmit={mockOnSubmit}
				isPending={true}
			/>,
		);
		expect(screen.getByText("Salvando...")).toBeInTheDocument();
	});

	it("disables save button when pending", () => {
		render(
			<CouncilFormFields
				control={{} as Control}
				onSubmit={mockOnSubmit}
				isPending={true}
			/>,
		);
		const button = screen.getByRole("button", { name: /salvando/i });
		expect(button).toBeDisabled();
	});

	it("button has submit type", () => {
		render(
			<CouncilFormFields
				control={{} as Control}
				onSubmit={mockOnSubmit}
				isPending={false}
			/>,
		);
		const button = screen.getByRole("button", { name: /salvar/i });
		expect(button).toHaveAttribute("type", "submit");
	});

	it("renders form with space-y-4 layout", () => {
		const { container } = render(
			<CouncilFormFields
				control={{} as Control}
				onSubmit={mockOnSubmit}
				isPending={false}
			/>,
		);
		const form = container.querySelector("form");
		expect(form).toHaveClass("space-y-4");
	});
});
