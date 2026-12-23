import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ResetPasswordSuccessView } from "./ResetPasswordSuccessView";

describe("ResetPasswordSuccessView", () => {
	it("renders success heading", () => {
		render(<ResetPasswordSuccessView onGoToLogin={vi.fn()} />);
		expect(screen.getByText("Senha redefinida!")).toBeInTheDocument();
	});

	it("renders success message", () => {
		render(<ResetPasswordSuccessView onGoToLogin={vi.fn()} />);
		expect(
			screen.getByText("Sua senha foi alterada com sucesso."),
		).toBeInTheDocument();
	});

	it("renders Ir para o login button", () => {
		render(<ResetPasswordSuccessView onGoToLogin={vi.fn()} />);
		expect(
			screen.getByRole("button", { name: "Ir para o login" }),
		).toBeInTheDocument();
	});

	it("calls onGoToLogin when button is clicked", async () => {
		const onGoToLogin = vi.fn();
		render(<ResetPasswordSuccessView onGoToLogin={onGoToLogin} />);
		await userEvent.click(
			screen.getByRole("button", { name: "Ir para o login" }),
		);
		expect(onGoToLogin).toHaveBeenCalledOnce();
	});
});
