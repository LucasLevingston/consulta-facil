import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

const mockPush = vi.fn();
const mockGet = vi.fn();

vi.mock("next/navigation", () => ({
	useRouter: () => ({
		push: mockPush,
	}),
	useSearchParams: () => ({
		get: mockGet,
	}),
}));

vi.mock("sonner", () => ({
	toast: {
		success: vi.fn(),
		error: vi.fn(),
	},
}));

const mockResetPasswordMutate = vi.hoisted(() => vi.fn());
const mockUseResetPassword = vi.hoisted(() => vi.fn());

vi.mock("./use-reset-password", () => ({
	useResetPassword: mockUseResetPassword,
}));

vi.mock("./ResetPasswordInvalidLink", () => ({
	ResetPasswordInvalidLink: () => (
		<div data-testid="invalid-link">Invalid Link</div>
	),
}));

vi.mock("./ResetPasswordMobileLogo", () => ({
	ResetPasswordMobileLogo: () => (
		<div data-testid="mobile-logo">Mobile Logo</div>
	),
}));

vi.mock("./ResetPasswordSuccessView", () => ({
	ResetPasswordSuccessView: ({ onGoToLogin }: { onGoToLogin: () => void }) => (
		<button type="button" onClick={onGoToLogin} data-testid="go-to-login">
			Go to Login
		</button>
	),
}));

vi.mock("@/components/forms/auth/ResetPasswordForm", () => ({
	default: ({
		onSubmit,
		isPending,
	}: {
		onSubmit: (password: string) => void;
		isPending: boolean;
	}) => (
		<form
			onSubmit={(e) => {
				e.preventDefault();
				onSubmit("newPassword123");
			}}
			data-testid="reset-form"
		>
			<button type="submit" disabled={isPending}>
				{isPending ? "Salvando..." : "Redefinir"}
			</button>
		</form>
	),
}));

import { ResetPasswordContent } from "./ResetPasswordContent";

describe("ResetPasswordContent", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mockGet.mockReturnValue("valid-token-123");
		mockUseResetPassword.mockReturnValue({
			mutateAsync: mockResetPasswordMutate,
			isPending: false,
		});
	});

	it("renderiza ResetPasswordInvalidLink quando não há token", () => {
		mockGet.mockReturnValue(null);
		render(<ResetPasswordContent />);
		expect(screen.getByTestId("invalid-link")).toBeInTheDocument();
	});

	it("renderiza título de criação de nova senha", () => {
		render(<ResetPasswordContent />);
		expect(screen.getByText("Criar nova senha")).toBeInTheDocument();
	});

	it("renderiza descrição de redefinição de senha", () => {
		render(<ResetPasswordContent />);
		expect(
			screen.getByText("Digite e confirme sua nova senha."),
		).toBeInTheDocument();
	});

	it("renderiza formulário de redefinição de senha", () => {
		render(<ResetPasswordContent />);
		expect(screen.getByTestId("reset-form")).toBeInTheDocument();
	});

	it("renderiza logo mobile", () => {
		render(<ResetPasswordContent />);
		expect(screen.getByTestId("mobile-logo")).toBeInTheDocument();
	});

	it("renderiza link para voltar ao login", () => {
		render(<ResetPasswordContent />);
		const backLink = screen.getByRole("link", {
			name: /Voltar para o login/i,
		});
		expect(backLink).toHaveAttribute("href", "/auth/login");
	});

	it("renderiza SVG de seta no link de voltar", () => {
		const { container } = render(<ResetPasswordContent />);
		const svgs = container.querySelectorAll("svg");
		expect(svgs.length).toBeGreaterThan(0);
	});

	it("renderiza contêiner principal com className flex", () => {
		const { container } = render(<ResetPasswordContent />);
		const main = container.firstChild;
		expect(main).toHaveClass("flex");
	});

	it("renderiza contêiner com max-w-sm", () => {
		const { container } = render(<ResetPasswordContent />);
		const section = container.querySelector(".max-w-sm");
		expect(section).toBeInTheDocument();
	});

	it("renderiza ResetPasswordSuccessView após sucesso", async () => {
		mockResetPasswordMutate.mockResolvedValue(undefined);

		render(<ResetPasswordContent />);

		await userEvent.click(screen.getByRole("button", { name: /Redefinir/i }));

		expect(screen.getByTestId("go-to-login")).toBeInTheDocument();
	});

	it("chama token do searchParams", () => {
		render(<ResetPasswordContent />);
		expect(mockGet).toHaveBeenCalledWith("token");
	});

	it("passa token e nova senha para resetPassword", async () => {
		mockResetPasswordMutate.mockResolvedValue(undefined);

		render(<ResetPasswordContent />);

		await userEvent.click(screen.getByRole("button", { name: /Redefinir/i }));

		expect(mockResetPasswordMutate).toHaveBeenCalledWith({
			token: "valid-token-123",
			newPassword: "newPassword123",
		});
	});
});
