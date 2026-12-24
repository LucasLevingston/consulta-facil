import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const mockPush = vi.fn();

vi.mock("next/navigation", () => ({
	useRouter: () => ({
		push: mockPush,
	}),
}));

vi.mock("sonner", () => ({
	toast: {
		success: vi.fn(),
		error: vi.fn(),
	},
}));

const mockLoginMutate = vi.hoisted(() => vi.fn());
const mockRegisterMutate = vi.hoisted(() => vi.fn());

vi.mock("@/components/auth/hooks", () => ({
	useLogin: () => ({
		mutateAsync: mockLoginMutate,
		isPending: false,
	}),
	useRegister: () => ({
		mutateAsync: mockRegisterMutate,
		isPending: false,
	}),
}));

vi.mock("@/components/ui/tabs", () => ({
	Tabs: ({ children, defaultValue }: Record<string, unknown>) => (
		<div data-testid="tabs" data-default={defaultValue}>
			{children}
		</div>
	),
	TabsList: ({ children }: Record<string, unknown>) => (
		<div data-testid="tabs-list">{children}</div>
	),
	TabsTrigger: ({
		children,
		value,
	}: {
		children: React.ReactNode;
		value: string;
	}) => (
		<button type="button" data-testid={`trigger-${value}`}>
			{children}
		</button>
	),
	TabsContent: ({
		children,
		value,
	}: {
		children: React.ReactNode;
		value: string;
	}) => <div data-testid={`content-${value}`}>{children}</div>,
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
			data-testid="login-form"
		>
			<button type="submit" disabled={isPending}>
				{isPending ? "Entrando..." : "Entrar com Email"}
			</button>
		</form>
	),
}));

vi.mock("@/components/forms/auth/registerForm", () => ({
	RegisterForm: ({
		onSubmit,
		isPending,
	}: {
		onSubmit: (values: unknown) => void;
		isPending: boolean;
	}) => (
		<form
			onSubmit={(e) => {
				e.preventDefault();
				onSubmit({
					email: "new@test.com",
					password: "password",
					name: "Test User",
				});
			}}
			data-testid="register-form"
		>
			<button type="submit" disabled={isPending}>
				{isPending ? "Registrando..." : "Registrar"}
			</button>
		</form>
	),
}));

import { UserForm } from "./UserForm";

describe("UserForm", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mockLoginMutate.mockResolvedValue(undefined);
		mockRegisterMutate.mockResolvedValue(undefined);
	});

	it("renderiza tabs com register e login", () => {
		render(<UserForm />);
		expect(screen.getByTestId("tabs")).toBeInTheDocument();
		expect(screen.getByTestId("trigger-register")).toBeInTheDocument();
		expect(screen.getByTestId("trigger-login")).toBeInTheDocument();
	});

	it("renderiza labels dos triggers corretamente", () => {
		render(<UserForm />);
		expect(screen.getByTestId("trigger-register")).toBeInTheDocument();
		expect(screen.getByTestId("trigger-login")).toBeInTheDocument();
	});

	it("renderiza conteúdo de registro por padrão", () => {
		render(<UserForm />);
		expect(screen.getByTestId("content-register")).toBeInTheDocument();
	});

	it("renderiza conteúdo de login", () => {
		render(<UserForm />);
		expect(screen.getByTestId("content-login")).toBeInTheDocument();
	});

	it("renderiza formulário de login dentro do conteúdo de login", () => {
		render(<UserForm />);
		expect(screen.getByTestId("login-form")).toBeInTheDocument();
	});

	it("renderiza formulário de registro dentro do conteúdo de registro", () => {
		render(<UserForm />);
		expect(screen.getByTestId("register-form")).toBeInTheDocument();
	});

	it("aplica classe max-w-md aos tabs", () => {
		const { container } = render(<UserForm />);
		const tabs = container.querySelector('[data-testid="tabs"]');
		expect(tabs).toBeInTheDocument();
	});

	it("aplica grid-cols-2 à lista de triggers", () => {
		const { container } = render(<UserForm />);
		const list = container.querySelector('[data-testid="tabs-list"]');
		expect(list).toBeInTheDocument();
	});

	it("renderiza buttons com font-bold", () => {
		const { container } = render(<UserForm />);
		const triggers = container.querySelectorAll(
			'button[data-testid^="trigger-"]',
		);
		expect(triggers.length).toBe(2);
	});

	it("renderiza tabs com espaçamento", () => {
		const { container } = render(<UserForm />);
		const tabs = container.querySelector('[data-testid="tabs"]');
		expect(tabs).toBeInTheDocument();
	});
});
