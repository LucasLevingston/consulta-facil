import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/link", () => ({
	default: ({
		href,
		children,
	}: {
		href: string;
		children: React.ReactNode;
	}) => <a href={href}>{children}</a>,
}));

vi.mock("@/components/forms/auth/ForgotPasswordForm", () => ({
	default: ({
		onSubmit,
		isPending,
	}: {
		onSubmit: () => void;
		isPending: boolean;
	}) => (
		<form
			onSubmit={(e) => {
				e.preventDefault();
				onSubmit();
			}}
		>
			<input type="email" placeholder="Email" />
			<button type="submit" disabled={isPending}>
				{isPending ? "Enviando..." : "Enviar"}
			</button>
		</form>
	),
}));

vi.mock("../AuthEmailSentConfirmation", () => ({
	default: ({
		description,
		onRetry,
	}: {
		description: React.ReactNode;
		onRetry: () => void;
	}) => (
		<div data-testid="email-sent-confirmation">
			<p>{description}</p>
			<button type="button" onClick={onRetry}>
				Reenviar
			</button>
		</div>
	),
}));

vi.mock("../AuthMobileLogo", () => ({
	default: () => <div data-testid="auth-logo">Logo</div>,
}));

vi.mock("./use-forgot-password-form", () => ({
	useForgotPasswordForm: vi.fn(() => ({
		sentTo: null,
		retry: vi.fn(),
		handleSubmit: vi.fn(),
		isPending: false,
	})),
}));

import ForgotPasswordContent from "./ForgotPasswordContent";
import { useForgotPasswordForm } from "./use-forgot-password-form";

describe("ForgotPasswordContent", () => {
	it("renders auth logo", () => {
		render(<ForgotPasswordContent />);
		expect(screen.getByTestId("auth-logo")).toBeInTheDocument();
	});

	it("renders page title", () => {
		render(<ForgotPasswordContent />);
		expect(screen.getByText("Redefinir senha")).toBeInTheDocument();
	});

	it("renders page description", () => {
		render(<ForgotPasswordContent />);
		expect(
			screen.getByText(
				"Digite seu e-mail e enviaremos as instruções de redefinição.",
			),
		).toBeInTheDocument();
	});

	it("renders forgot password form when not sent", () => {
		render(<ForgotPasswordContent />);
		expect(screen.getByPlaceholderText("Email")).toBeInTheDocument();
		expect(screen.getByRole("button", { name: "Enviar" })).toBeInTheDocument();
	});

	it("renders email sent confirmation when sentTo is set", () => {
		vi.mocked(useForgotPasswordForm).mockReturnValueOnce({
			sentTo: "user@example.com",
			retry: vi.fn(),
			handleSubmit: vi.fn(),
			isPending: false,
		} as never);

		render(<ForgotPasswordContent />);
		expect(screen.getByTestId("email-sent-confirmation")).toBeInTheDocument();
	});

	it("displays email address in confirmation message", () => {
		vi.mocked(useForgotPasswordForm).mockReturnValueOnce({
			sentTo: "user@example.com",
			retry: vi.fn(),
			handleSubmit: vi.fn(),
			isPending: false,
		} as never);

		render(<ForgotPasswordContent />);
		expect(screen.getByText("user@example.com")).toBeInTheDocument();
	});

	it("renders email sent confirmation description", () => {
		vi.mocked(useForgotPasswordForm).mockReturnValueOnce({
			sentTo: "user@example.com",
			retry: vi.fn(),
			handleSubmit: vi.fn(),
			isPending: false,
		} as never);

		render(<ForgotPasswordContent />);
		expect(screen.getByText(/Se existir uma conta com/)).toBeInTheDocument();
		expect(
			screen.getByText(
				/você receberá as instruções de redefinição em instantes/,
			),
		).toBeInTheDocument();
	});

	it("renders back to login link", () => {
		render(<ForgotPasswordContent />);
		const link = screen.getByRole("link");
		expect(link).toHaveAttribute("href", "/auth/login");
	});

	it("renders back to login link text", () => {
		render(<ForgotPasswordContent />);
		expect(screen.getByText("Voltar para o login")).toBeInTheDocument();
	});

	it("displays form in pending state when isPending is true", () => {
		vi.mocked(useForgotPasswordForm).mockReturnValueOnce({
			sentTo: null,
			retry: vi.fn(),
			handleSubmit: vi.fn(),
			isPending: true,
		} as never);

		render(<ForgotPasswordContent />);
		expect(
			screen.getByRole("button", { name: "Enviando..." }),
		).toBeInTheDocument();
	});

	it("does not render form when email was sent", () => {
		vi.mocked(useForgotPasswordForm).mockReturnValueOnce({
			sentTo: "user@example.com",
			retry: vi.fn(),
			handleSubmit: vi.fn(),
			isPending: false,
		} as never);

		render(<ForgotPasswordContent />);
		expect(screen.queryByPlaceholderText("Email")).not.toBeInTheDocument();
		expect(
			screen.queryByText("Digite seu e-mail e enviaremos"),
		).not.toBeInTheDocument();
	});
});
