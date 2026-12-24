import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/link", () => ({
	// biome-ignore lint/suspicious/noExplicitAny: test mock
	default: ({ href, children, className }: any) => (
		<a href={href} className={className}>
			{children}
		</a>
	),
}));

vi.mock("@/components/ui/form", () => ({
	Form: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

vi.mock("@/components/custom/forms-components/custom-form-field", () => ({
	default: ({
		name,
		label,
		fieldType,
	}: {
		name: string;
		label: string;
		fieldType: string;
	}) => (
		<div data-testid={`field-${name}`}>
			<label htmlFor={`input-${name}`}>{label}</label>
			<input
				id={`input-${name}`}
				type={fieldType === "EMAIL" ? "email" : "password"}
				placeholder={label}
				data-testid={`input-${name}`}
			/>
		</div>
	),
	FormFieldType: {
		EMAIL: "EMAIL",
		PASSWORD: "PASSWORD",
	},
}));

vi.mock("@/components/custom/forms-components/custom-submit-button", () => ({
	CustomSubmitButton: ({
		children,
		disabled,
		_submittingText,
		_form,
	}: {
		children: React.ReactNode;
		disabled?: boolean;
		submittingText?: string;
		form?: { formState: { isSubmitting: boolean } };
	}) => (
		<button type="submit" disabled={disabled}>
			{children}
		</button>
	),
}));

import LoginForm from "./LoginForm";

describe("LoginForm", () => {
	const mockOnSubmit = vi.fn();

	it("renders email field", () => {
		render(<LoginForm onSubmit={mockOnSubmit} isPending={false} />);
		expect(screen.getByTestId("field-email")).toBeInTheDocument();
		expect(screen.getByText("E-mail")).toBeInTheDocument();
	});

	it("renders password field", () => {
		render(<LoginForm onSubmit={mockOnSubmit} isPending={false} />);
		expect(screen.getByTestId("field-password")).toBeInTheDocument();
		expect(screen.getByText("Senha")).toBeInTheDocument();
	});

	it("renders form element with correct attributes", () => {
		const { container } = render(
			<LoginForm onSubmit={mockOnSubmit} isPending={false} />,
		);
		const formElement = container.querySelector("form");
		expect(formElement).toHaveAttribute("data-testid", "login-form");
		expect(formElement).toHaveAttribute("novalidate");
	});

	it("renders submit button with enter text", () => {
		render(<LoginForm onSubmit={mockOnSubmit} isPending={false} />);
		expect(screen.getByRole("button", { name: /Entrar/i })).toBeInTheDocument();
	});

	it("renders forgot password link", () => {
		render(<LoginForm onSubmit={mockOnSubmit} isPending={false} />);
		const link = screen.getByRole("link");
		expect(link).toHaveAttribute("href", "/auth/forgot-password");
	});

	it("displays forgot password link text", () => {
		render(<LoginForm onSubmit={mockOnSubmit} isPending={false} />);
		expect(screen.getByText("Esqueci minha senha")).toBeInTheDocument();
	});

	it("disables submit button when isPending is true", () => {
		render(<LoginForm onSubmit={mockOnSubmit} isPending={true} />);
		const submitButton = screen.getByRole("button", { name: /Entrar/i });
		expect(submitButton).toBeDisabled();
	});

	it("enables submit button when isPending is false", () => {
		render(<LoginForm onSubmit={mockOnSubmit} isPending={false} />);
		const submitButton = screen.getByRole("button", { name: /Entrar/i });
		expect(submitButton).not.toBeDisabled();
	});

	it("renders email input field", () => {
		render(<LoginForm onSubmit={mockOnSubmit} isPending={false} />);
		expect(screen.getByTestId("input-email")).toBeInTheDocument();
	});

	it("renders password input field", () => {
		render(<LoginForm onSubmit={mockOnSubmit} isPending={false} />);
		expect(screen.getByTestId("input-password")).toBeInTheDocument();
	});
});
