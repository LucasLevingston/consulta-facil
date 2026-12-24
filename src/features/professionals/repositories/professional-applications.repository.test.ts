import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/api/professionals/my-professional-profile.api", () => ({
	getMyProfessionalProfileApi: vi.fn(),
}));

vi.mock("@/lib/api/professionals/professional-applications.api", () => ({
	professionalApplicationsApi: {
		create: vi.fn(),
		getPendingApplications: vi.fn(),
		getApplicationStatus: vi.fn(),
		approve: vi.fn(),
		reject: vi.fn(),
	},
}));

import { getMyProfessionalProfileApi } from "@/lib/api/professionals/my-professional-profile.api";
import { professionalApplicationsApi } from "@/lib/api/professionals/professional-applications.api";
import { professionalApplicationsRepository } from "./professional-applications.repository";

const mockGetMyProfessionalProfileApi = vi.mocked(getMyProfessionalProfileApi);
const mockCreate = vi.mocked(professionalApplicationsApi.create);
const mockGetPendingApplications = vi.mocked(
	professionalApplicationsApi.getPendingApplications,
);
const mockGetApplicationStatus = vi.mocked(
	professionalApplicationsApi.getApplicationStatus,
);
const mockApprove = vi.mocked(professionalApplicationsApi.approve);
const mockReject = vi.mocked(professionalApplicationsApi.reject);

const mockProfessional = {
	id: "prof-1",
	name: "Dr. John",
	status: "PENDING",
};

