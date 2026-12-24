import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/api/billing/billing-settings.api", () => ({
	billingSettingsApi: {
		get: vi.fn(),
		update: vi.fn(),
	},
}));

vi.mock("@/lib/api/billing/commission.api", () => ({
	commissionApi: {
		adminListAll: vi.fn(),
	},
}));

vi.mock("@/lib/api/billing/fees.api", () => ({
	feesApi: {
		getConfig: vi.fn(),
	},
}));

import { billingSettingsApi } from "@/lib/api/billing/billing-settings.api";
import { commissionApi } from "@/lib/api/billing/commission.api";
import { feesApi } from "@/lib/api/billing/fees.api";
import { billingSettingsRepository } from "./billing-settings.repository";

describe("billingSettingsRepository", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("getSettings calls api and returns response", async () => {
		const mockSettings = {
			id: "settings-001",
			bankAccount: "1234567890",
			defaultPaymentMethod: "PIX",
		};
		vi.mocked(billingSettingsApi.get).mockResolvedValue(
			mockSettings as unknown as never,
		);

		const result = await billingSettingsRepository.getSettings();

		expect(billingSettingsApi.get).toHaveBeenCalledTimes(1);
		expect(result).toEqual(mockSettings);
	});

	it("updateSettings calls api with data", async () => {
		const updateData = {
			bankAccount: "9876543210",
			defaultPaymentMethod: "CREDIT_CARD",
		};
		const mockResponse = {
			id: "settings-001",
			...updateData,
		};
		vi.mocked(billingSettingsApi.update).mockResolvedValue(
			mockResponse as unknown as never,
		);

		const result = await billingSettingsRepository.updateSettings(
			updateData as never,
		);

		expect(billingSettingsApi.update).toHaveBeenCalledWith(updateData);
		expect(result).toEqual(mockResponse);
	});

	it("adminListCommissions returns array", async () => {
		const mockCommissions = [
			{ id: "comm-001", referralId: "ref-001", amount: 100 },
			{ id: "comm-002", referralId: "ref-002", amount: 200 },
		];
		vi.mocked(commissionApi.adminListAll).mockResolvedValue(
			mockCommissions as unknown as never,
		);

		const result = await billingSettingsRepository.adminListCommissions();

		expect(commissionApi.adminListAll).toHaveBeenCalledTimes(1);
		expect(result).toEqual(mockCommissions);
		expect(result).toHaveLength(2);
	});

	it("getFeeConfig returns config object", async () => {
		const mockConfig = {
			platformFeePercentage: 10,
			minimumFee: 50,
			currency: "BRL",
		};
		vi.mocked(feesApi.getConfig).mockResolvedValue(
			mockConfig as unknown as never,
		);

		const result = await billingSettingsRepository.getFeeConfig();

		expect(feesApi.getConfig).toHaveBeenCalledTimes(1);
		expect(result).toEqual(mockConfig);
	});

	it("all methods can be called independently", async () => {
		vi.mocked(billingSettingsApi.get).mockResolvedValue({} as never);
		vi.mocked(commissionApi.adminListAll).mockResolvedValue([] as never);

		await billingSettingsRepository.getSettings();
		await billingSettingsRepository.adminListCommissions();

		expect(billingSettingsApi.get).toHaveBeenCalledTimes(1);
		expect(commissionApi.adminListAll).toHaveBeenCalledTimes(1);
		expect(feesApi.getConfig).not.toHaveBeenCalled();
	});

	it("updateSettings propagates api errors", async () => {
		const error = new Error("Update failed");
		vi.mocked(billingSettingsApi.update).mockRejectedValue(error);

		await expect(
			billingSettingsRepository.updateSettings({} as never),
		).rejects.toThrow("Update failed");
	});

	it("getSettings propagates api errors", async () => {
		const error = new Error("Fetch failed");
		vi.mocked(billingSettingsApi.get).mockRejectedValue(error);

		await expect(billingSettingsRepository.getSettings()).rejects.toThrow(
			"Fetch failed",
		);
	});

	it("adminListCommissions returns empty array", async () => {
		vi.mocked(commissionApi.adminListAll).mockResolvedValue([] as never);

		const result = await billingSettingsRepository.adminListCommissions();

		expect(result).toEqual([]);
		expect(result).toHaveLength(0);
	});

	it("getFeeConfig with multiple fees", async () => {
		const mockConfig = {
			platformFeePercentage: 15,
			minimumFee: 100,
			maximumFee: 1000,
			currency: "BRL",
			description: "Standard fee configuration",
		};
		vi.mocked(feesApi.getConfig).mockResolvedValue(
			mockConfig as unknown as never,
		);

		const result = await billingSettingsRepository.getFeeConfig();

		expect(result.platformFeePercentage).toBe(15);
		expect(result.minimumFee).toBe(100);
	});
});
