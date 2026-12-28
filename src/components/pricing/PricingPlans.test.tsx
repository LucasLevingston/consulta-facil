import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("./PublicPlans", () => ({
	PublicPlans: () => <div data-testid="public-plans" />,
}));

import { PricingPlans } from "./PricingPlans";

describe("PricingPlans", () => {
	it("renderiza título, período de teste e os planos", () => {
		render(<PricingPlans />);
		expect(screen.getByText(/Planos simples/)).toBeInTheDocument();
		expect(
			screen.getByText(
				"7 dias de teste grátis em qualquer plano. Sem cartão de crédito.",
			),
		).toBeInTheDocument();
		expect(screen.getByTestId("public-plans")).toBeInTheDocument();
	});

	it("não anuncia cobrança anual, que a API não oferece", () => {
		render(<PricingPlans />);
		expect(screen.queryByRole("button", { name: /Anual/ })).toBeNull();
	});
});
