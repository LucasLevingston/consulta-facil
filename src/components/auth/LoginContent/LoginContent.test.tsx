import { render, screen } from "@testing-library/react";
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

vi.mock("next/link", () => ({
	default: ({
		href,
		children,
	}: {
		href: string;
		children: React.ReactNode;
	}) => <a href={href}>{children}</a>,
}));

vi.mock("sonner", () => ({
	toast: {
		success: vi.fn(),
		error: vi.fn(),
	},
}));

vi.mock("@/env", () => ({
	env: {
		NEXT_PUBLIC_API_URL: "http://api.test",
	},
}));

const mockLogin = vi.hoisted(() => vi.fn());
const mockUseLogin = vi.hoisted(() => vi.fn());

vi.mock("@/components/auth/hooks", () => ({
	useLogin: mockUseLogin,
}));

vi.mock("@/components/forms/auth/LoginForm", () => ({
	default: ({
		onSubmit,
		isPending,
	}: {
		onSubmit: (values: unknown) => void;
		isPending: boolean;
	}) => (
		<form
			onSubmit={(e) => {
				e.preventDefault();
				onSubmit({ email: "test@test.com", password: "password" });
			}}
		>
			<button type="submit" disabled={isPending}>
				{isPending ? "Entrando..." : "Entrar"}
			</button>
		</form>
	),
}));

vi.mock("@/components/forms/auth/SocialAuthButtons", () => ({
	default: ({ onGoogleClick }: { onGoogleClick: () => void }) => (
		<button type="button" onClick={onGoogleClick}>
			Google
		</button>
	),
}));

vi.mock("@/components/auth/AuthMobileLogo", () => ({
	default: () => <div data-testid="mobile-logo">Logo</div>,
}));

import LoginContent from "./LoginContent";

describe("LoginContent", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mockGet.mockReturnValue(null);
	});

	it("renderiza título de boas-vindas", () => {
		mockUseLogin.mockReturnValue({
			mutateAsync: mockLogin,
			isPending: false,
		});

		render(<LoginContent />);
		expect(screen.getByText("Bem-vindo de volta")).toBeInTheDocument();
	});

	it("renderiza descrição de login", () => {
		mockUseLogin.mockReturnValue({
			mutateAsync: mockLogin,
			isPending: false,
		});

		render(<LoginContent />);
		expect(
			screen.getByText("Entre com sua conta para continuar"),
		).toBeInTheDocument();
	});

	it("renderiza botão do Google", () => {
		mockUseLogin.mockReturnValue({
			mutateAsync: mockLogin,
			isPending: false,
		});

		render(<LoginContent />);
		expect(screen.getByText("Google")).toBeInTheDocument();
	});

	it("renderiza formulário de login", () => {
		mockUseLogin.mockReturnValue({
			mutateAsync: mockLogin,
			isPending: false,
		});

		render(<LoginContent />);
		expect(screen.getByRole("button", { name: /Entrar/i })).toBeInTheDocument();
	});

	it("renderiza link para recuperar senha", () => {
		mockUseLogin.mockReturnValue({
			mutateAsync: mockLogin,
			isPending: false,
		});

		render(<LoginContent />);
		const forgotLink = screen.getByRole("link", {
			name: /Esqueceu sua senha/i,
		});
		expect(forgotLink).toHaveAttribute("href", "/auth/forgot-password");
	});

	it("renderiza link para registrar", () => {
		mockUseLogin.mockReturnValue({
			mutateAsync: mockLogin,
			isPending: false,
		});

		render(<LoginContent />);
		const registerLink = screen.getByRole("link", {
			name: /Criar conta grátis/i,
		});
		expect(registerLink).toHaveAttribute("href", "/auth/register");
	});

	it("renderiza divider com texto 'ou continue com e-mail'", () => {
		mockUseLogin.mockReturnValue({
			mutateAsync: mockLogin,
			isPending: false,
		});

		render(<LoginContent />);
		expect(screen.getByText("ou continue com e-mail")).toBeInTheDocument();
	});

	it("renderiza logo mobile", () => {
		mockUseLogin.mockReturnValue({
			mutateAsync: mockLogin,
			isPending: false,
		});

		render(<LoginContent />);
		expect(screen.getByTestId("mobile-logo")).toBeInTheDocument();
	});

	it("renderiza contêiner com classes flex", () => {
		mockUseLogin.mockReturnValue({
			mutateAsync: mockLogin,
			isPending: false,
		});

		const { container } = render(<LoginContent />);
		const mainDiv = container.querySelector(".flex-1");
		expect(mainDiv).toBeInTheDocument();
	});

	it("renderiza seção com max-w-sm", () => {
		mockUseLogin.mockReturnValue({
			mutateAsync: mockLogin,
			isPending: false,
		});

		const { container } = render(<LoginContent />);
		const section = container.querySelector(".max-w-sm");
		expect(section).toBeInTheDocument();
	});
});
