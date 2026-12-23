import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { SubscriptionResponse } from "@/lib/api/subscriptions/get-my-subscription.api.types";
import { subscriptionService } from "./subscription.service";

describe("subscription.service", () => {
	beforeEach(() => {
		vi.useFakeTimers();
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	describe("isActive", () => {
		it("retorna true quando a subscription tem status ACTIVE", () => {
			const sub: SubscriptionResponse = {
				id: "sub-1",
				planId: "plan-1",
				status: "ACTIVE",
				expiresAt: new Date(
					Date.now() + 30 * 24 * 60 * 60 * 1000,
				).toISOString(),
				createdAt: new Date().toISOString(),
			};

			const result = subscriptionService.isActive(sub);
			expect(result).toBe(true);
		});

		it("retorna false quando a subscription tem status PENDING", () => {
			const sub: SubscriptionResponse = {
				id: "sub-1",
				planId: "plan-1",
				status: "PENDING",
				expiresAt: null,
				createdAt: new Date().toISOString(),
			};

			const result = subscriptionService.isActive(sub);
			expect(result).toBe(false);
		});

		it("retorna false quando a subscription tem status EXPIRED", () => {
			const sub: SubscriptionResponse = {
				id: "sub-1",
				planId: "plan-1",
				status: "EXPIRED",
				expiresAt: new Date(Date.now() - 1000).toISOString(),
				createdAt: new Date().toISOString(),
			};

			const result = subscriptionService.isActive(sub);
			expect(result).toBe(false);
		});

		it("retorna false quando a subscription tem status CANCELLED", () => {
			const sub: SubscriptionResponse = {
				id: "sub-1",
				planId: "plan-1",
				status: "CANCELLED",
				expiresAt: null,
				createdAt: new Date().toISOString(),
			};

			const result = subscriptionService.isActive(sub);
			expect(result).toBe(false);
		});

		it("retorna false quando a subscription é null", () => {
			const result = subscriptionService.isActive(null);
			expect(result).toBe(false);
		});

		it("retorna false quando a subscription é undefined", () => {
			const result = subscriptionService.isActive(undefined);
			expect(result).toBe(false);
		});
	});

	describe("daysUntilExpiry", () => {
		it("retorna 0 quando expiresAt é null", () => {
			const sub: SubscriptionResponse = {
				id: "sub-1",
				planId: "plan-1",
				status: "ACTIVE",
				expiresAt: null,
				createdAt: new Date().toISOString(),
			};

			vi.setSystemTime(new Date("2024-01-15T12:00:00Z"));
			const result = subscriptionService.daysUntilExpiry(sub);
			expect(result).toBe(0);
		});

		it("retorna 0 quando a subscription é null", () => {
			const result = subscriptionService.daysUntilExpiry(null);
			expect(result).toBe(0);
		});

		it("retorna 0 quando a subscription é undefined", () => {
			const result = subscriptionService.daysUntilExpiry(undefined);
			expect(result).toBe(0);
		});

		it("retorna número correto de dias para expiração futura", () => {
			vi.setSystemTime(new Date("2024-01-15T12:00:00Z"));
			const futureDate = new Date("2024-01-20T12:00:00Z");

			const sub: SubscriptionResponse = {
				id: "sub-1",
				planId: "plan-1",
				status: "ACTIVE",
				expiresAt: futureDate.toISOString(),
				createdAt: new Date().toISOString(),
			};

			const result = subscriptionService.daysUntilExpiry(sub);
			expect(result).toBe(5);
		});

		it("retorna 0 quando a data de expiração já passou", () => {
			vi.setSystemTime(new Date("2024-01-15T12:00:00Z"));
			const pastDate = new Date("2024-01-10T12:00:00Z");

			const sub: SubscriptionResponse = {
				id: "sub-1",
				planId: "plan-1",
				status: "EXPIRED",
				expiresAt: pastDate.toISOString(),
				createdAt: new Date().toISOString(),
			};

			const result = subscriptionService.daysUntilExpiry(sub);
			expect(result).toBe(0);
		});

		it("retorna 1 quando a expiração é amanhã", () => {
			vi.setSystemTime(new Date("2024-01-15T12:00:00Z"));
			const tomorrow = new Date("2024-01-16T12:00:00Z");

			const sub: SubscriptionResponse = {
				id: "sub-1",
				planId: "plan-1",
				status: "ACTIVE",
				expiresAt: tomorrow.toISOString(),
				createdAt: new Date().toISOString(),
			};

			const result = subscriptionService.daysUntilExpiry(sub);
			expect(result).toBe(1);
		});

		it("retorna 1 quando expiração é no mesmo dia (arredonda para cima)", () => {
			vi.setSystemTime(new Date("2024-01-15T10:00:00Z"));
			const sameDay = new Date("2024-01-15T14:00:00Z");

			const sub: SubscriptionResponse = {
				id: "sub-1",
				planId: "plan-1",
				status: "ACTIVE",
				expiresAt: sameDay.toISOString(),
				createdAt: new Date().toISOString(),
			};

			const result = subscriptionService.daysUntilExpiry(sub);
			expect(result).toBe(1);
		});

		it("retorna 0 quando a expiração é há poucos milissegundos no passado", () => {
			vi.setSystemTime(new Date("2024-01-15T12:00:00.500Z"));
			const pastDate = new Date("2024-01-15T12:00:00.000Z");

			const sub: SubscriptionResponse = {
				id: "sub-1",
				planId: "plan-1",
				status: "EXPIRED",
				expiresAt: pastDate.toISOString(),
				createdAt: new Date().toISOString(),
			};

			const result = subscriptionService.daysUntilExpiry(sub);
			expect(result).toBe(0);
		});
	});

	describe("canUpgrade", () => {
		it("retorna true quando status não é ACTIVE", () => {
			const sub: SubscriptionResponse = {
				id: "sub-1",
				planId: "plan-1",
				status: "PENDING",
				expiresAt: null,
				createdAt: new Date().toISOString(),
			};

			const result = subscriptionService.canUpgrade(sub);
			expect(result).toBe(true);
		});

		it("retorna true quando status é EXPIRED", () => {
			const sub: SubscriptionResponse = {
				id: "sub-1",
				planId: "plan-1",
				status: "EXPIRED",
				expiresAt: new Date(Date.now() - 1000).toISOString(),
				createdAt: new Date().toISOString(),
			};

			const result = subscriptionService.canUpgrade(sub);
			expect(result).toBe(true);
		});

		it("retorna true quando status é CANCELLED", () => {
			const sub: SubscriptionResponse = {
				id: "sub-1",
				planId: "plan-1",
				status: "CANCELLED",
				expiresAt: null,
				createdAt: new Date().toISOString(),
			};

			const result = subscriptionService.canUpgrade(sub);
			expect(result).toBe(true);
		});

		it("retorna false quando status é ACTIVE", () => {
			const sub: SubscriptionResponse = {
				id: "sub-1",
				planId: "plan-1",
				status: "ACTIVE",
				expiresAt: new Date(
					Date.now() + 30 * 24 * 60 * 60 * 1000,
				).toISOString(),
				createdAt: new Date().toISOString(),
			};

			const result = subscriptionService.canUpgrade(sub);
			expect(result).toBe(false);
		});

		it("retorna true quando subscription é null", () => {
			const result = subscriptionService.canUpgrade(null);
			expect(result).toBe(true);
		});

		it("retorna true quando subscription é undefined", () => {
			const result = subscriptionService.canUpgrade(undefined);
			expect(result).toBe(true);
		});
	});
});
