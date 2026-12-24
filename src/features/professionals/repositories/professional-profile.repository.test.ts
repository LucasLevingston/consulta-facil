import { beforeEach, describe, expect, it, vi } from "vitest";
import * as professionalProfileApiModule from "@/lib/api/professionals/professional-profile.api";
import { professionalProfileRepository } from "./professional-profile.repository";

vi.mock("@/lib/api/professionals/professional-profile.api");

describe("professionalProfileRepository", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	describe("update", () => {
		it("should call professionalProfileApi.update with professional id and data", async () => {
			const mockResponse = {
				id: "prof-123",
				name: "Dr. Silva",
				specialties: ["Cardiology"],
			};
			const updateData = {
				name: "Dr. Silva",
				specialties: ["Cardiology"],
			};
			const mockUpdate = vi.fn().mockResolvedValue(mockResponse);
			vi.mocked(professionalProfileApiModule.professionalProfileApi).update =
				mockUpdate;

			const result = await professionalProfileRepository.update(
				"prof-123",
				updateData as never,
			);

			expect(mockUpdate).toHaveBeenCalledWith("prof-123", updateData);
			expect(result.id).toBe("prof-123");
		});

		it("should propagate update errors", async () => {
			const error = new Error("Invalid professional data");
			const mockUpdate = vi.fn().mockRejectedValue(error);
			vi.mocked(professionalProfileApiModule.professionalProfileApi).update =
				mockUpdate;

			await expect(
				professionalProfileRepository.update("prof-invalid", {} as never),
			).rejects.toThrow("Invalid professional data");
		});
	});

	describe("delete", () => {
		it("should call professionalProfileApi.delete with professional id", async () => {
			const mockDelete = vi.fn().mockResolvedValue(undefined);
			vi.mocked(professionalProfileApiModule.professionalProfileApi).delete =
				mockDelete;

			await professionalProfileRepository.delete("prof-456");

			expect(mockDelete).toHaveBeenCalledWith("prof-456");
		});

		it("should handle deletion errors", async () => {
			const error = new Error("Professional not found");
			const mockDelete = vi.fn().mockRejectedValue(error);
			vi.mocked(professionalProfileApiModule.professionalProfileApi).delete =
				mockDelete;

			await expect(
				professionalProfileRepository.delete("prof-invalid"),
			).rejects.toThrow("Professional not found");
		});
	});

	describe("updateBio", () => {
		it("should call professionalProfileApi.updateBio with bio data", async () => {
			const mockResponse = {
				id: "prof-123",
				bio: "Expert in cardiology with 15 years of experience",
				name: "Dr. Silva",
			};
			const bioData = {
				bio: "Expert in cardiology with 15 years of experience",
			};
			const mockUpdateBio = vi.fn().mockResolvedValue(mockResponse);
			vi.mocked(professionalProfileApiModule.professionalProfileApi).updateBio =
				mockUpdateBio;

			const result = await professionalProfileRepository.updateBio(
				bioData as never,
			);

			expect(mockUpdateBio).toHaveBeenCalledWith(bioData);
			expect(result.bio).toBe(
				"Expert in cardiology with 15 years of experience",
			);
		});

		it("should handle empty bio", async () => {
			const mockResponse = {
				id: "prof-123",
				bio: "",
				name: "Dr. Silva",
			};
			const mockUpdateBio = vi.fn().mockResolvedValue(mockResponse);
			vi.mocked(professionalProfileApiModule.professionalProfileApi).updateBio =
				mockUpdateBio;

			const result = await professionalProfileRepository.updateBio({
				bio: "",
			} as never);

			expect(result.bio).toBe("");
		});
	});

	describe("updateSocialLinks", () => {
		it("should call professionalProfileApi.updateSocialLinks with social data", async () => {
			const mockResponse = {
				id: "prof-123",
				socialLinks: {
					linkedin: "https://linkedin.com/in/drsilva",
					instagram: "https://instagram.com/drsilva",
				},
				name: "Dr. Silva",
			};
			const socialData = {
				linkedin: "https://linkedin.com/in/drsilva",
				instagram: "https://instagram.com/drsilva",
			};
			const mockUpdateSocialLinks = vi.fn().mockResolvedValue(mockResponse);
			vi.mocked(
				professionalProfileApiModule.professionalProfileApi,
			).updateSocialLinks = mockUpdateSocialLinks;

			const result = await professionalProfileRepository.updateSocialLinks(
				socialData as never,
			);

			expect(mockUpdateSocialLinks).toHaveBeenCalledWith(socialData);
			expect(result.socialLinks).toEqual({
				linkedin: "https://linkedin.com/in/drsilva",
				instagram: "https://instagram.com/drsilva",
			});
		});
	});

	describe("updateCouncil", () => {
		it("should call professionalProfileApi.updateCouncil with council data", async () => {
			const mockResponse = {
				id: "prof-123",
				councilRegistration: "CRM123456/SP",
				name: "Dr. Silva",
			};
			const councilData = {
				councilRegistration: "CRM123456/SP",
			};
			const mockUpdateCouncil = vi.fn().mockResolvedValue(mockResponse);
			vi.mocked(
				professionalProfileApiModule.professionalProfileApi,
			).updateCouncil = mockUpdateCouncil;

			const result = await professionalProfileRepository.updateCouncil(
				councilData as never,
			);

			expect(mockUpdateCouncil).toHaveBeenCalledWith(councilData);
			expect(result.councilRegistration).toBe("CRM123456/SP");
		});

		it("should propagate council validation errors", async () => {
			const error = new Error("Invalid council registration format");
			const mockUpdateCouncil = vi.fn().mockRejectedValue(error);
			vi.mocked(
				professionalProfileApiModule.professionalProfileApi,
			).updateCouncil = mockUpdateCouncil;

			await expect(
				professionalProfileRepository.updateCouncil({
					councilRegistration: "invalid",
				} as never),
			).rejects.toThrow("Invalid council registration format");
		});
	});

	describe("updateAddress", () => {
		it("should call professionalProfileApi.updateAddress with address data", async () => {
			const mockResponse = {
				id: "prof-123",
				address: {
					street: "Rua Principal 123",
					city: "São Paulo",
					state: "SP",
					zipCode: "01234-567",
				},
				name: "Dr. Silva",
			};
			const addressData = {
				street: "Rua Principal 123",
				city: "São Paulo",
				state: "SP",
				zipCode: "01234-567",
			};
			const mockUpdateAddress = vi.fn().mockResolvedValue(mockResponse);
			vi.mocked(
				professionalProfileApiModule.professionalProfileApi,
			).updateAddress = mockUpdateAddress;

			const result = await professionalProfileRepository.updateAddress(
				addressData as never,
			);

			expect(mockUpdateAddress).toHaveBeenCalledWith(addressData);
			expect(result.address.city).toBe("São Paulo");
		});

		it("should handle address update errors", async () => {
			const error = new Error("Invalid address");
			const mockUpdateAddress = vi.fn().mockRejectedValue(error);
			vi.mocked(
				professionalProfileApiModule.professionalProfileApi,
			).updateAddress = mockUpdateAddress;

			await expect(
				professionalProfileRepository.updateAddress({
					street: "",
				} as never),
			).rejects.toThrow("Invalid address");
		});
	});
});
