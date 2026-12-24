import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/api/professionals/professional-portfolio.api", () => ({
	professionalPortfolioApi: {
		addEducation: vi.fn(),
		updateEducation: vi.fn(),
		deleteEducation: vi.fn(),
		addExperience: vi.fn(),
		updateExperience: vi.fn(),
		deleteExperience: vi.fn(),
		addCertificate: vi.fn(),
		updateCertificate: vi.fn(),
		deleteCertificate: vi.fn(),
	},
}));

import { professionalPortfolioApi } from "@/lib/api/professionals/professional-portfolio.api";
import { professionalPortfolioRepository } from "./professional-portfolio.repository";

const mockAddEducation = vi.mocked(professionalPortfolioApi.addEducation);
const mockUpdateEducation = vi.mocked(professionalPortfolioApi.updateEducation);
const mockDeleteEducation = vi.mocked(professionalPortfolioApi.deleteEducation);
const mockAddExperience = vi.mocked(professionalPortfolioApi.addExperience);
const mockUpdateExperience = vi.mocked(
	professionalPortfolioApi.updateExperience,
);
const mockDeleteExperience = vi.mocked(
	professionalPortfolioApi.deleteExperience,
);
const mockAddCertificate = vi.mocked(professionalPortfolioApi.addCertificate);
const mockUpdateCertificate = vi.mocked(
	professionalPortfolioApi.updateCertificate,
);
const mockDeleteCertificate = vi.mocked(
	professionalPortfolioApi.deleteCertificate,
);

const mockProfessionalResponse = {
	id: "prof-1",
	name: "Dr. John",
	education: [],
	experience: [],
	certificates: [],
};

