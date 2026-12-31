import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { toast } from "sonner";
import { describe, expect, it, vi } from "vitest";

const mockUseRouter = vi.hoisted(() => vi.fn());
const mockUseRegister = vi.hoisted(() => vi.fn());
const mockUseLogin = vi.hoisted(() => vi.fn());
const mockSearchGet = vi.hoisted(() => vi.fn());
const mockClaim = vi.hoisted(() => vi.fn());

vi.mock("next/navigation", () => ({
	useRouter: mockUseRouter,
	useSearchParams: () => ({ get: mockSearchGet }),
}));

vi.mock("@/lib/utils/claim-pending-referral", () => ({
	claimPendingReferral: mockClaim,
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

import { REGISTERED_LOGIN_FAILED_MESSAGE } from "@/constants/login-messages";
import { RegisterView } from "./register-view";

describe("RegisterView", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		localStorage.clear();
		mockSearchGet.mockReturnValue(null);
		mockClaim.mockResolvedValue(undefined);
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

	it("stores the ref code from the URL for later registration", () => {
		mockSearchGet.mockImplementation((key: string) =>
			key === "ref" ? "ABC123" : null,
		);
		render(<RegisterView />);
		expect(localStorage.getItem("pendingReferralCode")).toBe("ABC123");
	});

	it("does not store anything when there is no ref in the URL", () => {
		render(<RegisterView />);
		expect(localStorage.getItem("pendingReferralCode")).toBeNull();
	});

	it("claims the pending referral after a successful signup", async () => {
		const push = vi.fn();
		mockUseRouter.mockReturnValue({ push });
		mockUseRegister.mockReturnValue({
			mutateAsync: vi.fn().mockResolvedValue({}),
			isPending: false,
		});
		mockUseLogin.mockReturnValue({
			mutateAsync: vi.fn().mockResolvedValue({}),
			isPending: false,
		});
		render(<RegisterView />);
		fireEvent.submit(screen.getByTestId("register-form"));
		await waitFor(() =>
			expect(push).toHaveBeenCalledWith("/auth/complete-profile"),
		);
		expect(mockClaim).toHaveBeenCalledTimes(1);
	});

	it("reports a login failure after a successful registration as such", async () => {
		const push = vi.fn();
		mockUseRouter.mockReturnValue({ push });
		mockUseRegister.mockReturnValue({
			mutateAsync: vi.fn().mockResolvedValue({}),
			isPending: false,
		});
		mockUseLogin.mockReturnValue({
			mutateAsync: vi.fn().mockRejectedValue({
				response: { data: { message: "Credenciais inválidas" } },
			}),
			isPending: false,
		});
		render(<RegisterView />);
		fireEvent.submit(screen.getByTestId("register-form"));
		await waitFor(() => expect(push).toHaveBeenCalledWith("/auth/login"));
		expect(toast.error).toHaveBeenCalledWith(REGISTERED_LOGIN_FAILED_MESSAGE);
		expect(toast.error).not.toHaveBeenCalledWith("Credenciais inválidas");
		expect(toast.error).not.toHaveBeenCalledWith(
			"Erro ao criar conta. Tente novamente.",
		);
		expect(mockClaim).not.toHaveBeenCalled();
	});

	it("shows the pt-BR fallback when registration itself fails", async () => {
		const push = vi.fn();
		const login = vi.fn();
		mockUseRouter.mockReturnValue({ push });
		mockUseRegister.mockReturnValue({
			mutateAsync: vi.fn().mockRejectedValue({
				response: { data: { message: "User with email 'x' already exists" } },
			}),
			isPending: false,
		});
		mockUseLogin.mockReturnValue({ mutateAsync: login, isPending: false });
		render(<RegisterView />);
		fireEvent.submit(screen.getByTestId("register-form"));
		await waitFor(() =>
			expect(toast.error).toHaveBeenCalledWith(
				"Erro ao criar conta. Tente novamente.",
			),
		);
		expect(toast.error).not.toHaveBeenCalledWith(
			"User with email 'x' already exists",
		);
		expect(login).not.toHaveBeenCalled();
		expect(push).not.toHaveBeenCalled();
	});
});
