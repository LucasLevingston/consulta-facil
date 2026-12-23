import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ResetPasswordSuccessView } from "./ResetPasswordSuccessView";

describe("ResetPasswordSuccessView", () => {
	it("renders 'Senha redefinida!' heading", () => {
		const mockOnGoToLogin = vi.fn();
		render(<ResetPasswordSuccessView onGoToLogin={mockOnGoToLogin} />);
		expect(
			screen.getByRole("heading", { name: "Senha redefinida!" }),
		).toBeInTheDocument();
	});

	it("renders 'Sua senha foi alterada com sucesso.' message", () => {
		const mockOnGoToLogin = vi.fn();
		render(<ResetPasswordSuccessView onGoToLogin={mockOnGoToLogin} />);
		expect(
			screen.getByText("Sua senha foi alterada com sucesso."),
		).toBeInTheDocument();
	});

	it("renders 'Ir para o login' button", () => {
		const mockOnGoToLogin = vi.fn();
		render(<ResetPasswordSuccessView onGoToLogin={mockOnGoToLogin} />);
		expect(
			screen.getByRole("button", { name: "Ir para o login" }),
		).toBeInTheDocument();
	});

	it("calls onGoToLogin when button is clicked", async () => {
		const mockOnGoToLogin = vi.fn();
		render(<ResetPasswordSuccessView onGoToLogin={mockOnGoToLogin} />);
		const button = screen.getByRole("button", { name: "Ir para o login" });
		await userEvent.click(button);
		expect(mockOnGoToLogin).toHaveBeenCalledOnce();
	});
});
