import { beforeEach, describe, expect, it, vi } from "vitest";

const mockValidate = vi.hoisted(() => vi.fn());
const mockApply = vi.hoisted(() => vi.fn());
const mockHistory = vi.hoisted(() => vi.fn());
const mockAdminListAll = vi.hoisted(() => vi.fn());
const mockAdminListCoupons = vi.hoisted(() => vi.fn());
const mockAdminCreateCoupon = vi.hoisted(() => vi.fn());
const mockAdminUpdateCoupon = vi.hoisted(() => vi.fn());

vi.mock("@/lib/api/billing/coupon.api", () => ({
	couponApi: {
		validate: mockValidate,
		apply: mockApply,
		history: mockHistory,
		adminListAll: mockAdminListAll,
		adminListCoupons: mockAdminListCoupons,
		adminCreateCoupon: mockAdminCreateCoupon,
		adminUpdateCoupon: mockAdminUpdateCoupon,
	},
}));

import { billingCouponRepository } from "./billing-coupon.repository";

describe("billingCouponRepository", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("chama validateCoupon com code, userId e amount", async () => {
		mockValidate.mockResolvedValue({ valid: true, discount: 10 });

		await billingCouponRepository.validateCoupon("SAVE10", "user-1", 100);

		expect(mockValidate).toHaveBeenCalledWith("SAVE10", "user-1", 100);
	});

	it("retorna CouponValidationResult de validateCoupon", async () => {
		const mockResult = { valid: true, discount: 15, message: "Cupom válido" };
		mockValidate.mockResolvedValue(mockResult);

		const result = await billingCouponRepository.validateCoupon(
			"CODE",
			"user-1",
			200,
		);

		expect(result).toEqual(mockResult);
	});

	it("chama applyCoupon com todos os parâmetros", async () => {
		mockApply.mockResolvedValue({ id: "usage-1", applied: true });

		await billingCouponRepository.applyCoupon(
			"SAVE20",
			"user-2",
			"payment-1",
			100,
		);

		expect(mockApply).toHaveBeenCalledWith(
			"SAVE20",
			"user-2",
			"payment-1",
			100,
		);
	});

	it("suporta applyCoupon com paymentId nulo", async () => {
		mockApply.mockResolvedValue({ id: "usage-2", applied: true });

		await billingCouponRepository.applyCoupon("CODE", "user-1", null, 50);

		expect(mockApply).toHaveBeenCalledWith("CODE", "user-1", null, 50);
	});

	it("retorna CouponUsageResponse de applyCoupon", async () => {
		const mockUsage = {
			id: "usage-123",
			couponCode: "SAVE10",
			discountAmount: 10,
			appliedAt: "2026-12-24",
		};
		mockApply.mockResolvedValue(mockUsage);

		const result = await billingCouponRepository.applyCoupon(
			"SAVE10",
			"user-1",
			"pay-1",
			100,
		);

		expect(result).toEqual(mockUsage);
	});

	it("chama getCouponHistory com userId", async () => {
		mockHistory.mockResolvedValue([]);

		await billingCouponRepository.getCouponHistory("user-1");

		expect(mockHistory).toHaveBeenCalledWith("user-1");
	});

	it("retorna array de CouponUsageResponse", async () => {
		const mockHistoryData = [
			{ id: "usage-1", couponCode: "SAVE10", discountAmount: 10 },
			{ id: "usage-2", couponCode: "SAVE20", discountAmount: 20 },
		];
		mockHistory.mockResolvedValue(mockHistoryData);

		const result = await billingCouponRepository.getCouponHistory("user-1");

		expect(result).toEqual(mockHistoryData);
		expect(Array.isArray(result)).toBe(true);
	});

	it("chama adminListCouponUsages sem parâmetros", async () => {
		mockAdminListAll.mockResolvedValue([]);

		await billingCouponRepository.adminListCouponUsages();

		expect(mockAdminListAll).toHaveBeenCalledWith();
	});

	it("retorna todas as uses de cupons para admin", async () => {
		const mockAllUsages = [
			{ id: "usage-1", userId: "user-1" },
			{ id: "usage-2", userId: "user-2" },
		];
		mockAdminListAll.mockResolvedValue(mockAllUsages);

		const result = await billingCouponRepository.adminListCouponUsages();

		expect(result).toEqual(mockAllUsages);
	});

	it("chama adminListCoupons sem parâmetros", async () => {
		mockAdminListCoupons.mockResolvedValue([]);

		await billingCouponRepository.adminListCoupons();

		expect(mockAdminListCoupons).toHaveBeenCalledWith();
	});

	it("retorna lista de cupons para admin", async () => {
		const mockCoupons = [
			{ id: "coupon-1", code: "SAVE10", percentage: 10 },
			{ id: "coupon-2", code: "SAVE20", percentage: 20 },
		];
		mockAdminListCoupons.mockResolvedValue(mockCoupons);

		const result = await billingCouponRepository.adminListCoupons();

		expect(result).toEqual(mockCoupons);
	});

	it("chama adminCreateCoupon com dados", async () => {
		const couponData = { code: "NEW10", percentage: 10 };
		mockAdminCreateCoupon.mockResolvedValue({
			id: "coupon-new",
			...couponData,
		});

		await billingCouponRepository.adminCreateCoupon(couponData);

		expect(mockAdminCreateCoupon).toHaveBeenCalledWith(couponData);
	});

	it("chama adminUpdateCoupon com id e dados", async () => {
		const updateData = { percentage: 15 };
		mockAdminUpdateCoupon.mockResolvedValue({
			id: "coupon-1",
			percentage: 15,
		});

		await billingCouponRepository.adminUpdateCoupon("coupon-1", updateData);

		expect(mockAdminUpdateCoupon).toHaveBeenCalledWith("coupon-1", updateData);
	});
});