describe("professionalApplicationsRepository", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	describe("create", () => {
		it("should create professional application", async () => {
			const createData = { name: "Dr. Jane", specialization: "Cardiology" };
			mockCreate.mockResolvedValueOnce({
				...mockProfessional,
				name: "Dr. Jane",
			});
			const result = await professionalApplicationsRepository.create(
				createData as never,
			);
			expect(mockCreate).toHaveBeenCalledWith(createData);
			expect(result.name).toBe("Dr. Jane");
		});

		it("should return created professional response", async () => {
			const createData = { name: "Dr. Test" };
			mockCreate.mockResolvedValueOnce(mockProfessional);
			const result = await professionalApplicationsRepository.create(
				createData as never,
			);
			expect(result.id).toBe("prof-1");
		});

		it("should handle creation errors", async () => {
			mockCreate.mockRejectedValueOnce(new Error("Invalid application"));
			await expect(
				professionalApplicationsRepository.create({} as never),
			).rejects.toThrow("Invalid application");
		});

		it("should handle duplicate applications", async () => {
			mockCreate.mockRejectedValueOnce(
				new Error("Professional already exists"),
			);
			await expect(
				professionalApplicationsRepository.create({
					name: "Dr. John",
				} as never),
			).rejects.toThrow("Professional already exists");
		});
	});

	describe("getPendingApplications", () => {
		it("should fetch pending applications with default pagination", async () => {
			const mockPage = {
				content: [mockProfessional],
				totalElements: 1,
				page: 0,
				size: 20,
			};
			mockGetPendingApplications.mockResolvedValueOnce(mockPage as never);
			const result =
				await professionalApplicationsRepository.getPendingApplications();
			expect(mockGetPendingApplications).toHaveBeenCalledWith(0, 20);
			expect(result.content).toHaveLength(1);
		});

		it("should fetch pending applications with custom pagination", async () => {
			const mockPage = {
				content: [mockProfessional],
				totalElements: 1,
				page: 2,
				size: 50,
			};
			mockGetPendingApplications.mockResolvedValueOnce(mockPage as never);
			await professionalApplicationsRepository.getPendingApplications(2, 50);
			expect(mockGetPendingApplications).toHaveBeenCalledWith(2, 50);
		});

		it("should return empty list when no pending applications", async () => {
			const mockPage = {
				content: [],
				totalElements: 0,
				page: 0,
				size: 20,
			};
			mockGetPendingApplications.mockResolvedValueOnce(mockPage as never);
			const result =
				await professionalApplicationsRepository.getPendingApplications();
			expect(result.content).toEqual([]);
		});

		it("should handle API errors", async () => {
			mockGetPendingApplications.mockRejectedValueOnce(
				new Error("Failed to fetch applications"),
			);
			await expect(
				professionalApplicationsRepository.getPendingApplications(),
			).rejects.toThrow("Failed to fetch applications");
		});

		it("should return multiple pending applications", async () => {
			const mockPage = {
				content: [
					{ ...mockProfessional, id: "prof-1" },
					{ ...mockProfessional, id: "prof-2" },
				],
				totalElements: 2,
			};
			mockGetPendingApplications.mockResolvedValueOnce(mockPage as never);
			const result =
				await professionalApplicationsRepository.getPendingApplications();
			expect(result.content).toHaveLength(2);
		});
	});

	describe("getApplicationStatus", () => {
		it("should fetch current application status", async () => {
			mockGetApplicationStatus.mockResolvedValueOnce(mockProfessional);
			const result =
				await professionalApplicationsRepository.getApplicationStatus();
			expect(mockGetApplicationStatus).toHaveBeenCalled();
			expect(result.status).toBe("PENDING");
		});

		it("should return professional with status", async () => {
			mockGetApplicationStatus.mockResolvedValueOnce({
				...mockProfessional,
				status: "APPROVED",
			});
			const result =
				await professionalApplicationsRepository.getApplicationStatus();
			expect(result.status).toBe("APPROVED");
		});

		it("should handle no application status", async () => {
			mockGetApplicationStatus.mockRejectedValueOnce(
				new Error("No application found"),
			);
			await expect(
				professionalApplicationsRepository.getApplicationStatus(),
			).rejects.toThrow("No application found");
		});
	});

	describe("approve", () => {
		it("should approve professional application", async () => {
			const approvedResponse = {
				...mockProfessional,
				status: "APPROVED",
			};
			mockApprove.mockResolvedValueOnce(approvedResponse);
			const result = await professionalApplicationsRepository.approve("prof-1");
			expect(mockApprove).toHaveBeenCalledWith("prof-1");
			expect(result.status).toBe("APPROVED");
		});

		it("should return approved professional", async () => {
			mockApprove.mockResolvedValueOnce({
				id: "prof-1",
				name: "Dr. John",
				status: "APPROVED",
			});
			const result = await professionalApplicationsRepository.approve("prof-1");
			expect(result.id).toBe("prof-1");
		});

		it("should handle approval errors", async () => {
			mockApprove.mockRejectedValueOnce(new Error("Cannot approve"));
			await expect(
				professionalApplicationsRepository.approve("prof-1"),
			).rejects.toThrow("Cannot approve");
		});

		it("should handle non-existent professional", async () => {
			mockApprove.mockRejectedValueOnce(new Error("Professional not found"));
			await expect(
				professionalApplicationsRepository.approve("invalid-prof"),
			).rejects.toThrow("Professional not found");
		});
	});

	describe("reject", () => {
		it("should reject professional application", async () => {
			const rejectedResponse = {
				...mockProfessional,
				status: "REJECTED",
			};
			mockReject.mockResolvedValueOnce(rejectedResponse);
			const result = await professionalApplicationsRepository.reject("prof-1");
			expect(mockReject).toHaveBeenCalledWith("prof-1");
			expect(result.status).toBe("REJECTED");
		});

		it("should return rejected professional", async () => {
			mockReject.mockResolvedValueOnce({
				id: "prof-1",
				name: "Dr. John",
				status: "REJECTED",
			});
			const result = await professionalApplicationsRepository.reject("prof-1");
			expect(result.status).toBe("REJECTED");
		});

		it("should handle rejection errors", async () => {
			mockReject.mockRejectedValueOnce(new Error("Cannot reject"));
			await expect(
				professionalApplicationsRepository.reject("prof-1"),
			).rejects.toThrow("Cannot reject");
		});

		it("should handle authorization errors", async () => {
			mockReject.mockRejectedValueOnce(new Error("Unauthorized"));
			await expect(
				professionalApplicationsRepository.reject("prof-1"),
			).rejects.toThrow("Unauthorized");
		});
	});

	describe("getMyProfile", () => {
		it("should fetch current professional profile", async () => {
			mockGetMyProfessionalProfileApi.mockResolvedValueOnce(mockProfessional);
			const result = await professionalApplicationsRepository.getMyProfile();
			expect(mockGetMyProfessionalProfileApi).toHaveBeenCalled();
			expect(result.id).toBe("prof-1");
		});

		it("should return professional profile data", async () => {
			mockGetMyProfessionalProfileApi.mockResolvedValueOnce({
				id: "prof-1",
				name: "Dr. John",
				email: "john@example.com",
			});
			const result = await professionalApplicationsRepository.getMyProfile();
			expect(result.email).toBe("john@example.com");
		});

		it("should handle authentication errors", async () => {
			mockGetMyProfessionalProfileApi.mockRejectedValueOnce(
				new Error("Unauthorized"),
			);
			await expect(
				professionalApplicationsRepository.getMyProfile(),
			).rejects.toThrow("Unauthorized");
		});

		it("should handle profile not found", async () => {
			mockGetMyProfessionalProfileApi.mockRejectedValueOnce(
				new Error("Profile not found"),
			);
			await expect(
				professionalApplicationsRepository.getMyProfile(),
			).rejects.toThrow("Profile not found");
		});
	});
});
