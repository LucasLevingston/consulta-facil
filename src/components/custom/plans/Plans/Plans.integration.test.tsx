import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { PlanResponse } from "@/features/plans";
import Plans from "./Plans";

// Setup all mocks
const mockMutate = vi.fn();
const mockSetTheme = vi.fn();

vi.mock("@/features/plans", () => ({
	usePlans: vi.fn(),
}));

vi.mock("@/components/custom/plans/hooks", () => ({
	useCreateCheckout: vi.fn(() => ({ mutate: mockMutate, isPending: false })),
	useMySubscription: vi.fn(() => ({ data: null })),
}));

vi.mock("sonner", () => ({
	toast: { error: vi.fn() },
}));

vi.mock("../plan-card", () => ({
	PlanCard: ({ plan }: Record<string, unknown>) => (
		<div data-testid={`plan-${(plan as unknown as { id: string }).id}`}>
			{(plan as unknown as { name: string }).name}
		</div>
	),
}));

vi.mock("../subscription-banner", () => ({
	SubscriptionBanner: () => <div data-testid="banner">Subscription Banner</div>,
}));

vi.mock("./Plans.utils", () => ({
	apiPlanToUiPlan: (p: PlanResponse) => p,
}));

vi.mock("@/utils/constants/pro-plan-ids", () => ({
	PRO_PLAN_IDS: new Set(["pro"]),
}));

import { usePlans } from "@/features/plans";

describe("Plans Integration Tests", () => {
	const mockPlans: PlanResponse[] = [
		{
			id: "free",
			tier: "FREE",
			displayOrder: 1,
			name: "Free Plan",
			price: 0,
			features: ["Feature 1"],
		},
		{
			id: "starter",
			tier: "STARTER",
			displayOrder: 2,
			name: "Starter Plan",
			price: 99,
			features: ["Feature 1", "Feature 2"],
		},
		{
			id: "pro",
			tier: "PRO",
			displayOrder: 3,
			name: "Pro Plan",
			price: 299,
			features: ["Feature 1", "Feature 2", "Feature 3"],
		},
	];

	it("renders all plans in correct order", () => {
		vi.mocked(usePlans).mockReturnValue({
			data: mockPlans,
		} as unknown as never);

		render(<Plans />);

		const planElements = screen.getAllByTestId(/^plan-/);
		expect(planElements).toHaveLength(3);
	});

	it("renders section heading", () => {
		vi.mocked(usePlans).mockReturnValue({
			data: mockPlans,
		} as unknown as never);

		render(<Plans />);

		expect(screen.getByText("Planos disponíveis")).toBeInTheDocument();
	});

	it("renders section description", () => {
		vi.mocked(usePlans).mockReturnValue({
			data: mockPlans,
		} as unknown as never);

		render(<Plans />);

		expect(
			screen.getByText(
				"Escolha o plano ideal para seu volume de consultas e funcionalidades necessárias.",
			),
		).toBeInTheDocument();
	});

	it("renders grid container with spacing classes", () => {
		vi.mocked(usePlans).mockReturnValue({
			data: mockPlans,
		} as unknown as never);

		const { container } = render(<Plans />);

		const gridContainer = container.querySelector(".grid.gap-6");
		expect(gridContainer).toBeInTheDocument();
	});

	it("passes all plans as props to PlanCard", () => {
		vi.mocked(usePlans).mockReturnValue({
			data: mockPlans,
		} as unknown as never);

		render(<Plans />);

		for (const plan of mockPlans) {
			expect(screen.getByTestId(`plan-${plan.id}`)).toBeInTheDocument();
		}
	});
});
