import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/config/api", () => ({
	api: {
		get: vi.fn(),
		post: vi.fn(),
		patch: vi.fn(),
	},
}));

import { api } from "@/config/api";
import { couponApi } from "./coupon.api";

const mockApi = vi.mocked(api);

describe("couponApi", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	describe("validate", () => {
		it("makes POST request to /billing/coupons/validate with correct payload", async () => {
			const mockResponse = {
				data: {
					valid: true,
					discountAmount: 10,
					finalAmount: 90,
					message: "Coupon is valid",
				},
			};
			mockApi.post.mockResolvedValueOnce(mockResponse);

			const result = await couponApi.validate("SAVE10", "user-123", 100);

			expect(mockApi.post).toHaveBeenCalledWith("/billing/coupons/validate", {
				code: "SAVE10",
				userId: "user-123",
				amount: 100,
			});
			expect(result).toEqual(mockResponse.data);
		});

		it("throws error when API request fails", async () => {
			const error = new Error("Network error");
			mockApi.post.mockRejectedValueOnce(error);

			await expect(
				couponApi.validate("INVALID", "user-123", 100),
			).rejects.toThrow("Network error");
		});
	});

	describe("apply", () => {
		it("makes POST request to /billing/coupons/apply with correct payload", async () => {
			const mockResponse = {
				data: {
					id: "usage-1",
					couponId: "coupon-1",
					couponCode: "SAVE10",
					userId: "user-123",
					paymentId: "payment-456",
					discountAmount: 10,
					usedAt: "2026-12-23T10:00:00Z",
				},
			};
			mockApi.post.mockResolvedValueOnce(mockResponse);

			const result = await couponApi.apply(
				"SAVE10",
				"user-123",
				"payment-456",
				100,
			);

			expect(mockApi.post).toHaveBeenCalledWith("/billing/coupons/apply", {
				code: "SAVE10",
				userId: "user-123",
				paymentId: "payment-456",
				amount: 100,
			});
			expect(result).toEqual(mockResponse.data);
		});

		it("applies coupon with null paymentId", async () => {
			const mockResponse = {
				data: {
					id: "usage-1",
					couponId: "coupon-1",
					couponCode: "SAVE10",
					userId: "user-123",
					paymentId: null,
					discountAmount: 10,
					usedAt: "2026-12-23T10:00:00Z",
				},
			};
			mockApi.post.mockResolvedValueOnce(mockResponse);

			await couponApi.apply("SAVE10", "user-123", null, 100);

			expect(mockApi.post).toHaveBeenCalledWith("/billing/coupons/apply", {
				code: "SAVE10",
				userId: "user-123",
				paymentId: null,
				amount: 100,
			});
		});
	});

	describe("history", () => {
		it("makes GET request to /billing/coupons/history with userId param", async () => {
			const mockResponse = {
				data: [
					{
						id: "usage-1",
						couponId: "coupon-1",
						couponCode: "SAVE10",
						userId: "user-123",
						paymentId: "payment-456",
						discountAmount: 10,
						usedAt: "2026-12-23T10:00:00Z",
					},
				],
			};
			mockApi.get.mockResolvedValueOnce(mockResponse);

			const result = await couponApi.history("user-123");

			expect(mockApi.get).toHaveBeenCalledWith("/billing/coupons/history", {
				params: { userId: "user-123" },
			});
			expect(result).toEqual(mockResponse.data);
		});

		it("returns empty array when no coupon usage found", async () => {
			const mockResponse = { data: [] };
			mockApi.get.mockResolvedValueOnce(mockResponse);

			const result = await couponApi.history("user-123");

			expect(result).toEqual([]);
		});
	});

	describe("adminListAll", () => {
		it("makes GET request to /admin/billing/coupons", async () => {
			const mockResponse = {
				data: [
					{
						id: "usage-1",
						couponId: "coupon-1",
						couponCode: "SAVE10",
						userId: "user-123",
						paymentId: "payment-456",
						discountAmount: 10,
						usedAt: "2026-12-23T10:00:00Z",
					},
				],
			};
			mockApi.get.mockResolvedValueOnce(mockResponse);

			const result = await couponApi.adminListAll();

			expect(mockApi.get).toHaveBeenCalledWith("/admin/billing/coupons");
			expect(result).toEqual(mockResponse.data);
		});
	});

	describe("adminListByCoupon", () => {
		it("makes GET request to /admin/billing/coupons/:couponId/usages", async () => {
			const mockResponse = {
				data: [
					{
						id: "usage-1",
						couponId: "coupon-1",
						couponCode: "SAVE10",
						userId: "user-123",
						paymentId: "payment-456",
						discountAmount: 10,
						usedAt: "2026-12-23T10:00:00Z",
					},
				],
			};
			mockApi.get.mockResolvedValueOnce(mockResponse);

			const result = await couponApi.adminListByCoupon("coupon-1");

			expect(mockApi.get).toHaveBeenCalledWith(
				"/admin/billing/coupons/coupon-1/usages",
			);
			expect(result).toEqual(mockResponse.data);
		});
	});

	describe("adminListCoupons", () => {
		it("makes GET request to /admin/billing/coupons/codes", async () => {
			const mockResponse = {
				data: [
					{
						id: "coupon-1",
						code: "SAVE10",
						description: "Save 10%",
						type: "PERCENT",
						value: 10,
						maxUses: 100,
						currentUses: 25,
						maxUsesPerUser: 1,
						startsAt: "2026-12-01T00:00:00Z",
						expiresAt: "2026-12-31T23:59:59Z",
						applicablePlanIds: null,
						sellerId: null,
						status: "ACTIVE",
						createdBy: "admin",
						createdAt: "2026-12-01T10:00:00Z",
					},
				],
			};
			mockApi.get.mockResolvedValueOnce(mockResponse);

			const result = await couponApi.adminListCoupons();

			expect(mockApi.get).toHaveBeenCalledWith("/admin/billing/coupons/codes");
			expect(result).toEqual(mockResponse.data);
		});
	});

	describe("adminCreateCoupon", () => {
		it("appends T23:59:59 to expiresAt date and sets default maxUsesPerUser", async () => {
			const mockResponse = {
				data: {
					id: "coupon-1",
					code: "SAVE10",
					description: "Save 10%",
					type: "PERCENT",
					value: 10,
					maxUses: 100,
					currentUses: 0,
					maxUsesPerUser: 1,
					startsAt: null,
					expiresAt: "2026-12-31T23:59:59",
					applicablePlanIds: null,
					sellerId: null,
					status: "ACTIVE",
					createdBy: "admin",
					createdAt: "2026-12-23T10:00:00Z",
				},
			};
			mockApi.post.mockResolvedValueOnce(mockResponse);

			const result = await couponApi.adminCreateCoupon({
				code: "SAVE10",
				description: "Save 10%",
				type: "PERCENT",
				value: 10,
				maxUses: 100,
				expiresAt: "2026-12-31",
			});

			expect(mockApi.post).toHaveBeenCalledWith(
				"/admin/billing/coupons/codes",
				{
					code: "SAVE10",
					description: "Save 10%",
					type: "PERCENT",
					value: 10,
					maxUses: 100,
					expiresAt: "2026-12-31T23:59:59",
					maxUsesPerUser: 1,
				},
			);
			expect(result).toEqual(mockResponse.data);
		});

		it("omits expiresAt when not provided", async () => {
			const mockResponse = {
				data: {
					id: "coupon-1",
					code: "SAVE10",
					description: "Save 10%",
					type: "PERCENT",
					value: 10,
					maxUses: 100,
					currentUses: 0,
					maxUsesPerUser: 1,
					startsAt: null,
					expiresAt: null,
					applicablePlanIds: null,
					sellerId: null,
					status: "ACTIVE",
					createdBy: "admin",
					createdAt: "2026-12-23T10:00:00Z",
				},
			};
			mockApi.post.mockResolvedValueOnce(mockResponse);

			await couponApi.adminCreateCoupon({
				code: "SAVE10",
				description: "Save 10%",
				type: "PERCENT",
				value: 10,
				maxUses: 100,
			});

			expect(mockApi.post).toHaveBeenCalledWith(
				"/admin/billing/coupons/codes",
				{
					code: "SAVE10",
					description: "Save 10%",
					type: "PERCENT",
					value: 10,
					maxUses: 100,
					expiresAt: undefined,
					maxUsesPerUser: 1,
				},
			);
		});

		it("uses provided maxUsesPerUser instead of default", async () => {
			const mockResponse = {
				data: {
					id: "coupon-1",
					code: "SAVE10",
					type: "PERCENT",
					value: 10,
					maxUsesPerUser: 5,
					status: "ACTIVE",
				},
			};
			mockApi.post.mockResolvedValueOnce(mockResponse);

			await couponApi.adminCreateCoupon({
				code: "SAVE10",
				type: "PERCENT",
				value: 10,
				maxUsesPerUser: 5,
			});

			const callArgs = mockApi.post.mock.calls[0][1];
			expect(callArgs.maxUsesPerUser).toBe(5);
		});

		it("makes POST request to /admin/billing/coupons/codes endpoint", async () => {
			const mockResponse = {
				data: {
					id: "coupon-1",
					code: "SAVE10",
					type: "PERCENT",
					value: 10,
					status: "ACTIVE",
				},
			};
			mockApi.post.mockResolvedValueOnce(mockResponse);

			await couponApi.adminCreateCoupon({
				code: "SAVE10",
				type: "PERCENT",
				value: 10,
			});

			expect(mockApi.post).toHaveBeenCalledWith(
				"/admin/billing/coupons/codes",
				expect.any(Object),
			);
		});
	});

	describe("adminUpdateCoupon", () => {
		it("sends expiresAt null to clear the expiry", async () => {
			mockApi.patch.mockResolvedValueOnce({ data: { id: "coupon-1" } });

			await couponApi.adminUpdateCoupon("coupon-1", { expiresAt: null });

			expect(mockApi.patch).toHaveBeenCalledWith(
				"/admin/billing/coupons/codes/coupon-1",
				{ expiresAt: null },
			);
		});

		it("appends T23:59:59 to expiresAt date in update", async () => {
			const mockResponse = {
				data: {
					id: "coupon-1",
					code: "SAVE10",
					expiresAt: "2026-12-31T23:59:59",
					status: "ACTIVE",
				},
			};
			mockApi.patch.mockResolvedValueOnce(mockResponse);

			const result = await couponApi.adminUpdateCoupon("coupon-1", {
				expiresAt: "2026-12-31",
				status: "ACTIVE",
			});

			expect(mockApi.patch).toHaveBeenCalledWith(
				"/admin/billing/coupons/codes/coupon-1",
				{
					expiresAt: "2026-12-31T23:59:59",
					status: "ACTIVE",
				},
			);
			expect(result).toEqual(mockResponse.data);
		});

		it("omits expiresAt when not provided in update", async () => {
			const mockResponse = {
				data: {
					id: "coupon-1",
					code: "SAVE10",
					status: "INACTIVE",
				},
			};
			mockApi.patch.mockResolvedValueOnce(mockResponse);

			await couponApi.adminUpdateCoupon("coupon-1", {
				status: "INACTIVE",
			});

			expect(mockApi.patch).toHaveBeenCalledWith(
				"/admin/billing/coupons/codes/coupon-1",
				{
					status: "INACTIVE",
					expiresAt: undefined,
				},
			);
		});

		it("makes PATCH request to correct endpoint with coupon ID", async () => {
			const mockResponse = { data: { id: "coupon-1" } };
			mockApi.patch.mockResolvedValueOnce(mockResponse);

			await couponApi.adminUpdateCoupon("coupon-123", {
				status: "EXPIRED",
			});

			expect(mockApi.patch).toHaveBeenCalledWith(
				"/admin/billing/coupons/codes/coupon-123",
				expect.any(Object),
			);
		});

		it("handles update with only maxUses field", async () => {
			const mockResponse = {
				data: {
					id: "coupon-1",
					maxUses: 50,
				},
			};
			mockApi.patch.mockResolvedValueOnce(mockResponse);

			await couponApi.adminUpdateCoupon("coupon-1", {
				maxUses: 50,
			});

			expect(mockApi.patch).toHaveBeenCalledWith(
				"/admin/billing/coupons/codes/coupon-1",
				{
					maxUses: 50,
					expiresAt: undefined,
				},
			);
		});
	});
});
