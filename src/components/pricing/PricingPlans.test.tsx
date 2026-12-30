import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { PricingPlans } from "./PricingPlans";

const site = vi.hoisted(() => ({
	CONTACT_EMAIL: undefined as string | undefined,
}));

vi.mock("@/lib/constants/site", () => site);

vi.mock("./PublicPlanCards", () => ({
	PublicPlanCards: () => <div data-testid="public-plan-cards" />,
}));

describe("PricingPlans", () => {
	it("renderiza título, período de testes e os planos da API", () => {
		render(<PricingPlans />);
		expect(screen.getByText(/Planos simples/)).toBeInTheDocument();
		expect(
			screen.getByText(
				"14 dias de teste para profissionais. Sem cartão de crédito.",
			),
		).toBeInTheDocument();
		expect(screen.getByTestId("public-plan-cards")).toBeInTheDocument();
	});

	describe("link de contato", () => {
		beforeEach(() => {
			site.CONTACT_EMAIL = undefined;
		});

		it("não exibe nenhum mailto quando o e-mail de contato não está configurado", () => {
			render(<PricingPlans />);
			expect(screen.queryByText("Fale conosco")).not.toBeInTheDocument();
			expect(screen.queryByText(/Precisa de mais/)).not.toBeInTheDocument();
			expect(document.querySelector('a[href^="mailto:"]')).toBeNull();
		});

		it("exibe o link mailto quando o e-mail de contato está configurado", () => {
			site.CONTACT_EMAIL = "ola@example.org";
			render(<PricingPlans />);
			expect(
				screen.getByRole("link", { name: "Fale conosco" }),
			).toHaveAttribute("href", "mailto:ola@example.org");
		});
	});
});
