import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { UseFormReturn } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/button", () => ({
	Button: ({
		onClick,
		disabled,
		children,
		type,
		variant,
		...props
	}: {
		onClick?: () => void;
		disabled?: boolean;
		children: React.ReactNode;
		type?: string;
		variant?: string;
		[key: string]: unknown;
	}) => (
		<button type={type} onClick={onClick} disabled={disabled} {...props}>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/form", () => ({
	Form: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
	FormControl: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormField: ({ render }: { render: (props: unknown) => React.ReactNode }) =>
		render({ field: { value: "", onChange: vi.fn() } }),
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
		value,
		...props
	}: {
		placeholder?: string;
		type?: string;
		value?: unknown;
		[key: string]: unknown;
	}) => (
		<input
			placeholder={placeholder}
			type={type}
			value={typeof value === "string" ? value : ""}
			{...props}
		/>
	),
}));

vi.mock("./EmergencyContactPhoneFields", () => ({
	EmergencyContactPhoneFields: () => <div data-testid="phone-fields" />,
}));

import { EmergencyContactDialogForm } from "./EmergencyContactDialogForm";

describe("EmergencyContactDialogForm", () => {
	const mockForm = {
		handleSubmit: (fn: unknown) =>
			vi.fn((e: unknown) => {
				e.preventDefault();
				return fn({
					name: "Maria Silva",
					phone: "11999999999",
					email: "maria@email.com",
				});
			}),
		control: {} as never,
	} as UseFormReturn;

	const mockOnSubmit = vi.fn();
	const mockOnClose = vi.fn();

	it("renders form element", () => {
		render(
			<EmergencyContactDialogForm
				form={mockForm}
				onSubmit={mockOnSubmit}
				isPending={false}
				onClose={mockOnClose}
			/>,
		);
		const form = screen
			.getByRole("button", {
				name: /salvar/i,
			})
			.closest("form");
		expect(form).toBeInTheDocument();
	});

	it("renders name input field", () => {
		render(
			<EmergencyContactDialogForm
				form={mockForm}
				onSubmit={mockOnSubmit}
				isPending={false}
				onClose={mockOnClose}
			/>,
		);
		expect(screen.getByPlaceholderText("Maria Silva")).toBeInTheDocument();
	});

	it("renders email input field", () => {
		render(
			<EmergencyContactDialogForm
				form={mockForm}
				onSubmit={mockOnSubmit}
				isPending={false}
				onClose={mockOnClose}
			/>,
		);
		expect(
			screen.getByPlaceholderText("contato@email.com"),
		).toBeInTheDocument();
	});

	it("renders phone fields component", () => {
		render(
			<EmergencyContactDialogForm
				form={mockForm}
				onSubmit={mockOnSubmit}
				isPending={false}
				onClose={mockOnClose}
			/>,
		);
		expect(screen.getByTestId("phone-fields")).toBeInTheDocument();
	});

	it("renders cancel button", () => {
		render(
			<EmergencyContactDialogForm
				form={mockForm}
				onSubmit={mockOnSubmit}
				isPending={false}
				onClose={mockOnClose}
			/>,
		);
		expect(
			screen.getByRole("button", { name: /cancelar/i }),
		).toBeInTheDocument();
	});

	it("renders save button", () => {
		render(
			<EmergencyContactDialogForm
				form={mockForm}
				onSubmit={mockOnSubmit}
				isPending={false}
				onClose={mockOnClose}
			/>,
		);
		expect(screen.getByRole("button", { name: /salvar/i })).toBeInTheDocument();
	});

	it("disables save button when pending", () => {
		render(
			<EmergencyContactDialogForm
				form={mockForm}
				onSubmit={mockOnSubmit}
				isPending={true}
				onClose={mockOnClose}
			/>,
		);
		const saveButton = screen.getByRole("button", { name: /salvando/i });
		expect(saveButton).toBeDisabled();
	});

	it("displays loading text when pending", () => {
		render(
			<EmergencyContactDialogForm
				form={mockForm}
				onSubmit={mockOnSubmit}
				isPending={true}
				onClose={mockOnClose}
			/>,
		);
		expect(screen.getByText("Salvando...")).toBeInTheDocument();
	});

	it("calls onClose when cancel button is clicked", async () => {
		render(
			<EmergencyContactDialogForm
				form={mockForm}
				onSubmit={mockOnSubmit}
				isPending={false}
				onClose={mockOnClose}
			/>,
		);
		const cancelButton = screen.getByRole("button", { name: /cancelar/i });
		await userEvent.click(cancelButton);
		expect(mockOnClose).toHaveBeenCalled();
	});

	it("renders email field with optional label", () => {
		render(
			<EmergencyContactDialogForm
				form={mockForm}
				onSubmit={mockOnSubmit}
				isPending={false}
				onClose={mockOnClose}
			/>,
		);
		expect(screen.getByText(/e-mail \(opcional\)/i)).toBeInTheDocument();
	});
});
