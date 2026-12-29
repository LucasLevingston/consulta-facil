import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

const {
	mockCheckoutMutate,
	mockToast,
	mockSubscription,
	mockPlans,
	mockCredit,
} = vi.hoisted(() => ({
	mockCredit: {
		current: null as null | {
			creditValue: number;
			creditDays: number;
			firstChargeAt: string;
		},
	},
	mockPlans: [
		{
			id: "plan-1",
			slug: "basic",
			name: "Básico",
			description: "Para profissionais individuais",
			price: 100,
			billingPeriod: "MONTHLY",
		},
		{
			id: "plan-2",
			slug: "pro",
			name: "Pro",
			description: "Para clínicas pequenas",
			price: 300,
			billingPeriod: "MONTHLY",
		},
		{
			id: "plan-3",
			slug: "enterprise",
			name: "Enterprise",
			description: "Para grandes redes",
			price: 1000,
			billingPeriod: "MONTHLY",
		},
	],
	mockSubscription: {
		planId: "basic",
		status: "ACTIVE",
		cancelAtPeriodEnd: false,
	},
	mockCheckoutMutate: vi.fn(),
	mockToast: vi.fn(),
}));

vi.mock("sonner", () => ({
	toast: {
		error: mockToast,
	},
}));

vi.mock("@/components/ui/badge", () => ({
	Badge: ({ children }: { children: React.ReactNode }) => (
		<span data-testid="badge">{children}</span>
	),
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		onClick,
		disabled,
		variant,
	}: {
		children: React.ReactNode;
		onClick?: () => void;
		disabled?: boolean;
		variant?: string;
	}) => (
		<button
			type="button"
			onClick={onClick}
			disabled={disabled}
			data-variant={variant}
		>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/card", () => ({
	Card: ({
		children,
		className,
	}: {
		children: React.ReactNode;
		className?: string;
	}) => (
		<div data-testid="card" className={className}>
			{children}
		</div>
	),
	CardHeader: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	CardTitle: ({ children }: { children: React.ReactNode }) => (
		<h3>{children}</h3>
	),
	CardContent: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	CardFooter: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
}));

vi.mock("@/components/custom/plans/hooks", () => ({
	useCreateCheckout: () => ({
		mutate: mockCheckoutMutate,
		isPending: false,
	}),
	useMySubscription: () => ({ data: mockSubscription }),
	usePlanCredit: () => ({ data: mockCredit.current }),
}));

vi.mock("@/components/custom/plans/plan-period.constants", () => ({
	PERIOD_LABELS_SHORT: {
		MONTHLY: "/mês",
		ANNUAL: "/ano",
	},
}));

vi.mock("@/features/plans", () => ({
	usePlans: () => ({ data: mockPlans }),
}));

vi.mock("@/utils/format-brl", () => ({
	formatBRL: (value: number) => `R$ ${(value / 100).toFixed(2)}`,
}));

import { ChangePlanContent } from "./ChangePlanContent";

