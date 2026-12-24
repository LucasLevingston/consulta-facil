import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@hookform/resolvers/zod", () => ({
	zodResolver: vi.fn(() => (values: unknown) => ({ values, errors: {} })),
}));
vi.mock("@/features/auth", () => ({
	resetPasswordSchema: {},
}));
vi.mock("@/components/custom/forms-components/custom-form-field", () => ({
	default: vi.fn(({ name }: { name: string }) => (
		<input data-testid={`field-${name}`} />
	)),
	FormFieldType: {
		PASSWORD: "PASSWORD",
		INPUT: "INPUT",
		EMAIL: "EMAIL",
	},
}));
vi.mock("@/components/custom/forms-components/custom-submit-button", () => ({
	CustomSubmitButton: vi.fn(
		({
			children,
			disabled,
		}: {
			children: React.ReactNode;
			disabled?: boolean;
		}) => (
			<button type="submit" disabled={disabled}>
				{children}
			</button>
		),
	),
}));
vi.mock("@/components/ui/form", () => ({
	Form: ({ children }: { children: React.ReactNode }) => (
		<form>{children}</form>
	),
}));

import ResetPasswordForm from "./ResetPasswordForm";

describe("ResetPasswordForm", () => {
	const mockOnSubmit = vi.fn();

	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders newPassword field", () => {
		render(<ResetPasswordForm onSubmit={mockOnSubmit} isPending={false} />);
		expect(screen.getByTestId("field-newPassword")).toBeInTheDocument();
	});

	it("renders confirmPassword field", () => {
		render(<ResetPasswordForm onSubmit={mockOnSubmit} isPending={false} />);
		expect(screen.getByTestId("field-confirmPassword")).toBeInTheDocument();
	});

	it("renders 'Redefinir senha' submit button", () => {
		render(<ResetPasswordForm onSubmit={mockOnSubmit} isPending={false} />);
		expect(
			screen.getByRole("button", { name: "Redefinir senha" }),
		).toBeInTheDocument();
	});

	it("disables submit button when isPending is true", () => {
		render(<ResetPasswordForm onSubmit={mockOnSubmit} isPending={true} />);
		const button = screen.getByRole("button", { name: "Redefinir senha" });
		expect(button).toBeDisabled();
	});

	it("enables submit button when isPending is false", () => {
		render(<ResetPasswordForm onSubmit={mockOnSubmit} isPending={false} />);
		const button = screen.getByRole("button", { name: "Redefinir senha" });
		expect(button).not.toBeDisabled();
	});
});
