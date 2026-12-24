import { beforeEach, describe, expect, it, vi } from "vitest";
import * as appointmentPaymentApiModule from "@/lib/api/appointments/appointment-payment.api";
import { appointmentPaymentRepository } from "./appointment-payment.repository";

vi.mock("@/lib/api/appointments/appointment-payment.api");

describe("appointmentPaymentRepository", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	describe("createPayment", () => {
		it("should call appointmentPaymentApi.createPayment with appointment id", async () => {
			const mockResponse = {
				id: "pay-123",
				appointmentId: "appt-456",
				amount: 150,
				status: "pending" as const,
			};
			const mockCreatePayment = vi.fn().mockResolvedValue(mockResponse);
			vi.mocked(
				appointmentPaymentApiModule.appointmentPaymentApi,
			).createPayment = mockCreatePayment;

			const result =
				await appointmentPaymentRepository.createPayment("appt-456");

			expect(mockCreatePayment).toHaveBeenCalledWith("appt-456", undefined);
			expect(result).toEqual(mockResponse);
		});

		it("should call appointmentPaymentApi.createPayment with appointment id and custom amount", async () => {
			const mockResponse = {
				id: "pay-123",
				appointmentId: "appt-456",
				amount: 200,
				status: "pending" as const,
			};
			const mockCreatePayment = vi.fn().mockResolvedValue(mockResponse);
			vi.mocked(
				appointmentPaymentApiModule.appointmentPaymentApi,
			).createPayment = mockCreatePayment;

			const result = await appointmentPaymentRepository.createPayment(
				"appt-456",
				200,
			);

			expect(mockCreatePayment).toHaveBeenCalledWith("appt-456", 200);
			expect(result.amount).toBe(200);
		});

		it("should handle payment creation with zero amount", async () => {
			const mockResponse = {
				id: "pay-999",
				appointmentId: "appt-999",
				amount: 0,
				status: "pending" as const,
			};
			const mockCreatePayment = vi.fn().mockResolvedValue(mockResponse);
			vi.mocked(
				appointmentPaymentApiModule.appointmentPaymentApi,
			).createPayment = mockCreatePayment;

			const result = await appointmentPaymentRepository.createPayment(
				"appt-999",
				0,
			);

			expect(mockCreatePayment).toHaveBeenCalledWith("appt-999", 0);
			expect(result.amount).toBe(0);
		});

		it("should propagate payment creation errors", async () => {
			const error = new Error("Appointment not found");
			const mockCreatePayment = vi.fn().mockRejectedValue(error);
			vi.mocked(
				appointmentPaymentApiModule.appointmentPaymentApi,
			).createPayment = mockCreatePayment;

			await expect(
				appointmentPaymentRepository.createPayment("invalid-appt"),
			).rejects.toThrow("Appointment not found");
		});

		it("should handle large payment amounts", async () => {
			const mockResponse = {
				id: "pay-large",
				appointmentId: "appt-large",
				amount: 99999.99,
				status: "pending" as const,
			};
			const mockCreatePayment = vi.fn().mockResolvedValue(mockResponse);
			vi.mocked(
				appointmentPaymentApiModule.appointmentPaymentApi,
			).createPayment = mockCreatePayment;

			const result = await appointmentPaymentRepository.createPayment(
				"appt-large",
				99999.99,
			);

			expect(result.amount).toBe(99999.99);
		});

		it("should return payment response with correct status", async () => {
			const mockResponse = {
				id: "pay-123",
				appointmentId: "appt-456",
				amount: 150,
				status: "pending" as const,
				createdAt: "2024-01-15T10:00:00Z",
			};
			const mockCreatePayment = vi.fn().mockResolvedValue(mockResponse);
			vi.mocked(
				appointmentPaymentApiModule.appointmentPaymentApi,
			).createPayment = mockCreatePayment;

			const result = await appointmentPaymentRepository.createPayment(
				"appt-456",
				150,
			);

			expect(result.status).toBe("pending");
			expect(result.appointmentId).toBe("appt-456");
		});
	});
});
