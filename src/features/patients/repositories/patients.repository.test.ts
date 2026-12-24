import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/api/patients/patient-documents.api", () => ({
	patientDocumentsApi: {
		listDocuments: vi.fn(),
		uploadDocument: vi.fn(),
		deleteDocument: vi.fn(),
	},
}));

vi.mock("@/lib/api/patients/patient-emergency-contacts.api", () => ({
	patientEmergencyContactsApi: {
		listEmergencyContacts: vi.fn(),
		addEmergencyContact: vi.fn(),
		updateEmergencyContact: vi.fn(),
		deleteEmergencyContact: vi.fn(),
	},
}));

vi.mock("@/lib/api/patients/patient-health.api", () => ({
	patientHealthApi: {
		getMedicalRecords: vi.fn(),
		updateMedicalRecords: vi.fn(),
	},
}));

vi.mock("@/lib/api/patients/patient-profile.api", () => ({
	patientProfileApi: {
		getMyProfile: vi.fn(),
		getProfile: vi.fn(),
		updateMyProfile: vi.fn(),
		getProfessionalPatients: vi.fn(),
		getAll: vi.fn(),
	},
}));

vi.mock("@/lib/api/patients/patient-vaccines.api", () => ({
	patientVaccinesApi: {
		listVaccines: vi.fn(),
		addVaccine: vi.fn(),
		deleteVaccine: vi.fn(),
	},
}));

import { patientDocumentsApi } from "@/lib/api/patients/patient-documents.api";
import { patientEmergencyContactsApi } from "@/lib/api/patients/patient-emergency-contacts.api";
import { patientHealthApi } from "@/lib/api/patients/patient-health.api";
import { patientProfileApi } from "@/lib/api/patients/patient-profile.api";
import { patientVaccinesApi } from "@/lib/api/patients/patient-vaccines.api";
import { patientsRepository } from "./patients.repository";

