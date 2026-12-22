import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/api/billing/plans.api", () => ({
	plansApi: {
		getActive: vi.fn(),
		adminListAll: vi.fn(),
		adminCreate: vi.fn(),
		adminDeactivate: vi.fn(),
	},
}));

import { plansApi } from "@/lib/api/billing/plans.api";
import { billingPlansRepository } from "./billing-plans.repository";

const mockGetActive = vi.mocked(plansApi.getActive);
const mockAdminListAll = vi.mocked(plansApi.adminListAll);
const mockAdminCreate = vi.mocked(plansApi.adminCreate);
const mockAdminDeactivate = vi.mocked(plansApi.adminDeactivate);

const mockPlan = {
	id: "plan-1",
	name: "Plan Pro",
	description: "Professional plan",
	price: 29.99,
	active: true,
};

describe("billingPlansRepository", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	describe("getActivePlans", () => {
		it("retorna lista de planos ativos", async () => {
			const plans = [mockPlan];
			mockGetActive.mockResolvedValueOnce(plans);

			const result = await billingPlansRepository.getActivePlans();

			expect(mockGetActive).toHaveBeenCalledTimes(1);
			expect(result).toEqual(plans);
		});

		it("retorna array vazio quando não há planos", async () => {
			mockGetActive.mockResolvedValueOnce([]);

			const result = await billingPlansRepository.getActivePlans();

			expect(result).toEqual([]);
		});

		it("propagates erro do plansApi.getActive", async () => {
			const error = new Error("API Error");
			mockGetActive.mockRejectedValueOnce(error);

			await expect(billingPlansRepository.getActivePlans()).rejects.toThrow(
				"API Error",
			);
		});

		it("retorna múltiplos planos", async () => {
			const plans = [
				mockPlan,
				{ ...mockPlan, id: "plan-2", name: "Plan Basic" },
				{ ...mockPlan, id: "plan-3", name: "Plan Enterprise" },
			];
			mockGetActive.mockResolvedValueOnce(plans);

			const result = await billingPlansRepository.getActivePlans();

			expect(result).toHaveLength(3);
			expect(result[0].id).toBe("plan-1");
			expect(result[1].id).toBe("plan-2");
			expect(result[2].id).toBe("plan-3");
		});
	});

	describe("adminListPlans", () => {
		it("retorna lista completa de planos para admin", async () => {
			const plans = [mockPlan, { ...mockPlan, id: "plan-2", active: false }];
			mockAdminListAll.mockResolvedValueOnce(plans);

			const result = await billingPlansRepository.adminListPlans();

			expect(mockAdminListAll).toHaveBeenCalledTimes(1);
			expect(result).toEqual(plans);
		});

		it("inclui planos inativos", async () => {
			const inactivePlan = { ...mockPlan, id: "plan-2", active: false };
			mockAdminListAll.mockResolvedValueOnce([mockPlan, inactivePlan]);

			const result = await billingPlansRepository.adminListPlans();

			expect(result).toHaveLength(2);
			expect(result.some((p) => !p.active)).toBe(true);
		});

		it("propagates erro do plansApi.adminListAll", async () => {
			const error = new Error("Unauthorized");
			mockAdminListAll.mockRejectedValueOnce(error);

			await expect(billingPlansRepository.adminListPlans()).rejects.toThrow(
				"Unauthorized",
			);
		});
	});

	describe("adminCreatePlan", () => {
		it("cria um novo plano com os dados fornecidos", async () => {
			const createData = {
				name: "New Plan",
				description: "New plan description",
				price: 49.99,
			};
			const createdPlan = { ...mockPlan, ...createData, id: "plan-new" };
			mockAdminCreate.mockResolvedValueOnce(createdPlan);

			const result = await billingPlansRepository.adminCreatePlan(createData);

			expect(mockAdminCreate).toHaveBeenCalledWith(createData);
			expect(result).toEqual(createdPlan);
			expect(result.name).toBe("New Plan");
		});

		it("propagates erro do plansApi.adminCreate", async () => {
			const createData = {
				name: "New Plan",
				description: "New plan description",
				price: 49.99,
			};
			const error = new Error("Validation Failed");
			mockAdminCreate.mockRejectedValueOnce(error);

			await expect(
				billingPlansRepository.adminCreatePlan(createData),
			).rejects.toThrow("Validation Failed");
		});

		it("retorna o plano criado com id", async () => {
			const createData = {
				name: "Premium",
				description: "Premium subscription",
				price: 99.99,
			};
			const createdPlan = {
				id: "plan-premium",
				...createData,
				active: true,
			};
			mockAdminCreate.mockResolvedValueOnce(createdPlan);

			const result = await billingPlansRepository.adminCreatePlan(createData);

			expect(result.id).toBeDefined();
			expect(result.active).toBe(true);
		});
	});

	describe("adminDeactivatePlan", () => {
		it("desativa um plano específico", async () => {
			mockAdminDeactivate.mockResolvedValueOnce(undefined);

			await billingPlansRepository.adminDeactivatePlan("plan-1");

			expect(mockAdminDeactivate).toHaveBeenCalledWith("plan-1");
		});

		it("retorna void quando bem-sucedido", async () => {
			mockAdminDeactivate.mockResolvedValueOnce(undefined);

			const result = await billingPlansRepository.adminDeactivatePlan("plan-1");

			expect(result).toBeUndefined();
		});

		it("propagates erro do plansApi.adminDeactivate", async () => {
			const error = new Error("Plan not found");
			mockAdminDeactivate.mockRejectedValueOnce(error);

			await expect(
				billingPlansRepository.adminDeactivatePlan("plan-1"),
			).rejects.toThrow("Plan not found");
		});

		it("trata múltiplas deactivações", async () => {
			mockAdminDeactivate
				.mockResolvedValueOnce(undefined)
				.mockResolvedValueOnce(undefined)
				.mockResolvedValueOnce(undefined);

			await billingPlansRepository.adminDeactivatePlan("plan-1");
			await billingPlansRepository.adminDeactivatePlan("plan-2");
			await billingPlansRepository.adminDeactivatePlan("plan-3");

			expect(mockAdminDeactivate).toHaveBeenCalledTimes(3);
			expect(mockAdminDeactivate.mock.calls[0][0]).toBe("plan-1");
			expect(mockAdminDeactivate.mock.calls[1][0]).toBe("plan-2");
			expect(mockAdminDeactivate.mock.calls[2][0]).toBe("plan-3");
		});
	});
});
