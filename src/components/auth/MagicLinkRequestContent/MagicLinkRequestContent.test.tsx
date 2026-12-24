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

vi.mock("@/components/forms/auth/MagicLinkRequestForm", () => ({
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

vi.mock("./use-magic-link-request-form", () => ({
	useMagicLinkRequestForm: vi.fn(() => ({
		sentTo: null,
		retry: vi.fn(),
		handleSubmit: vi.fn(),
		isPending: false,
	})),
}));

import MagicLinkRequestContent from "./MagicLinkRequestContent";
import { useMagicLinkRequestForm } from "./use-magic-link-request-form";

describe("MagicLinkRequestContent", () => {
	it("renders auth logo", () => {
		render(<MagicLinkRequestContent />);
		expect(screen.getByTestId("auth-logo")).toBeInTheDocument();
	});

	it("renders page title", () => {
		render(<MagicLinkRequestContent />);
		expect(screen.getByText("Link de acesso")).toBeInTheDocument();
	});

	it("renders page description", () => {
		render(<MagicLinkRequestContent />);
		expect(
			screen.getByText(
				"Digite seu e-mail e enviaremos um link para entrar sem senha.",
			),
		).toBeInTheDocument();
	});

	it("renders magic link request form when not sent", () => {
		render(<MagicLinkRequestContent />);
		expect(screen.getByPlaceholderText("Email")).toBeInTheDocument();
		expect(screen.getByRole("button", { name: "Enviar" })).toBeInTheDocument();
	});

	it("renders email sent confirmation when sentTo is set", () => {
		vi.mocked(useMagicLinkRequestForm).mockReturnValueOnce({
			sentTo: "user@example.com",
			retry: vi.fn(),
			handleSubmit: vi.fn(),
			isPending: false,
		} as never);

		render(<MagicLinkRequestContent />);
		expect(screen.getByTestId("email-sent-confirmation")).toBeInTheDocument();
	});

	it("displays email address in confirmation message", () => {
		vi.mocked(useMagicLinkRequestForm).mockReturnValueOnce({
			sentTo: "user@example.com",
			retry: vi.fn(),
			handleSubmit: vi.fn(),
			isPending: false,
		} as never);

		render(<MagicLinkRequestContent />);
		expect(screen.getByText("user@example.com")).toBeInTheDocument();
	});

	it("renders link expiration message in confirmation", () => {
		vi.mocked(useMagicLinkRequestForm).mockReturnValueOnce({
			sentTo: "user@example.com",
			retry: vi.fn(),
			handleSubmit: vi.fn(),
			isPending: false,
		} as never);

		render(<MagicLinkRequestContent />);
		expect(screen.getByText(/15 minutos/)).toBeInTheDocument();
	});

	it("renders back to login link", () => {
		render(<MagicLinkRequestContent />);
		const link = screen.getByRole("link");
		expect(link).toHaveAttribute("href", "/auth/login");
	});

	it("renders link text", () => {
		render(<MagicLinkRequestContent />);
		expect(screen.getByText("Voltar para o login")).toBeInTheDocument();
	});

	it("displays form in pending state when isPending is true", () => {
		vi.mocked(useMagicLinkRequestForm).mockReturnValueOnce({
			sentTo: null,
			retry: vi.fn(),
			handleSubmit: vi.fn(),
			isPending: true,
		} as never);

		render(<MagicLinkRequestContent />);
		expect(
			screen.getByRole("button", { name: "Enviando..." }),
		).toBeInTheDocument();
	});

	it("does not render form when email was sent", () => {
		vi.mocked(useMagicLinkRequestForm).mockReturnValueOnce({
			sentTo: "user@example.com",
			retry: vi.fn(),
			handleSubmit: vi.fn(),
			isPending: false,
		} as never);

		render(<MagicLinkRequestContent />);
		expect(screen.queryByPlaceholderText("Email")).not.toBeInTheDocument();
		expect(screen.queryByText("Digite seu e-mail")).not.toBeInTheDocument();
	});
});
