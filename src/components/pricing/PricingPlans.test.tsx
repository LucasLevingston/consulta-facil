import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { PricingPlans } from "./PricingPlans";

vi.mock("./PublicPlanCards", () => ({
	PublicPlanCards: () => <div data-testid="public-plan-cards" />,
}));

describe("PricingPlans", () => {
	it("renderiza título, período de testes e os planos da API", () => {
		render(<PricingPlans />);
		expect(screen.getByText(/Planos simples/)).toBeInTheDocument();
		expect(
			screen.getByText(
				"7 dias de teste grátis em qualquer plano. Sem cartão de crédito.",
			),
		).toBeInTheDocument();
		expect(screen.getByTestId("public-plan-cards")).toBeInTheDocument();
	});
});
