import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/config/api", () => ({
	api: { get: vi.fn() },
}));

import { api } from "@/config/api";
import { getPlanCreditApi } from "./get-plan-credit.api";

const mockGet = vi.mocked(api.get);

const credit = {
	creditValue: 50,
	creditDays: 10,
	firstChargeAt: "2027-01-15T00:00:00.000Z",
};

describe("getPlanCreditApi", () => {
	beforeEach(() => vi.clearAllMocks());

	it("chama GET /subscriptions/credit com planId e retorna o crédito", async () => {
		mockGet.mockResolvedValueOnce({ status: 200, data: credit });

		const result = await getPlanCreditApi("plan-2");

		expect(mockGet).toHaveBeenCalledWith("/subscriptions/credit", {
			params: { planId: "plan-2" },
		});
		expect(result).toEqual(credit);
	});

	it("envia o couponCode quando informado", async () => {
		mockGet.mockResolvedValueOnce({ status: 200, data: credit });

		await getPlanCreditApi("plan-2", "PROMO");

		expect(mockGet).toHaveBeenCalledWith("/subscriptions/credit", {
			params: { planId: "plan-2", couponCode: "PROMO" },
		});
	});

	it("retorna null quando a resposta é 204 (sem crédito)", async () => {
		mockGet.mockResolvedValueOnce({ status: 204, data: null });

		expect(await getPlanCreditApi("plan-2")).toBeNull();
	});
});
