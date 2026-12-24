import { beforeEach, describe, expect, it, vi } from "vitest";
import * as appointmentLifecycleApiModule from "@/lib/api/appointments/appointment-lifecycle.api";
import { appointmentLifecycleRepository } from "./appointment-lifecycle.repository";

vi.mock("@/lib/api/appointments/appointment-lifecycle.api");

describe("appointmentLifecycleRepository", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	describe("confirm", () => {
		it("should call appointmentLifecycleApi.confirm with the correct id", async () => {
			const mockResponse = {
				id: "appt-123",
				status: "confirmed" as const,
			};
			const mockConfirm = vi.fn().mockResolvedValue(mockResponse);
			vi.mocked(appointmentLifecycleApiModule.appointmentLifecycleApi).confirm =
				mockConfirm;

			const result = await appointmentLifecycleRepository.confirm("appt-123");

			expect(mockConfirm).toHaveBeenCalledWith("appt-123");
			expect(result).toEqual(mockResponse);
		});

		it("should propagate errors from API", async () => {
			const error = new Error("Appointment not found");
			const mockConfirm = vi.fn().mockRejectedValue(error);
			vi.mocked(appointmentLifecycleApiModule.appointmentLifecycleApi).confirm =
				mockConfirm;

			await expect(
				appointmentLifecycleRepository.confirm("invalid-id"),
			).rejects.toThrow("Appointment not found");
		});
	});

	describe("cancel", () => {
		it("should call appointmentLifecycleApi.cancel with id and cancel data", async () => {
			const mockResponse = {
				id: "appt-123",
				status: "cancelled" as const,
			};
			const cancelData = {
				reason: "Patient request",
			};
			const mockCancel = vi.fn().mockResolvedValue(mockResponse);
			vi.mocked(appointmentLifecycleApiModule.appointmentLifecycleApi).cancel =
				mockCancel;

			const result = await appointmentLifecycleRepository.cancel(
				"appt-123",
				cancelData,
			);

			expect(mockCancel).toHaveBeenCalledWith("appt-123", cancelData);
			expect(result).toEqual(mockResponse);
		});

		it("should handle empty reason in cancel data", async () => {
			const mockResponse = {
				id: "appt-123",
				status: "cancelled" as const,
			};
			const cancelData = {};
			const mockCancel = vi.fn().mockResolvedValue(mockResponse);
			vi.mocked(appointmentLifecycleApiModule.appointmentLifecycleApi).cancel =
				mockCancel;

			const result = await appointmentLifecycleRepository.cancel(
				"appt-123",
				cancelData as never,
			);

			expect(mockCancel).toHaveBeenCalledWith("appt-123", cancelData);
			expect(result).toEqual(mockResponse);
		});
	});

	describe("complete", () => {
		it("should call appointmentLifecycleApi.complete with the correct id", async () => {
			const mockResponse = {
				id: "appt-123",
				status: "completed" as const,
			};
			const mockComplete = vi.fn().mockResolvedValue(mockResponse);
			vi.mocked(
				appointmentLifecycleApiModule.appointmentLifecycleApi,
			).complete = mockComplete;

			const result = await appointmentLifecycleRepository.complete("appt-123");

			expect(mockComplete).toHaveBeenCalledWith("appt-123");
			expect(result).toEqual(mockResponse);
		});

		it("should return appointment response with completed status", async () => {
			const mockResponse = {
				id: "appt-456",
				status: "completed" as const,
				completedAt: "2024-01-15T10:00:00Z",
			};
			const mockComplete = vi.fn().mockResolvedValue(mockResponse);
			vi.mocked(
				appointmentLifecycleApiModule.appointmentLifecycleApi,
			).complete = mockComplete;

			const result = await appointmentLifecycleRepository.complete("appt-456");

			expect(result.status).toBe("completed");
		});
	});

	describe("setModality", () => {
		it("should call appointmentLifecycleApi.setModality with id and modality data", async () => {
			const mockResponse = {
				id: "appt-123",
				modality: "TELEHEALTH" as const,
			};
			const modalityData = {
				modality: "TELEHEALTH" as const,
			};
			const mockSetModality = vi.fn().mockResolvedValue(mockResponse);
			vi.mocked(
				appointmentLifecycleApiModule.appointmentLifecycleApi,
			).setModality = mockSetModality;

			const result = await appointmentLifecycleRepository.setModality(
				"appt-123",
				modalityData,
			);

			expect(mockSetModality).toHaveBeenCalledWith("appt-123", modalityData);
			expect(result).toEqual(mockResponse);
		});

		it("should handle in-person modality", async () => {
			const mockResponse = {
				id: "appt-789",
				modality: "IN_PERSON" as const,
			};
			const modalityData = {
				modality: "IN_PERSON" as const,
			};
			const mockSetModality = vi.fn().mockResolvedValue(mockResponse);
			vi.mocked(
				appointmentLifecycleApiModule.appointmentLifecycleApi,
			).setModality = mockSetModality;

			const result = await appointmentLifecycleRepository.setModality(
				"appt-789",
				modalityData,
			);

			expect(result.modality).toBe("IN_PERSON");
		});

		it("should propagate modality API errors", async () => {
			const error = new Error("Invalid modality");
			const mockSetModality = vi.fn().mockRejectedValue(error);
			vi.mocked(
				appointmentLifecycleApiModule.appointmentLifecycleApi,
			).setModality = mockSetModality;

			await expect(
				appointmentLifecycleRepository.setModality("appt-999", {
					modality: "INVALID" as never,
				}),
			).rejects.toThrow("Invalid modality");
		});
	});
});
