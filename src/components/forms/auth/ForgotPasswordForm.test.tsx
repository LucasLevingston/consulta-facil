import { render, screen, waitFor } from "@testing-library/react";
import { vi } from "vitest";

vi.mock("@/components/custom/forms-components/custom-form-field", () => ({
	default: ({ name, label }: { name: string; label: string }) => (
		<div data-testid={`form-field-${name}`}>
			<label htmlFor={name}>{label}</label>
			<input id={name} name={name} type="email" />
		</div>
	),
	FormFieldType: {
		EMAIL: "email",
	},
}));

vi.mock("@/components/custom/forms-components/custom-submit-button", () => ({
	CustomSubmitButton: ({
		children,
		disabled,
		submittingText,
	}: {
		children: React.ReactNode;
		disabled: boolean;
		submittingText: string;
	}) => (
		<button
			type="submit"
			disabled={disabled}
			data-testid="submit-button"
			aria-label={submittingText}
		>
			{disabled ? submittingText : children}
		</button>
	),
}));

vi.mock("@/components/ui/form", () => ({
	Form: ({ children }: { children: React.ReactNode }) => (
		<form>{children}</form>
	),
	FormControl: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormField: ({
		render,
	}: {
		render: (props: { field: Record<string, unknown> }) => React.ReactNode;
	}) => render({ field: {} }),
	FormItem: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormLabel: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormMessage: () => <div />,
}));

import { beforeEach, describe, expect, it } from "vitest";
import ForgotPasswordForm from "./ForgotPasswordForm";

describe("ForgotPasswordForm", () => {
	const mockOnSubmit = vi.fn();

	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders email input field with label", () => {
		render(<ForgotPasswordForm onSubmit={mockOnSubmit} isPending={false} />);

		expect(screen.getByTestId("form-field-email")).toBeInTheDocument();
		expect(screen.getByLabelText("E-mail")).toBeInTheDocument();
	});

	it("renders submit button with default text", () => {
		render(<ForgotPasswordForm onSubmit={mockOnSubmit} isPending={false} />);

		const submitBtn = screen.getByTestId("submit-button");
		expect(submitBtn).toHaveTextContent("Enviar instruções");
	});

	it("disables submit button when isPending is true", () => {
		render(<ForgotPasswordForm onSubmit={mockOnSubmit} isPending={true} />);

		const submitBtn = screen.getByTestId("submit-button");
		expect(submitBtn).toBeDisabled();
		expect(submitBtn).toHaveTextContent("Enviando...");
	});

	it("enables submit button when isPending is false", () => {
		render(<ForgotPasswordForm onSubmit={mockOnSubmit} isPending={false} />);

		const submitBtn = screen.getByTestId("submit-button");
		expect(submitBtn).not.toBeDisabled();
		expect(submitBtn).toHaveTextContent("Enviar instruções");
	});

	it("renders form with correct data-testid attribute", () => {
		render(<ForgotPasswordForm onSubmit={mockOnSubmit} isPending={false} />);

		const form = screen.getByTestId("forgot-form");
		expect(form).toBeInTheDocument();
		expect(form).toHaveAttribute("novalidate");
	});

	it("sets data-hydrated attribute after mount", async () => {
		render(<ForgotPasswordForm onSubmit={mockOnSubmit} isPending={false} />);

		const form = screen.getByTestId("forgot-form");

		await waitFor(() => {
			expect(form).toHaveAttribute("data-hydrated", "true");
		});
	});
});
