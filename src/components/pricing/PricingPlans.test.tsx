import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("./pricing.data", () => ({
	professionalPlans: [
		{
			tier: "BASIC",
			name: "Básico",
			monthlyPrice: 99,
			yearlyPrice: 990,
			features: ["Perfil", "Agendamentos"],
		},
		{
			tier: "PRO",
			name: "Pro",
			monthlyPrice: 199,
			yearlyPrice: 1990,
			features: ["Perfil", "Agendamentos", "Gestão"],
		},
	],
}));

vi.mock("./PricingCard", () => ({
	PricingCard: ({
		name,
		monthlyPrice,
		isAnnual,
	}: {
		name: string;
		monthlyPrice: number;
		isAnnual: boolean;
	}) => (
		<div data-testid={`pricing-card-${name}`}>
			{name} - R$ {isAnnual ? (monthlyPrice * 10).toFixed(2) : monthlyPrice}
		</div>
	),
}));

vi.mock("@/lib/utils/cn", () => ({
	cn: (...classes: unknown[]) => {
		return classes.filter(Boolean).join(" ");
	},
}));

import { PricingPlans } from "./PricingPlans";

describe("PricingPlans", () => {
	it("renderiza título da seção", () => {
		render(<PricingPlans />);
		expect(screen.getByText(/Planos simples/)).toBeInTheDocument();
		expect(screen.getByText(/preços honestos/)).toBeInTheDocument();
	});

	it("renderiza descrição com período de testes", () => {
		render(<PricingPlans />);
		expect(
			screen.getByText(
				"7 dias de teste grátis em qualquer plano. Sem cartão de crédito.",
			),
		).toBeInTheDocument();
	});

	it("renderiza botão Mensal e Anual", () => {
		render(<PricingPlans />);
		expect(screen.getByRole("button", { name: /Mensal/ })).toBeInTheDocument();
		expect(screen.getByRole("button", { name: /Anual/ })).toBeInTheDocument();
	});

	it("botão Mensal começa selecionado", () => {
		render(<PricingPlans />);
		const monthButton = screen.getByRole("button", { name: /Mensal/ });
		expect(monthButton.className).toContain("bg-background");
	});

	it("renderiza cards de preços", () => {
		render(<PricingPlans />);
		expect(screen.getByTestId("pricing-card-Básico")).toBeInTheDocument();
		expect(screen.getByTestId("pricing-card-Pro")).toBeInTheDocument();
	});

	it("alterna entre preços mensais e anuais ao clicar nos botões", async () => {
		render(<PricingPlans />);
		const annualButton = screen.getByRole("button", { name: /Anual/ });
		await userEvent.click(annualButton);
		expect(annualButton.className).toContain("bg-background");
	});
});
