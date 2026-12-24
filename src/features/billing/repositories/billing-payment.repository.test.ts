import { beforeEach, describe, expect, it, vi } from "vitest";
import * as invoiceApiModule from "@/lib/api/billing/invoice.api";
import * as billingPaymentApiModule from "@/lib/api/billing/payment.api";
import { billingPaymentRepository } from "./billing-payment.repository";

vi.mock("@/lib/api/billing/invoice.api");
vi.mock("@/lib/api/billing/payment.api");

describe("billingPaymentRepository", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	describe("listMyInvoices", () => {
		it("should call invoiceApi.listMine", async () => {
			const mockInvoices = [
				{
					id: "inv-1",
					amount: 100,
					status: "paid" as const,
				},
			];
			const mockListMine = vi.fn().mockResolvedValue(mockInvoices);
			vi.mocked(invoiceApiModule.invoiceApi).listMine = mockListMine;

			const result = await billingPaymentRepository.listMyInvoices();

			expect(mockListMine).toHaveBeenCalled();
			expect(result).toEqual(mockInvoices);
		});
	});

	describe("listAllInvoices", () => {
		it("should call invoiceApi.listAll", async () => {
			const mockInvoices = [
				{ id: "inv-1", amount: 100, status: "paid" as const },
				{ id: "inv-2", amount: 200, status: "pending" as const },
			];
			const mockListAll = vi.fn().mockResolvedValue(mockInvoices);
			vi.mocked(invoiceApiModule.invoiceApi).listAll = mockListAll;

			const result = await billingPaymentRepository.listAllInvoices();

			expect(mockListAll).toHaveBeenCalled();
			expect(result).toHaveLength(2);
		});
	});

	describe("getInvoice", () => {
		it("should call invoiceApi.getById with invoice id", async () => {
			const mockInvoice = {
				id: "inv-123",
				amount: 150,
				status: "paid" as const,
			};
			const mockGetById = vi.fn().mockResolvedValue(mockInvoice);
			vi.mocked(invoiceApiModule.invoiceApi).getById = mockGetById;

			const result = await billingPaymentRepository.getInvoice("inv-123");

			expect(mockGetById).toHaveBeenCalledWith("inv-123");
			expect(result).toEqual(mockInvoice);
		});
	});

	describe("getInvoiceByPayment", () => {
		it("should call invoiceApi.getByPaymentId with payment id", async () => {
			const mockInvoice = {
				id: "inv-456",
				paymentId: "pay-789",
				amount: 200,
				status: "paid" as const,
			};
			const mockGetByPaymentId = vi.fn().mockResolvedValue(mockInvoice);
			vi.mocked(invoiceApiModule.invoiceApi).getByPaymentId =
				mockGetByPaymentId;

			const result =
				await billingPaymentRepository.getInvoiceByPayment("pay-789");

			expect(mockGetByPaymentId).toHaveBeenCalledWith("pay-789");
			expect(result).toEqual(mockInvoice);
		});
	});

	describe("createPayment", () => {
		it("should call billingPaymentApi.create with payment data", async () => {
			const mockResponse = {
				id: "pay-123",
				amount: 500,
				status: "pending" as const,
			};
			const paymentData = {
				amount: 500,
				method: "PIX" as const,
			};
			const mockCreate = vi.fn().mockResolvedValue(mockResponse);
			vi.mocked(billingPaymentApiModule.billingPaymentApi).create = mockCreate;

			const result = await billingPaymentRepository.createPayment(paymentData);

			expect(mockCreate).toHaveBeenCalledWith(paymentData);
			expect(result).toEqual(mockResponse);
		});
	});

	describe("getPayment", () => {
		it("should call billingPaymentApi.getById with payment id", async () => {
			const mockPayment = {
				id: "pay-456",
				amount: 750,
				status: "completed" as const,
			};
			const mockGetById = vi.fn().mockResolvedValue(mockPayment);
			vi.mocked(billingPaymentApiModule.billingPaymentApi).getById =
				mockGetById;

			const result = await billingPaymentRepository.getPayment("pay-456");

			expect(mockGetById).toHaveBeenCalledWith("pay-456");
			expect(result).toEqual(mockPayment);
		});
	});

	describe("listMyPayments", () => {
		it("should call billingPaymentApi.myPayments with payer id", async () => {
			const mockPayments = [
				{ id: "pay-1", amount: 100, status: "completed" as const },
			];
			const mockMyPayments = vi.fn().mockResolvedValue(mockPayments);
			vi.mocked(billingPaymentApiModule.billingPaymentApi).myPayments =
				mockMyPayments;

			const result = await billingPaymentRepository.listMyPayments("payer-123");

			expect(mockMyPayments).toHaveBeenCalledWith("payer-123");
			expect(result).toEqual(mockPayments);
		});
	});

	describe("listAllPayments", () => {
		it("should call billingPaymentApi.listAll", async () => {
			const mockPayments = [
				{ id: "pay-1", amount: 100, status: "completed" as const },
				{ id: "pay-2", amount: 200, status: "pending" as const },
			];
			const mockListAll = vi.fn().mockResolvedValue(mockPayments);
			vi.mocked(billingPaymentApiModule.billingPaymentApi).listAll =
				mockListAll;

			const result = await billingPaymentRepository.listAllPayments();

			expect(mockListAll).toHaveBeenCalled();
			expect(result).toHaveLength(2);
		});
	});

	describe("cancelPayment", () => {
		it("should call billingPaymentApi.cancel with payment id", async () => {
			const mockResponse = {
				id: "pay-789",
				amount: 300,
				status: "cancelled" as const,
			};
			const mockCancel = vi.fn().mockResolvedValue(mockResponse);
			vi.mocked(billingPaymentApiModule.billingPaymentApi).cancel = mockCancel;

			const result = await billingPaymentRepository.cancelPayment("pay-789");

			expect(mockCancel).toHaveBeenCalledWith("pay-789");
			expect(result).toEqual(mockResponse);
		});
	});

	describe("refundPayment", () => {
		it("should call billingPaymentApi.refund with payment id", async () => {
			const mockResponse = {
				id: "pay-101",
				amount: 400,
				status: "refunded" as const,
			};
			const mockRefund = vi.fn().mockResolvedValue(mockResponse);
			vi.mocked(billingPaymentApiModule.billingPaymentApi).refund = mockRefund;

			const result = await billingPaymentRepository.refundPayment("pay-101");

			expect(mockRefund).toHaveBeenCalledWith("pay-101");
			expect(result.status).toBe("refunded");
		});

		it("should propagate refund errors", async () => {
			const error = new Error("Payment not eligible for refund");
			const mockRefund = vi.fn().mockRejectedValue(error);
			vi.mocked(billingPaymentApiModule.billingPaymentApi).refund = mockRefund;

			await expect(
				billingPaymentRepository.refundPayment("invalid-id"),
			).rejects.toThrow("Payment not eligible for refund");
		});
	});
});
