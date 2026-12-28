import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { getPublicPlans } from "@/lib/api/billing/public-plans.api";
import { PublicPlanCards } from "./PublicPlanCards";

vi.mock("@/lib/api/billing/public-plans.api", () => ({
	getPublicPlans: vi.fn(),
}));

function renderCards() {
	const client = new QueryClient({
		defaultOptions: { queries: { retry: false } },
	});
	render(
		<QueryClientProvider client={client}>
			<PublicPlanCards />
		</QueryClientProvider>,
	);
}

describe("PublicPlanCards", () => {
	beforeEach(() => {
		vi.mocked(getPublicPlans).mockReset();
	});

	it("shows the plans and prices sent by the API", async () => {
		vi.mocked(getPublicPlans).mockResolvedValue([
			{ name: "Plano X", tier: "PRO", monthlyPrice: 12.34, features: ["A"] },
		]);
		renderCards();
		expect(await screen.findByText("Plano X")).toBeInTheDocument();
		expect(screen.getByText("12,34")).toBeInTheDocument();
		expect(screen.getByText("Mais popular")).toBeInTheDocument();
	});

	it("shows no price when the API fails", async () => {
		vi.mocked(getPublicPlans).mockRejectedValue(new Error("down"));
		renderCards();
		expect(
			await screen.findByText(/Não foi possível carregar os planos/),
		).toBeInTheDocument();
		expect(screen.queryByText("R$")).not.toBeInTheDocument();
	});
});
