import { beforeEach, describe, expect, it, vi } from "vitest";
import * as professionalSettingsApiModule from "@/lib/api/professionals/professional-settings.api";
import * as professionalServicesApiModule from "@/lib/api/services/professional-services.api";
import { servicesRepository } from "./services.repository";

vi.mock("@/lib/api/professionals/professional-settings.api");
vi.mock("@/lib/api/services/professional-services.api");

describe("servicesRepository", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	describe("create", () => {
		it("should call professionalServicesApi.create with service data", async () => {
			const mockService = {
				id: "svc-123",
				name: "Consultation",
				duration: 60,
				active: true,
			};
			const serviceData = {
				name: "Consultation",
				duration: 60,
			};
			const mockCreate = vi.fn().mockResolvedValue(mockService);
			vi.mocked(professionalServicesApiModule.professionalServicesApi).create =
				mockCreate;

			const result = await servicesRepository.create(serviceData as never);

			expect(mockCreate).toHaveBeenCalledWith(serviceData);
			expect(result).toEqual(mockService);
		});
	});

	describe("getByProfessional", () => {
		it("should call professionalServicesApi.getByProfessional with professional id", async () => {
			const mockServices = [
				{
					id: "svc-1",
					name: "Consultation",
					duration: 60,
				},
				{
					id: "svc-2",
					name: "Follow-up",
					duration: 30,
				},
			];
			const mockGetByProfessional = vi.fn().mockResolvedValue(mockServices);
			vi.mocked(
				professionalServicesApiModule.professionalServicesApi,
			).getByProfessional = mockGetByProfessional;

			const result = await servicesRepository.getByProfessional("prof-123");

			expect(mockGetByProfessional).toHaveBeenCalledWith("prof-123");
			expect(result).toHaveLength(2);
		});
	});

	describe("update", () => {
		it("should call professionalServicesApi.update with service id and data", async () => {
			const mockUpdated = {
				id: "svc-123",
				name: "Updated Consultation",
				duration: 90,
				active: true,
			};
			const updateData = {
				name: "Updated Consultation",
				duration: 90,
			};
			const mockUpdate = vi.fn().mockResolvedValue(mockUpdated);
			vi.mocked(professionalServicesApiModule.professionalServicesApi).update =
				mockUpdate;

			const result = await servicesRepository.update(
				"svc-123",
				updateData as never,
			);

			expect(mockUpdate).toHaveBeenCalledWith("svc-123", updateData);
			expect(result.name).toBe("Updated Consultation");
		});
	});

	describe("deactivate", () => {
		it("should call professionalServicesApi.deactivate with service id", async () => {
			const mockDeactivate = vi.fn().mockResolvedValue(undefined);
			vi.mocked(
				professionalServicesApiModule.professionalServicesApi,
			).deactivate = mockDeactivate;

			await servicesRepository.deactivate("svc-456");

			expect(mockDeactivate).toHaveBeenCalledWith("svc-456");
		});
	});

	describe("setConsultationPrice", () => {
		it("should call professionalSettingsApi.setConsultationPrice with price", async () => {
			const mockSetPrice = vi.fn().mockResolvedValue({});
			vi.mocked(
				professionalSettingsApiModule.professionalSettingsApi,
			).setConsultationPrice = mockSetPrice;

			await servicesRepository.setConsultationPrice(150);

			expect(mockSetPrice).toHaveBeenCalledWith(150);
		});

		it("should handle decimal prices", async () => {
			const mockSetPrice = vi.fn().mockResolvedValue({});
			vi.mocked(
				professionalSettingsApiModule.professionalSettingsApi,
			).setConsultationPrice = mockSetPrice;

			await servicesRepository.setConsultationPrice(149.99);

			expect(mockSetPrice).toHaveBeenCalledWith(149.99);
		});

		it("should handle zero price", async () => {
			const mockSetPrice = vi.fn().mockResolvedValue({});
			vi.mocked(
				professionalSettingsApiModule.professionalSettingsApi,
			).setConsultationPrice = mockSetPrice;

			await servicesRepository.setConsultationPrice(0);

			expect(mockSetPrice).toHaveBeenCalledWith(0);
		});
	});

	describe("updatePaymentSettings", () => {
		it("should call professionalSettingsApi.updatePaymentSettings with settings data", async () => {
			const mockResponse = {
				id: "prof-123",
				paymentMethods: ["PIX", "CREDIT_CARD"],
			};
			const settingsData = {
				paymentMethods: ["PIX", "CREDIT_CARD"],
			};
			const mockUpdatePaymentSettings = vi.fn().mockResolvedValue(mockResponse);
			vi.mocked(
				professionalSettingsApiModule.professionalSettingsApi,
			).updatePaymentSettings = mockUpdatePaymentSettings;

			const result = await servicesRepository.updatePaymentSettings(
				settingsData as never,
			);

			expect(mockUpdatePaymentSettings).toHaveBeenCalledWith(settingsData);
			expect(result).toEqual(mockResponse);
		});

		it("should propagate payment settings errors", async () => {
			const error = new Error("Invalid payment method");
			const mockUpdatePaymentSettings = vi.fn().mockRejectedValue(error);
			vi.mocked(
				professionalSettingsApiModule.professionalSettingsApi,
			).updatePaymentSettings = mockUpdatePaymentSettings;

			await expect(
				servicesRepository.updatePaymentSettings({
					paymentMethods: ["INVALID"],
				} as never),
			).rejects.toThrow("Invalid payment method");
		});
	});
});