describe("professionalPortfolioRepository", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	describe("addEducation", () => {
		it("should add education to portfolio", async () => {
			const educationData = {
				institution: "Medical University",
				course: "Medicine",
				startYear: 2010,
				endYear: 2015,
			};
			mockAddEducation.mockResolvedValueOnce(mockProfessionalResponse);
			const result = await professionalPortfolioRepository.addEducation(
				educationData as never,
			);
			expect(mockAddEducation).toHaveBeenCalledWith(educationData);
			expect(result.id).toBe("prof-1");
		});

		it("should return professional response", async () => {
			const educationData = {
				institution: "University",
				course: "Cardiology",
				startYear: 2012,
			};
			mockAddEducation.mockResolvedValueOnce(mockProfessionalResponse);
			const result = await professionalPortfolioRepository.addEducation(
				educationData as never,
			);
			expect(result).toBeDefined();
		});

		it("should handle education errors", async () => {
			mockAddEducation.mockRejectedValueOnce(new Error("Invalid education"));
			await expect(
				professionalPortfolioRepository.addEducation({} as never),
			).rejects.toThrow("Invalid education");
		});
	});

	describe("updateEducation", () => {
		it("should update education entry", async () => {
			const educationData = {
				institution: "Updated University",
				course: "Advanced Cardiology",
				startYear: 2010,
				endYear: 2016,
			};
			mockUpdateEducation.mockResolvedValueOnce(mockProfessionalResponse);
			const result = await professionalPortfolioRepository.updateEducation(
				"edu-1",
				educationData as never,
			);
			expect(mockUpdateEducation).toHaveBeenCalledWith("edu-1", educationData);
			expect(result.id).toBe("prof-1");
		});

		it("should handle update errors", async () => {
			mockUpdateEducation.mockRejectedValueOnce(
				new Error("Education not found"),
			);
			await expect(
				professionalPortfolioRepository.updateEducation(
					"invalid-edu",
					{} as never,
				),
			).rejects.toThrow("Education not found");
		});
	});

	describe("deleteEducation", () => {
		it("should delete education entry", async () => {
			mockDeleteEducation.mockResolvedValueOnce(mockProfessionalResponse);
			const result =
				await professionalPortfolioRepository.deleteEducation("edu-1");
			expect(mockDeleteEducation).toHaveBeenCalledWith("edu-1");
			expect(result.id).toBe("prof-1");
		});

		it("should handle deletion errors", async () => {
			mockDeleteEducation.mockRejectedValueOnce(
				new Error("Cannot delete education"),
			);
			await expect(
				professionalPortfolioRepository.deleteEducation("edu-1"),
			).rejects.toThrow("Cannot delete education");
		});

		it("should handle non-existent education", async () => {
			mockDeleteEducation.mockRejectedValueOnce(
				new Error("Education not found"),
			);
			await expect(
				professionalPortfolioRepository.deleteEducation("invalid"),
			).rejects.toThrow("Education not found");
		});
	});

	describe("addExperience", () => {
		it("should add experience to portfolio", async () => {
			const experienceData = {
				position: "Cardiologist",
				institution: "Hospital",
				startYear: 2015,
				endYear: 2020,
				description: "Specialized in cardiac care",
			};
			mockAddExperience.mockResolvedValueOnce(mockProfessionalResponse);
			const result = await professionalPortfolioRepository.addExperience(
				experienceData as never,
			);
			expect(mockAddExperience).toHaveBeenCalledWith(experienceData);
			expect(result.id).toBe("prof-1");
		});

		it("should handle required fields validation", async () => {
			mockAddExperience.mockRejectedValueOnce(
				new Error("Position and institution required"),
			);
			await expect(
				professionalPortfolioRepository.addExperience({} as never),
			).rejects.toThrow("Position and institution required");
		});

		it("should handle year validation errors", async () => {
			mockAddExperience.mockRejectedValueOnce(
				new Error("Start year must be valid"),
			);
			await expect(
				professionalPortfolioRepository.addExperience({
					position: "Doctor",
					institution: "Hospital",
					startYear: 1800,
				} as never),
			).rejects.toThrow("Start year must be valid");
		});
	});

	describe("updateExperience", () => {
		it("should update experience entry", async () => {
			const experienceData = {
				position: "Senior Cardiologist",
				institution: "Hospital",
				startYear: 2015,
				endYear: 2023,
			};
			mockUpdateExperience.mockResolvedValueOnce(mockProfessionalResponse);
			const result = await professionalPortfolioRepository.updateExperience(
				"exp-1",
				experienceData as never,
			);
			expect(mockUpdateExperience).toHaveBeenCalledWith(
				"exp-1",
				experienceData,
			);
			expect(result.id).toBe("prof-1");
		});

		it("should handle update errors", async () => {
			mockUpdateExperience.mockRejectedValueOnce(
				new Error("Experience not found"),
			);
			await expect(
				professionalPortfolioRepository.updateExperience(
					"invalid-exp",
					{} as never,
				),
			).rejects.toThrow("Experience not found");
		});
	});

	describe("deleteExperience", () => {
		it("should delete experience entry", async () => {
			mockDeleteExperience.mockResolvedValueOnce(mockProfessionalResponse);
			const result =
				await professionalPortfolioRepository.deleteExperience("exp-1");
			expect(mockDeleteExperience).toHaveBeenCalledWith("exp-1");
			expect(result.id).toBe("prof-1");
		});

		it("should handle deletion errors", async () => {
			mockDeleteExperience.mockRejectedValueOnce(
				new Error("Cannot delete experience"),
			);
			await expect(
				professionalPortfolioRepository.deleteExperience("exp-1"),
			).rejects.toThrow("Cannot delete experience");
		});
	});

	describe("addCertificate", () => {
		it("should add certificate to portfolio", async () => {
			const certificateData = {
				name: "Advanced Cardiac Care",
				issuer: "Medical Board",
				issueDate: "2020-01-15",
				expiryDate: "2025-01-15",
			};
			mockAddCertificate.mockResolvedValueOnce(mockProfessionalResponse);
			const result = await professionalPortfolioRepository.addCertificate(
				certificateData as never,
			);
			expect(mockAddCertificate).toHaveBeenCalledWith(certificateData);
			expect(result.id).toBe("prof-1");
		});

		it("should handle certificate validation", async () => {
			mockAddCertificate.mockRejectedValueOnce(
				new Error("Certificate name required"),
			);
			await expect(
				professionalPortfolioRepository.addCertificate({} as never),
			).rejects.toThrow("Certificate name required");
		});

		it("should handle date validation", async () => {
			mockAddCertificate.mockRejectedValueOnce(
				new Error("Invalid certificate dates"),
			);
			await expect(
				professionalPortfolioRepository.addCertificate({
					name: "Cert",
					issueDate: "2025-01-01",
					expiryDate: "2020-01-01",
				} as never),
			).rejects.toThrow("Invalid certificate dates");
		});
	});

	describe("updateCertificate", () => {
		it("should update certificate entry", async () => {
			const certificateData = {
				name: "Updated Certificate",
				issuer: "Board",
				issueDate: "2020-06-15",
			};
			mockUpdateCertificate.mockResolvedValueOnce(mockProfessionalResponse);
			const result = await professionalPortfolioRepository.updateCertificate(
				"cert-1",
				certificateData as never,
			);
			expect(mockUpdateCertificate).toHaveBeenCalledWith(
				"cert-1",
				certificateData,
			);
			expect(result.id).toBe("prof-1");
		});

		it("should handle update errors", async () => {
			mockUpdateCertificate.mockRejectedValueOnce(
				new Error("Certificate not found"),
			);
			await expect(
				professionalPortfolioRepository.updateCertificate(
					"invalid-cert",
					{} as never,
				),
			).rejects.toThrow("Certificate not found");
		});
	});

	describe("deleteCertificate", () => {
		it("should delete certificate entry", async () => {
			mockDeleteCertificate.mockResolvedValueOnce(mockProfessionalResponse);
			const result =
				await professionalPortfolioRepository.deleteCertificate("cert-1");
			expect(mockDeleteCertificate).toHaveBeenCalledWith("cert-1");
			expect(result.id).toBe("prof-1");
		});

		it("should handle deletion errors", async () => {
			mockDeleteCertificate.mockRejectedValueOnce(
				new Error("Cannot delete certificate"),
			);
			await expect(
				professionalPortfolioRepository.deleteCertificate("cert-1"),
			).rejects.toThrow("Cannot delete certificate");
		});

		it("should handle non-existent certificate", async () => {
			mockDeleteCertificate.mockRejectedValueOnce(
				new Error("Certificate not found"),
			);
			await expect(
				professionalPortfolioRepository.deleteCertificate("invalid"),
			).rejects.toThrow("Certificate not found");
		});
	});
});
