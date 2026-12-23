import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ResetPasswordInvalidLink } from "./ResetPasswordInvalidLink";

describe("ResetPasswordInvalidLink", () => {
	it("renders invalid link heading", () => {
		render(<ResetPasswordInvalidLink />);
		expect(screen.getByText("Link inválido")).toBeInTheDocument();
	});

	it("renders expiry message", () => {
		render(<ResetPasswordInvalidLink />);
		expect(
			screen.getByText("Este link de redefinição é inválido ou expirou."),
		).toBeInTheDocument();
	});

	it("renders link to request new link", () => {
		render(<ResetPasswordInvalidLink />);
		const link = screen.getByRole("link", { name: "Solicitar novo link" });
		expect(link).toHaveAttribute("href", "/auth/forgot-password");
	});
});
