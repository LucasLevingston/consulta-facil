import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/config/api", () => ({
	api: {
		get: vi.fn(),
		post: vi.fn(),
		patch: vi.fn(),
	},
}));

import { api } from "@/config/api";
import { subscriptionsRepository } from "./subscriptions.repository";

const mockGet = vi.mocked(api.get);
const mockPost = vi.mocked(api.post);
const mockPatch = vi.mocked(api.patch);

describe("subscriptionsRepository", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	describe("getMy", () => {
		it("should fetch current subscription", async () => {
			const mockSubscription = {
				id: "sub-1",
				planId: "plan-1",
				status: "ACTIVE",
				expiresAt: "2026-12-31T23:59:59Z",
			};
			mockGet.mockResolvedValueOnce({
				status: 200,
				data: mockSubscription,
			} as never);
			const result = await subscriptionsRepository.getMy();
			expect(mockGet).toHaveBeenCalledWith("/subscriptions/me");
			expect(result).toEqual(mockSubscription);
		});

		it("should return null when status is 204", async () => {
			mockGet.mockResolvedValueOnce({ status: 204, data: null } as never);
			const result = await subscriptionsRepository.getMy();
			expect(result).toBeNull();
		});

		it("should return null for no subscription", async () => {
			mockGet.mockResolvedValueOnce({ status: 204 } as never);
			const result = await subscriptionsRepository.getMy();
			expect(result).toBeNull();
		});

		it("should handle API errors", async () => {
			mockGet.mockRejectedValueOnce(new Error("API error"));
			await expect(subscriptionsRepository.getMy()).rejects.toThrow(
				"API error",
			);
		});

		it("should return subscription with all fields", async () => {
			const mockSubscription = {
				id: "sub-1",
				planId: "plan-1",
				status: "ACTIVE",
				expiresAt: "2026-12-31T23:59:59Z",
				createdAt: "2026-01-01T00:00:00Z",
				trialEndsAt: "2026-02-01T00:00:00Z",
			};
			mockGet.mockResolvedValueOnce({
				status: 200,
				data: mockSubscription,
			} as never);
			const result = await subscriptionsRepository.getMy();
			expect(result).toEqual(mockSubscription);
			expect(result?.status).toBe("ACTIVE");
		});
	});

	describe("createCheckout", () => {
		it("should create checkout session", async () => {
			const mockCheckout = {
				checkoutId: "checkout-1",
				url: "https://checkout.url",
				expiresAt: "2026-06-30T10:00:00Z",
			};
			mockPost.mockResolvedValueOnce({
				data: mockCheckout,
			} as never);
			const result = await subscriptionsRepository.createCheckout("plan-1");
			expect(mockPost).toHaveBeenCalledWith("/subscriptions/checkout", {
				planId: "plan-1",
			});
			expect(result.checkoutId).toBe("checkout-1");
		});

		it("should include plan id in request", async () => {
			mockPost.mockResolvedValueOnce({
				data: { checkoutId: "checkout-1", url: "http://..." },
			} as never);
			await subscriptionsRepository.createCheckout("plan-premium");
			expect(mockPost).toHaveBeenCalledWith("/subscriptions/checkout", {
				planId: "plan-premium",
			});
		});

		it("should return checkout response with url", async () => {
			const mockCheckout = {
				checkoutId: "checkout-123",
				url: "https://payment.provider.com/checkout",
			};
			mockPost.mockResolvedValueOnce({
				data: mockCheckout,
			} as never);
			const result = await subscriptionsRepository.createCheckout("plan-1");
			expect(result.url).toContain("http");
		});

		it("should handle checkout creation errors", async () => {
			mockPost.mockRejectedValueOnce(new Error("Invalid plan"));
			await expect(
				subscriptionsRepository.createCheckout("invalid-plan"),
			).rejects.toThrow("Invalid plan");
		});

		it("should handle payment processing errors", async () => {
			mockPost.mockRejectedValueOnce(
				new Error("Payment processing unavailable"),
			);
			await expect(
				subscriptionsRepository.createCheckout("plan-1"),
			).rejects.toThrow("Payment processing unavailable");
		});
	});

	describe("adminListAll", () => {
		it("should list all subscriptions for admin", async () => {
			const mockSubscriptions = [
				{ id: "sub-1", userId: "user-1", status: "ACTIVE" },
				{ id: "sub-2", userId: "user-2", status: "CANCELLED" },
			];
			mockGet.mockResolvedValueOnce({
				data: mockSubscriptions,
			} as never);
			const result = await subscriptionsRepository.adminListAll();
			expect(mockGet).toHaveBeenCalledWith("/admin/subscriptions");
			expect(result).toHaveLength(2);
		});

		it("should return empty array when no subscriptions", async () => {
			mockGet.mockResolvedValueOnce({ data: [] } as never);
			const result = await subscriptionsRepository.adminListAll();
			expect(result).toEqual([]);
		});

		it("should handle admin API errors", async () => {
			mockGet.mockRejectedValueOnce(new Error("Unauthorized"));
			await expect(subscriptionsRepository.adminListAll()).rejects.toThrow(
				"Unauthorized",
			);
		});

		it("should return all subscription data", async () => {
			const mockSubscriptions = [
				{
					id: "sub-1",
					userId: "user-1",
					planId: "plan-1",
					status: "ACTIVE",
					createdAt: "2026-01-01T00:00:00Z",
					expiresAt: "2026-12-31T23:59:59Z",
				},
			];
			mockGet.mockResolvedValueOnce({
				data: mockSubscriptions,
			} as never);
			const result = await subscriptionsRepository.adminListAll();
			expect(result[0].userId).toBe("user-1");
			expect(result[0].planId).toBe("plan-1");
		});
	});

	describe("adminCancel", () => {
		it("should cancel subscription by id", async () => {
			mockPatch.mockResolvedValueOnce({} as never);
			await subscriptionsRepository.adminCancel("sub-1");
			expect(mockPatch).toHaveBeenCalledWith(
				"/admin/subscriptions/sub-1/cancel",
			);
		});

		it("should handle cancel errors", async () => {
			mockPatch.mockRejectedValueOnce(new Error("Cannot cancel"));
			await expect(
				subscriptionsRepository.adminCancel("sub-1"),
			).rejects.toThrow("Cannot cancel");
		});

		it("should handle subscription not found", async () => {
			mockPatch.mockRejectedValueOnce(new Error("Subscription not found"));
			await expect(
				subscriptionsRepository.adminCancel("invalid-sub"),
			).rejects.toThrow("Subscription not found");
		});

		it("should handle authorization errors", async () => {
			mockPatch.mockRejectedValueOnce(new Error("Forbidden"));
			await expect(
				subscriptionsRepository.adminCancel("sub-1"),
			).rejects.toThrow("Forbidden");
		});

		it("should send correct endpoint with subscription id", async () => {
			mockPatch.mockResolvedValueOnce({} as never);
			await subscriptionsRepository.adminCancel("sub-456");
			expect(mockPatch).toHaveBeenCalledWith(
				"/admin/subscriptions/sub-456/cancel",
			);
		});
	});
});
