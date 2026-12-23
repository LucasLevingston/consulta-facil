import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import AuthEmailSentConfirmation from "./AuthEmailSentConfirmation";

describe("AuthEmailSentConfirmation", () => {
	it("renders heading", () => {
		render(
			<AuthEmailSentConfirmation
				description="Enviamos um link para você."
				onRetry={vi.fn()}
			/>,
		);
		expect(screen.getByText("Verifique seu e-mail")).toBeInTheDocument();
	});

	it("renders description", () => {
		render(
			<AuthEmailSentConfirmation
				description="Enviamos um link para você."
				onRetry={vi.fn()}
			/>,
		);
		expect(screen.getByText("Enviamos um link para você.")).toBeInTheDocument();
	});

	it("renders retry button", () => {
		render(
			<AuthEmailSentConfirmation
				description="desc"
				onRetry={vi.fn()}
			/>,
		);
		expect(
			screen.getByRole("button", { name: "Tentar novamente" }),
		).toBeInTheDocument();
	});

	it("calls onRetry when retry button is clicked", async () => {
		const onRetry = vi.fn();
		render(
			<AuthEmailSentConfirmation description="desc" onRetry={onRetry} />,
		);
		await userEvent.click(
			screen.getByRole("button", { name: "Tentar novamente" }),
		);
		expect(onRetry).toHaveBeenCalledOnce();
	});
});
