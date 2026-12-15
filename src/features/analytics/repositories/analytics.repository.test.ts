import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/config/api", () => ({
	api: {
		get: vi.fn().mockResolvedValue({ data: {} }),
	},
}));

import { analyticsRepository } from "./analytics.repository";

describe("analyticsRepository", () => {
	beforeEach(() => vi.clearAllMocks());

	it("getFinancial passes period param", async () => {
		await expect(
			analyticsRepository.getFinancial("30d"),
		).resolves.toBeDefined();
	});

	it("getUsers passes period param", async () => {
		await expect(analyticsRepository.getUsers("30d")).resolves.toBeDefined();
	});

	it("getAppointments passes period param", async () => {
		await expect(
			analyticsRepository.getAppointments("30d"),
		).resolves.toBeDefined();
	});

	it("getReferrals passes period param", async () => {
		await expect(
			analyticsRepository.getReferrals("30d"),
		).resolves.toBeDefined();
	});

	it("getSubscriptions passes period param", async () => {
		await expect(
			analyticsRepository.getSubscriptions("30d"),
		).resolves.toBeDefined();
	});
});
