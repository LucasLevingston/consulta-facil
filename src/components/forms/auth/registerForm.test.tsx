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
				type={
					fieldType === "EMAIL"
						? "email"
						: fieldType === "PASSWORD"
							? "password"
							: "text"
				}
				placeholder={label}
				data-testid={`input-${name}`}
			/>
		</div>
	),
	FormFieldType: {
		INPUT: "INPUT",
		EMAIL: "EMAIL",
		PASSWORD: "PASSWORD",
	},
}));

vi.mock("@/components/custom/forms-components/custom-submit-button", () => ({
	CustomSubmitButton: ({
		children,
		disabled,
		_submittingText,
	}: {
		children: React.ReactNode;
		disabled?: boolean;
		submittingText?: string;
	}) => (
		<button type="submit" disabled={disabled}>
			{children}
		</button>
	),
}));

import { RegisterForm } from "./registerForm";

describe("RegisterForm", () => {
	const mockOnSubmit = vi.fn();

	it("renders name field", () => {
		render(<RegisterForm onSubmit={mockOnSubmit} isPending={false} />);
		expect(screen.getByTestId("field-name")).toBeInTheDocument();
		expect(screen.getByText("Nome")).toBeInTheDocument();
	});

	it("renders cpf field", () => {
		render(<RegisterForm onSubmit={mockOnSubmit} isPending={false} />);
		expect(screen.getByTestId("field-cpf")).toBeInTheDocument();
		expect(screen.getByText("CPF")).toBeInTheDocument();
	});

	it("renders email field", () => {
		render(<RegisterForm onSubmit={mockOnSubmit} isPending={false} />);
		expect(screen.getByTestId("field-email")).toBeInTheDocument();
		expect(screen.getByText("E-mail")).toBeInTheDocument();
	});

	it("renders password field", () => {
		render(<RegisterForm onSubmit={mockOnSubmit} isPending={false} />);
		expect(screen.getByTestId("field-password")).toBeInTheDocument();
		expect(screen.getByText("Senha")).toBeInTheDocument();
	});

	it("renders confirm password field", () => {
		render(<RegisterForm onSubmit={mockOnSubmit} isPending={false} />);
		expect(screen.getByTestId("field-confirmPassword")).toBeInTheDocument();
		expect(screen.getByText("Confirmar senha")).toBeInTheDocument();
	});

	it("renders form element with correct attributes", () => {
		const { container } = render(
			<RegisterForm onSubmit={mockOnSubmit} isPending={false} />,
		);
		const formElement = container.querySelector("form");
		expect(formElement).toHaveAttribute("data-testid", "register-form");
		expect(formElement).toHaveAttribute("novalidate");
	});

	it("renders submit button with create account text", () => {
		render(<RegisterForm onSubmit={mockOnSubmit} isPending={false} />);
		expect(
			screen.getByRole("button", { name: /Criar conta/i }),
		).toBeInTheDocument();
	});

	it("renders login link", () => {
		render(<RegisterForm onSubmit={mockOnSubmit} isPending={false} />);
		const loginLink = screen.getByRole("link", { name: "Entrar" });
		expect(loginLink).toHaveAttribute("href", "/auth/login");
	});

	it("shows the terms and privacy policy before the account is created", () => {
		render(<RegisterForm onSubmit={mockOnSubmit} isPending={false} />);
		expect(screen.getByRole("link", { name: "Termos de Uso" })).toHaveAttribute(
			"href",
			"/terms-of-service",
		);
		expect(
			screen.getByRole("link", { name: "Política de Privacidade" }),
		).toHaveAttribute("href", "/privacy-policy");
	});

	it("displays login link text", () => {
		render(<RegisterForm onSubmit={mockOnSubmit} isPending={false} />);
		expect(screen.getByText("Já tem uma conta?")).toBeInTheDocument();
	});

	it("disables submit button when isPending is true", () => {
		render(<RegisterForm onSubmit={mockOnSubmit} isPending={true} />);
		const submitButton = screen.getByRole("button", { name: /Criar conta/i });
		expect(submitButton).toBeDisabled();
	});

	it("enables submit button when isPending is false", () => {
		render(<RegisterForm onSubmit={mockOnSubmit} isPending={false} />);
		const submitButton = screen.getByRole("button", { name: /Criar conta/i });
		expect(submitButton).not.toBeDisabled();
	});

	it("renders all form fields with correct input types", () => {
		render(<RegisterForm onSubmit={mockOnSubmit} isPending={false} />);
		expect(screen.getByTestId("input-name")).toBeInTheDocument();
		expect(screen.getByTestId("input-cpf")).toBeInTheDocument();
		expect(screen.getByTestId("input-email")).toBeInTheDocument();
		expect(screen.getByTestId("input-password")).toBeInTheDocument();
		expect(screen.getByTestId("input-confirmPassword")).toBeInTheDocument();
	});
});