describe("patientsRepository", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	describe("getMyProfile", () => {
		it("should fetch current patient profile", async () => {
			const mockProfile = { id: "p-1", name: "John Doe" };
			vi.mocked(patientProfileApi.getMyProfile).mockResolvedValueOnce(
				mockProfile as never,
			);
			const result = await patientsRepository.getMyProfile();
			expect(vi.mocked(patientProfileApi.getMyProfile)).toHaveBeenCalled();
			expect(result).toEqual(mockProfile);
		});

		it("should handle API errors", async () => {
			vi.mocked(patientProfileApi.getMyProfile).mockRejectedValueOnce(
				new Error("Unauthorized"),
			);
			await expect(patientsRepository.getMyProfile()).rejects.toThrow(
				"Unauthorized",
			);
		});
	});

	describe("getProfile", () => {
		it("should fetch patient profile by user id", async () => {
			const mockProfile = { id: "p-2", name: "Jane Smith" };
			vi.mocked(patientProfileApi.getProfile).mockResolvedValueOnce(
				mockProfile as never,
			);
			const result = await patientsRepository.getProfile("p-2");
			expect(vi.mocked(patientProfileApi.getProfile)).toHaveBeenCalledWith(
				"p-2",
			);
			expect(result).toEqual(mockProfile);
		});

		it("should handle not found errors", async () => {
			vi.mocked(patientProfileApi.getProfile).mockRejectedValueOnce(
				new Error("Patient not found"),
			);
			await expect(patientsRepository.getProfile("invalid")).rejects.toThrow(
				"Patient not found",
			);
		});
	});

	describe("updateMyProfile", () => {
		it("should update current patient profile", async () => {
			const updateData = { name: "Updated Name" };
			const mockUpdated = { id: "p-1", name: "Updated Name" };
			vi.mocked(patientProfileApi.updateMyProfile).mockResolvedValueOnce(
				mockUpdated as never,
			);
			const result = await patientsRepository.updateMyProfile(
				updateData as never,
			);
			expect(vi.mocked(patientProfileApi.updateMyProfile)).toHaveBeenCalledWith(
				updateData,
			);
			expect(result.name).toBe("Updated Name");
		});
	});

	describe("getProfessionalPatients", () => {
		it("should fetch patients for a professional", async () => {
			const mockParams = { page: 0, size: 10 };
			const mockPage = {
				content: [{ id: "p-1", name: "Patient 1" }],
				totalElements: 1,
			};
			vi.mocked(
				patientProfileApi.getProfessionalPatients,
			).mockResolvedValueOnce(mockPage as never);
			const result = await patientsRepository.getProfessionalPatients(
				"prof-1",
				mockParams as never,
			);
			expect(
				vi.mocked(patientProfileApi.getProfessionalPatients),
			).toHaveBeenCalledWith("prof-1", mockParams);
			expect(result.totalElements).toBe(1);
		});

		it("should handle empty patient list", async () => {
			const mockParams = { page: 0, size: 10 };
			const mockPage = { content: [], totalElements: 0 };
			vi.mocked(
				patientProfileApi.getProfessionalPatients,
			).mockResolvedValueOnce(mockPage as never);
			const result = await patientsRepository.getProfessionalPatients(
				"prof-1",
				mockParams as never,
			);
			expect(result.content).toEqual([]);
		});
	});

	describe("getAllPatients", () => {
		it("should fetch all patients", async () => {
			const mockParams = { page: 0, size: 20 };
			const mockPage = {
				content: [
					{ id: "p-1", name: "Patient 1" },
					{ id: "p-2", name: "Patient 2" },
				],
				totalElements: 2,
			};
			vi.mocked(patientProfileApi.getAll).mockResolvedValueOnce(
				mockPage as never,
			);
			const result = await patientsRepository.getAllPatients(
				mockParams as never,
			);
			expect(vi.mocked(patientProfileApi.getAll)).toHaveBeenCalledWith(
				mockParams,
			);
			expect(result.content).toHaveLength(2);
		});
	});

	describe("getMedicalRecords", () => {
		it("should fetch medical records for patient", async () => {
			const mockRecords = { id: "mr-1", allergies: "Penicillin" };
			vi.mocked(patientHealthApi.getMedicalRecords).mockResolvedValueOnce(
				mockRecords as never,
			);
			const result = await patientsRepository.getMedicalRecords("p-1");
			expect(
				vi.mocked(patientHealthApi.getMedicalRecords),
			).toHaveBeenCalledWith("p-1");
			expect(result.allergies).toBe("Penicillin");
		});
	});

	describe("updateMedicalRecords", () => {
		it("should update medical records", async () => {
			const updateData = { allergies: "Shellfish" };
			const mockUpdated = { id: "mr-1", allergies: "Shellfish" };
			vi.mocked(patientHealthApi.updateMedicalRecords).mockResolvedValueOnce(
				mockUpdated as never,
			);
			const result = await patientsRepository.updateMedicalRecords(
				"p-1",
				updateData as never,
			);
			expect(
				vi.mocked(patientHealthApi.updateMedicalRecords),
			).toHaveBeenCalledWith("p-1", updateData);
			expect(result.allergies).toBe("Shellfish");
		});
	});

	describe("listEmergencyContacts", () => {
		it("should list all emergency contacts", async () => {
			const mockContacts = [{ id: "ec-1", name: "John", phone: "123" }];
			vi.mocked(
				patientEmergencyContactsApi.listEmergencyContacts,
			).mockResolvedValueOnce(mockContacts as never);
			const result = await patientsRepository.listEmergencyContacts();
			expect(result).toEqual(mockContacts);
		});

		it("should return empty list when no contacts", async () => {
			vi.mocked(
				patientEmergencyContactsApi.listEmergencyContacts,
			).mockResolvedValueOnce([]);
			const result = await patientsRepository.listEmergencyContacts();
			expect(result).toEqual([]);
		});
	});

	describe("addEmergencyContact", () => {
		it("should add new emergency contact", async () => {
			const contactData = { name: "John", phone: "123" };
			const mockAdded = { id: "ec-1", ...contactData };
			vi.mocked(
				patientEmergencyContactsApi.addEmergencyContact,
			).mockResolvedValueOnce(mockAdded as never);
			const result = await patientsRepository.addEmergencyContact(
				contactData as never,
			);
			expect(result.id).toBe("ec-1");
		});
	});

	describe("updateEmergencyContact", () => {
		it("should update emergency contact", async () => {
			const updateData = { name: "Jane" };
			const mockUpdated = { id: "ec-1", ...updateData };
			vi.mocked(
				patientEmergencyContactsApi.updateEmergencyContact,
			).mockResolvedValueOnce(mockUpdated as never);
			const result = await patientsRepository.updateEmergencyContact(
				"ec-1",
				updateData as never,
			);
			expect(result.name).toBe("Jane");
		});
	});

	describe("deleteEmergencyContact", () => {
		it("should delete emergency contact", async () => {
			vi.mocked(
				patientEmergencyContactsApi.deleteEmergencyContact,
			).mockResolvedValueOnce(undefined);
			await patientsRepository.deleteEmergencyContact("ec-1");
			expect(
				vi.mocked(patientEmergencyContactsApi.deleteEmergencyContact),
			).toHaveBeenCalledWith("ec-1");
		});
	});

	describe("listVaccines", () => {
		it("should list all vaccines", async () => {
			const mockVaccines = [{ id: "v-1", name: "COVID-19" }];
			vi.mocked(patientVaccinesApi.listVaccines).mockResolvedValueOnce(
				mockVaccines as never,
			);
			const result = await patientsRepository.listVaccines();
			expect(result).toEqual(mockVaccines);
		});

		it("should return empty list when no vaccines", async () => {
			vi.mocked(patientVaccinesApi.listVaccines).mockResolvedValueOnce([]);
			const result = await patientsRepository.listVaccines();
			expect(result).toEqual([]);
		});
	});

	describe("addVaccine", () => {
		it("should add new vaccine", async () => {
			const vaccineData = { name: "Flu", date: "2026-01-01" };
			const mockAdded = { id: "v-1", ...vaccineData };
			vi.mocked(patientVaccinesApi.addVaccine).mockResolvedValueOnce(
				mockAdded as never,
			);
			const result = await patientsRepository.addVaccine(vaccineData as never);
			expect(result.id).toBe("v-1");
		});
	});

	describe("deleteVaccine", () => {
		it("should delete vaccine", async () => {
			vi.mocked(patientVaccinesApi.deleteVaccine).mockResolvedValueOnce(
				undefined,
			);
			await patientsRepository.deleteVaccine("v-1");
			expect(vi.mocked(patientVaccinesApi.deleteVaccine)).toHaveBeenCalledWith(
				"v-1",
			);
		});
	});

	describe("listDocuments", () => {
		it("should list all documents", async () => {
			const mockDocs = [{ id: "d-1", type: "ID" }];
			vi.mocked(patientDocumentsApi.listDocuments).mockResolvedValueOnce(
				mockDocs as never,
			);
			const result = await patientsRepository.listDocuments();
			expect(result).toEqual(mockDocs);
		});
	});

	describe("uploadDocument", () => {
		it("should upload document", async () => {
			const file = new File(["content"], "test.pdf");
			const mockUploaded = { id: "d-1", type: "ID", url: "http://..." };
			vi.mocked(patientDocumentsApi.uploadDocument).mockResolvedValueOnce(
				mockUploaded as never,
			);
			const result = await patientsRepository.uploadDocument(
				file,
				"ID" as never,
			);
			expect(result.id).toBe("d-1");
		});
	});

	describe("deleteDocument", () => {
		it("should delete document", async () => {
			vi.mocked(patientDocumentsApi.deleteDocument).mockResolvedValueOnce(
				undefined,
			);
			await patientsRepository.deleteDocument("d-1");
			expect(
				vi.mocked(patientDocumentsApi.deleteDocument),
			).toHaveBeenCalledWith("d-1");
		});
	});
});
