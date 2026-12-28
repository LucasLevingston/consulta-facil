import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/features/billing/repositories/billing-plans.repository", () => ({
	billingPlansRepository: { getActivePlans: vi.fn() },
}));

import { billingPlansRepository } from "@/features/billing/repositories/billing-plans.repository";
import { PublicPlans } from "./PublicPlans";

const getActivePlans = vi.mocked(billingPlansRepository.getActivePlans);

const plan = (slug: string, tier: string, price: number, order: number) => ({
	id: slug,
	slug,
	name: slug,
	description: null,
	tier,
	billingPeriod: "MONTHLY" as const,
	price,
	frequency: 1,
	frequencyType: "months",
	features: ["Agenda online"],
	maxAppointments: null,
	status: "ACTIVE" as const,
	displayOrder: order,
});

function renderPlans(professionalOnly?: boolean) {
	const client = new QueryClient({
		defaultOptions: { queries: { retry: false } },
	});
	return render(
		<QueryClientProvider client={client}>
			<PublicPlans professionalOnly={professionalOnly} />
		</QueryClientProvider>,
	);
}

describe("PublicPlans", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		getActivePlans.mockResolvedValue([
			plan("clinic", "CLINIC", 399.9, 2),
			plan("starter", "STARTER", 79.9, 1),
		]);
	});

	it("shows the prices the API sends, in display order", async () => {
		renderPlans();
		await screen.findByText("79,90");
		expect(screen.getByText("399,90")).toBeInTheDocument();
		expect(screen.getAllByRole("heading").map((h) => h.textContent)).toEqual([
			"starter",
			"clinic",
		]);
	});

	it("can leave the clinic plan out", async () => {
		renderPlans(true);
		await screen.findByText("79,90");
		expect(screen.queryByText("399,90")).toBeNull();
	});

	it("offers a retry when the plans cannot be loaded", async () => {
		getActivePlans.mockRejectedValue(new Error("down"));
		renderPlans();
		expect(
			await screen.findByText("Não foi possível carregar os planos."),
		).toBeInTheDocument();
		expect(
			screen.getByRole("button", { name: "Tentar novamente" }),
		).toBeInTheDocument();
	});

	it("says so when there is no plan on sale", async () => {
		getActivePlans.mockResolvedValue([]);
		renderPlans();
		expect(
			await screen.findByText("Nenhum plano disponível no momento."),
		).toBeInTheDocument();
	});
});
