import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const mockUseRouter = vi.hoisted(() => vi.fn());
const mockUseRegister = vi.hoisted(() => vi.fn());
const mockUseLogin = vi.hoisted(() => vi.fn());

vi.mock("next/navigation", () => ({
	useRouter: mockUseRouter,
}));

vi.mock("sonner", () => ({
	toast: {
		success: vi.fn(),
		error: vi.fn(),
	},
}));

vi.mock("@/components/auth/hooks", () => ({
	useRegister: mockUseRegister,
	useLogin: mockUseLogin,
}));

vi.mock("@/components/auth/AuthMobileLogo", () => ({
	default: () => <div data-testid="mobile-logo">Logo</div>,
}));

vi.mock("@/components/forms/auth/registerForm", () => ({
	RegisterForm: ({ onSubmit }: { onSubmit: (data: unknown) => void }) => (
		<form
			data-testid="register-form"
			onSubmit={(e) => {
				e.preventDefault();
				onSubmit({
					email: "test@example.com",
					password: "password123",
				});
			}}
		>
			<button type="button">Submit</button>
		</form>
	),
}));

import { RegisterView } from "./register-view";

describe("RegisterView", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mockUseRouter.mockReturnValue({ push: vi.fn() });
		mockUseRegister.mockReturnValue({
			mutateAsync: vi.fn(),
			isPending: false,
		});
		mockUseLogin.mockReturnValue({
			mutateAsync: vi.fn(),
			isPending: false,
		});
	});

	it("renders mobile logo", () => {
		render(<RegisterView />);
		expect(screen.getByTestId("mobile-logo")).toBeInTheDocument();
	});

	it("renders page heading", () => {
		render(<RegisterView />);
		expect(
			screen.getByRole("heading", { name: /Criar conta/i }),
		).toBeInTheDocument();
	});

	it("renders subtitle text", () => {
		render(<RegisterView />);
		expect(screen.getByText(/Comece gratuitamente/i)).toBeInTheDocument();
	});

	it("renders register form component", () => {
		render(<RegisterView />);
		expect(screen.getByTestId("register-form")).toBeInTheDocument();
	});

	it("renders flex container with proper layout classes", () => {
		const { container } = render(<RegisterView />);
		const outer = container.querySelector(".flex");
		expect(outer?.className).toMatch(/flex-1/);
		expect(outer?.className).toMatch(/flex-col/);
	});

	it("renders content wrapper with max-width", () => {
		const { container } = render(<RegisterView />);
		const wrapper = container.querySelector(".max-w-sm");
		expect(wrapper).toBeInTheDocument();
	});

	it("renders proper padding classes", () => {
		const { container } = render(<RegisterView />);
		const outer = container.querySelector(".flex");
		expect(outer?.className).toMatch(/px-6/);
		expect(outer?.className).toMatch(/py-12/);
	});
});