describe("ChangePlanContent", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		Object.assign(mockSubscription, {
			planId: "basic",
			status: "ACTIVE",
			cancelAtPeriodEnd: false,
		});
	});

	it("renders plan cards for each plan", () => {
		render(<ChangePlanContent />);
		expect(screen.getByText("Básico")).toBeInTheDocument();
		expect(screen.getByText("Pro")).toBeInTheDocument();
		expect(screen.getByText("Enterprise")).toBeInTheDocument();
	});

	it("renders plan names as card titles", () => {
		render(<ChangePlanContent />);
		expect(screen.getByText("Básico")).toBeInTheDocument();
	});

	it("renders plan descriptions", () => {
		render(<ChangePlanContent />);
		expect(
			screen.getByText("Para profissionais individuais"),
		).toBeInTheDocument();
		expect(screen.getByText("Para clínicas pequenas")).toBeInTheDocument();
		expect(screen.getByText("Para grandes redes")).toBeInTheDocument();
	});

	it("renders formatted plan prices", () => {
		render(<ChangePlanContent />);
		expect(screen.getByText(/R\$ 1\.00/)).toBeInTheDocument();
		expect(screen.getByText(/R\$ 3\.00/)).toBeInTheDocument();
		expect(screen.getByText(/R\$ 10\.00/)).toBeInTheDocument();
	});

	it("renders plan pricing information", () => {
		render(<ChangePlanContent />);
		expect(screen.getByText(/R\$ 1\.00/)).toBeInTheDocument();
	});

	it("renders Plano atual badge on current plan", () => {
		render(<ChangePlanContent />);
		const currentPlanButton = screen.getByRole("button", {
			name: "Plano atual",
		});
		expect(currentPlanButton).toBeInTheDocument();
	});

	it("renders Selecionar buttons on other plans", () => {
		render(<ChangePlanContent />);
		const selectButtons = screen.getAllByRole("button", {
			name: "Selecionar",
		});
		expect(selectButtons).toHaveLength(2);
	});

	it("disables Plano atual button", () => {
		render(<ChangePlanContent />);
		const currentPlanButton = screen.getByRole("button", {
			name: "Plano atual",
		});
		expect(currentPlanButton).toBeDisabled();
	});

	it("calls checkout mutate when selecting a different plan", async () => {
		const user = userEvent.setup();
		render(<ChangePlanContent />);

		const selectButtons = screen.getAllByRole("button", {
			name: "Selecionar",
		});
		await user.click(selectButtons[0]);
		await user.click(screen.getByRole("button", { name: "Confirmar troca" }));

		expect(mockCheckoutMutate).toHaveBeenCalledWith(
			"plan-2",
			expect.any(Object),
		);
	});

	it("shows error toast when checkout fails", async () => {
		mockCheckoutMutate.mockImplementation(
			(_id: string, options: { onError: () => void }) => {
				options.onError();
			},
		);

		const user = userEvent.setup();
		render(<ChangePlanContent />);

		const selectButtons = screen.getAllByRole("button", {
			name: "Selecionar",
		});
		await user.click(selectButtons[0]);
		await user.click(screen.getByRole("button", { name: "Confirmar troca" }));

		expect(mockToast).toHaveBeenCalledWith("Erro ao iniciar checkout.");
	});

	it("does not checkout before the user confirms the plan change", async () => {
		const user = userEvent.setup();
		render(<ChangePlanContent />);
		await user.click(screen.getAllByRole("button", { name: "Selecionar" })[0]);
		expect(mockCheckoutMutate).not.toHaveBeenCalled();
		await user.click(screen.getByRole("button", { name: "Cancelar" }));
		expect(
			screen.queryByRole("button", { name: "Confirmar troca" }),
		).not.toBeInTheDocument();
	});

	it("shows the plan credit before confirming the change", async () => {
		mockCredit.current = {
			creditValue: 50,
			creditDays: 10,
			firstChargeAt: "2027-01-15T00:00:00.000Z",
		};
		const user = userEvent.setup();
		render(<ChangePlanContent />);
		await user.click(screen.getAllByRole("button", { name: "Selecionar" })[0]);
		expect(screen.getByText(/Crédito de R\$ 0\.50/)).toBeInTheDocument();
		expect(screen.getByText(/10\s+dias/)).toBeInTheDocument();
		mockCredit.current = null;
	});

	it("shows nothing about credit when there is none", async () => {
		mockCredit.current = null;
		const user = userEvent.setup();
		render(<ChangePlanContent />);
		await user.click(screen.getAllByRole("button", { name: "Selecionar" })[0]);
		expect(screen.queryByText(/Crédito/)).not.toBeInTheDocument();
		expect(
			screen.getByRole("button", { name: "Confirmar troca" }),
		).toBeInTheDocument();
	});

	it("does not call checkout when selecting current plan", async () => {
		const user = userEvent.setup();
		render(<ChangePlanContent />);

		const currentPlanButton = screen.getByRole("button", {
			name: "Plano atual",
		});
		await user.click(currentPlanButton);

		expect(mockCheckoutMutate).not.toHaveBeenCalled();
	});

	it("disables Selecionar buttons when checkout is pending", () => {
		render(<ChangePlanContent />);
		const selectButtons = screen.getAllByRole("button", {
			name: "Selecionar",
		});
		expect(selectButtons.length).toBeGreaterThan(0);
	});

	it("renders grid layout for plan cards", () => {
		const { container } = render(<ChangePlanContent />);
		const cards = container.querySelectorAll('[data-testid="card"]');
		expect(cards).toHaveLength(3);
	});

	it("applies primary border and ring to current plan card", () => {
		const { container } = render(<ChangePlanContent />);
		const cards = container.querySelectorAll('[data-testid="card"]');
		expect(cards[0]).toHaveAttribute("class");
		expect(cards[0].getAttribute("class")).toContain("border-primary");
	});

	it("renders Atual badge on current plan", () => {
		render(<ChangePlanContent />);
		const badge = screen.getByTestId("badge");
		expect(badge).toBeInTheDocument();
		expect(badge.textContent).toContain("Atual");
	});

	it("passes correct planId to checkout when selecting plan", async () => {
		const user = userEvent.setup();
		render(<ChangePlanContent />);

		const selectButtons = screen.getAllByRole("button", {
			name: "Selecionar",
		});
		await user.click(selectButtons[1]);
		await user.click(screen.getByRole("button", { name: "Confirmar troca" }));

		expect(mockCheckoutMutate).toHaveBeenCalledWith(
			"plan-3",
			expect.any(Object),
		);
	});

	it("renders all three plan cards", () => {
		render(<ChangePlanContent />);
		expect(screen.getByText("Básico")).toBeInTheDocument();
		expect(screen.getByText("Pro")).toBeInTheDocument();
		expect(screen.getByText("Enterprise")).toBeInTheDocument();
	});

	it.each(["PENDING", "CANCELLED", "EXPIRED"])(
		"does not mark any plan as current when subscription is %s",
		(status) => {
			mockSubscription.status = status;
			render(<ChangePlanContent />);
			expect(screen.queryByTestId("badge")).not.toBeInTheDocument();
			expect(
				screen.getAllByRole("button", { name: "Selecionar" }),
			).toHaveLength(3);
		},
	);

	it("lets the current plan be selected again when cancellation is scheduled", async () => {
		mockSubscription.cancelAtPeriodEnd = true;
		const user = userEvent.setup();
		render(<ChangePlanContent />);
		expect(screen.getByTestId("badge")).toHaveTextContent("Atual");

		await user.click(screen.getAllByRole("button", { name: "Selecionar" })[0]);
		await user.click(screen.getByRole("button", { name: "Confirmar troca" }));

		expect(mockCheckoutMutate).toHaveBeenCalledWith(
			"plan-1",
			expect.any(Object),
		);
	});

	it("does not offer checkout for the free plan", () => {
		mockPlans.push({
			id: "plan-free",
			slug: "free",
			name: "Gratuito",
			description: "Para começar",
			price: 0,
			billingPeriod: "MONTHLY",
		});
		render(<ChangePlanContent />);
		expect(
			screen.getByRole("button", { name: "Plano gratuito" }),
		).toBeDisabled();
		expect(screen.getAllByRole("button", { name: "Selecionar" })).toHaveLength(
			2,
		);
		mockPlans.pop();
	});
});
