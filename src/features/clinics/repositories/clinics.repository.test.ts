import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/api/clinics/clinic-queue.api", () => ({
	clinicQueueApi: {
		getQueue: vi.fn(),
	},
}));

vi.mock("@/lib/api/clinics/clinic-staff.api", () => ({
	clinicStaffApi: {
		getReceptionists: vi.fn(),
		inviteReceptionist: vi.fn(),
		removeReceptionist: vi.fn(),
	},
}));

vi.mock("@/lib/api/clinics/clinics.api", () => ({
	clinicsCrudApi: {
		getAll: vi.fn(),
		getById: vi.fn(),
		getMy: vi.fn(),
		getNearby: vi.fn(),
		create: vi.fn(),
		update: vi.fn(),
		addMember: vi.fn(),
		removeMember: vi.fn(),
	},
}));

import { clinicQueueApi } from "@/lib/api/clinics/clinic-queue.api";
import { clinicStaffApi } from "@/lib/api/clinics/clinic-staff.api";
import { clinicsCrudApi } from "@/lib/api/clinics/clinics.api";
import { clinicsRepository } from "./clinics.repository";

const mockGetAll = vi.mocked(clinicsCrudApi.getAll);
const mockGetById = vi.mocked(clinicsCrudApi.getById);
const mockGetMy = vi.mocked(clinicsCrudApi.getMy);
const mockGetNearby = vi.mocked(clinicsCrudApi.getNearby);
const mockCreate = vi.mocked(clinicsCrudApi.create);
const mockUpdate = vi.mocked(clinicsCrudApi.update);
const mockAddMember = vi.mocked(clinicsCrudApi.addMember);
const mockRemoveMember = vi.mocked(clinicsCrudApi.removeMember);
const mockGetReceptionists = vi.mocked(clinicStaffApi.getReceptionists);
const mockInviteReceptionist = vi.mocked(clinicStaffApi.inviteReceptionist);
const mockRemoveReceptionist = vi.mocked(clinicStaffApi.removeReceptionist);
const mockGetQueue = vi.mocked(clinicQueueApi.getQueue);

const mockClinic = {
	id: "clinic-1",
	name: "Clínica Test",
	email: "clinic@test.com",
	phone: "11999999999",
	address: "Rua Test, 123",
	city: "São Paulo",
	state: "SP",
	zipCode: "01234-567",
	latitude: -23.5505,
	longitude: -46.6333,
};

const mockReceptionist = {
	id: "receptionist-1",
	name: "Receptionist Name",
	email: "receptionist@test.com",
	phone: "11988888888",
};

const mockAppointment = {
	id: "apt-1",
	patientId: "p-1",
	professionalId: "prof-1",
	scheduledAt: "2026-05-20T10:00:00Z",
	status: "PENDING" as const,
};

describe("clinicsRepository", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	describe("getAll", () => {
		it("chama clinicsCrudApi.getAll e retorna lista de clínicas", async () => {
			const clinics = [mockClinic];
			mockGetAll.mockResolvedValueOnce(clinics);

			const result = await clinicsRepository.getAll();

			expect(mockGetAll).toHaveBeenCalled();
			expect(result).toEqual(clinics);
		});

		it("propagates erro do clinicsCrudApi.getAll", async () => {
			const error = new Error("API Error");
			mockGetAll.mockRejectedValueOnce(error);

			await expect(clinicsRepository.getAll()).rejects.toThrow("API Error");
		});
	});

	describe("getById", () => {
		it("chama clinicsCrudApi.getById com o id correto", async () => {
			mockGetById.mockResolvedValueOnce(mockClinic);

			const result = await clinicsRepository.getById("clinic-1");

			expect(mockGetById).toHaveBeenCalledWith("clinic-1");
			expect(result).toEqual(mockClinic);
		});

		it("propagates erro do clinicsCrudApi.getById", async () => {
			const error = new Error("Not Found");
			mockGetById.mockRejectedValueOnce(error);

			await expect(clinicsRepository.getById("clinic-1")).rejects.toThrow(
				"Not Found",
			);
		});
	});

	describe("getMy", () => {
		it("chama clinicsCrudApi.getMy e retorna clínicas do usuário", async () => {
			const userClinics = [mockClinic];
			mockGetMy.mockResolvedValueOnce(userClinics);

			const result = await clinicsRepository.getMy();

			expect(mockGetMy).toHaveBeenCalled();
			expect(result).toEqual(userClinics);
		});

		it("propagates erro do clinicsCrudApi.getMy", async () => {
			const error = new Error("Unauthorized");
			mockGetMy.mockRejectedValueOnce(error);

			await expect(clinicsRepository.getMy()).rejects.toThrow("Unauthorized");
		});
	});

	describe("getNearby", () => {
		it("chama clinicsCrudApi.getNearby com coordenadas e raio padrão (50km)", async () => {
			const nearbyClinics = [mockClinic];
			mockGetNearby.mockResolvedValueOnce(nearbyClinics);

			const result = await clinicsRepository.getNearby(-23.5505, -46.6333);

			expect(mockGetNearby).toHaveBeenCalledWith(-23.5505, -46.6333, 50);
			expect(result).toEqual(nearbyClinics);
		});

		it("chama clinicsCrudApi.getNearby com coordenadas e raio customizado", async () => {
			const nearbyClinics = [mockClinic];
			mockGetNearby.mockResolvedValueOnce(nearbyClinics);

			const result = await clinicsRepository.getNearby(-23.5505, -46.6333, 30);

			expect(mockGetNearby).toHaveBeenCalledWith(-23.5505, -46.6333, 30);
			expect(result).toEqual(nearbyClinics);
		});

		it("propagates erro do clinicsCrudApi.getNearby", async () => {
			const error = new Error("API Error");
			mockGetNearby.mockRejectedValueOnce(error);

			await expect(
				clinicsRepository.getNearby(-23.5505, -46.6333),
			).rejects.toThrow("API Error");
		});
	});

	describe("create", () => {
		it("chama clinicsCrudApi.create com dados corretos", async () => {
			const createData = {
				name: "New Clinic",
				email: "new@test.com",
				phone: "11999999999",
				address: "Rua New, 456",
				city: "São Paulo",
				state: "SP",
				zipCode: "01234-567",
			};
			mockCreate.mockResolvedValueOnce(mockClinic);

			const result = await clinicsRepository.create(createData);

			expect(mockCreate).toHaveBeenCalledWith(createData);
			expect(result).toEqual(mockClinic);
		});

		it("propagates erro do clinicsCrudApi.create", async () => {
			const error = new Error("Validation Error");
			mockCreate.mockRejectedValueOnce(error);

			await expect(clinicsRepository.create({} as never)).rejects.toThrow(
				"Validation Error",
			);
		});
	});

	describe("update", () => {
		it("chama clinicsCrudApi.update com id e dados corretos", async () => {
			const updateData = {
				name: "Updated Clinic",
				email: "updated@test.com",
				phone: "11999999999",
				address: "Rua Updated, 789",
				city: "São Paulo",
				state: "SP",
				zipCode: "01234-567",
			};
			const updatedClinic = { ...mockClinic, ...updateData };
			mockUpdate.mockResolvedValueOnce(updatedClinic);

			const result = await clinicsRepository.update("clinic-1", updateData);

			expect(mockUpdate).toHaveBeenCalledWith("clinic-1", updateData);
			expect(result).toEqual(updatedClinic);
		});

		it("propagates erro do clinicsCrudApi.update", async () => {
			const error = new Error("Not Found");
			mockUpdate.mockRejectedValueOnce(error);

			await expect(
				clinicsRepository.update("clinic-1", {} as never),
			).rejects.toThrow("Not Found");
		});
	});

	describe("addMember", () => {
		it("chama clinicsCrudApi.addMember com clinicId e professionalProfileId corretos", async () => {
			mockAddMember.mockResolvedValueOnce(undefined);

			await clinicsRepository.addMember("clinic-1", "prof-profile-1");

			expect(mockAddMember).toHaveBeenCalledWith("clinic-1", "prof-profile-1");
		});

		it("propagates erro do clinicsCrudApi.addMember", async () => {
			const error = new Error("Conflict");
			mockAddMember.mockRejectedValueOnce(error);

			await expect(
				clinicsRepository.addMember("clinic-1", "prof-profile-1"),
			).rejects.toThrow("Conflict");
		});
	});

	describe("removeMember", () => {
		it("chama clinicsCrudApi.removeMember com clinicId e professionalProfileId corretos", async () => {
			mockRemoveMember.mockResolvedValueOnce(undefined);

			await clinicsRepository.removeMember("clinic-1", "prof-profile-1");

			expect(mockRemoveMember).toHaveBeenCalledWith(
				"clinic-1",
				"prof-profile-1",
			);
		});

		it("propagates erro do clinicsCrudApi.removeMember", async () => {
			const error = new Error("Not Found");
			mockRemoveMember.mockRejectedValueOnce(error);

			await expect(
				clinicsRepository.removeMember("clinic-1", "prof-profile-1"),
			).rejects.toThrow("Not Found");
		});
	});

	describe("getReceptionists", () => {
		it("chama clinicStaffApi.getReceptionists com clinicId correto", async () => {
			const receptionists = [mockReceptionist];
			mockGetReceptionists.mockResolvedValueOnce(receptionists);

			const result = await clinicsRepository.getReceptionists("clinic-1");

			expect(mockGetReceptionists).toHaveBeenCalledWith("clinic-1");
			expect(result).toEqual(receptionists);
		});

		it("propagates erro do clinicStaffApi.getReceptionists", async () => {
			const error = new Error("Not Found");
			mockGetReceptionists.mockRejectedValueOnce(error);

			await expect(
				clinicsRepository.getReceptionists("clinic-1"),
			).rejects.toThrow("Not Found");
		});
	});

	describe("inviteReceptionist", () => {
		it("chama clinicStaffApi.inviteReceptionist com clinicId e dados corretos", async () => {
			const inviteData = {
				email: "new-receptionist@test.com",
				name: "New Receptionist",
			};
			mockInviteReceptionist.mockResolvedValueOnce(mockReceptionist);

			const result = await clinicsRepository.inviteReceptionist(
				"clinic-1",
				inviteData,
			);

			expect(mockInviteReceptionist).toHaveBeenCalledWith(
				"clinic-1",
				inviteData,
			);
			expect(result).toEqual(mockReceptionist);
		});

		it("propagates erro do clinicStaffApi.inviteReceptionist", async () => {
			const error = new Error("Validation Error");
			mockInviteReceptionist.mockRejectedValueOnce(error);

			await expect(
				clinicsRepository.inviteReceptionist("clinic-1", {} as never),
			).rejects.toThrow("Validation Error");
		});
	});

	describe("removeReceptionist", () => {
		it("chama clinicStaffApi.removeReceptionist com clinicId e receptionistId corretos", async () => {
			mockRemoveReceptionist.mockResolvedValueOnce(undefined);

			await clinicsRepository.removeReceptionist("clinic-1", "receptionist-1");

			expect(mockRemoveReceptionist).toHaveBeenCalledWith(
				"clinic-1",
				"receptionist-1",
			);
		});

		it("propagates erro do clinicStaffApi.removeReceptionist", async () => {
			const error = new Error("Not Found");
			mockRemoveReceptionist.mockRejectedValueOnce(error);

			await expect(
				clinicsRepository.removeReceptionist("clinic-1", "receptionist-1"),
			).rejects.toThrow("Not Found");
		});
	});

	describe("getQueue", () => {
		it("chama clinicQueueApi.getQueue com clinicId correto", async () => {
			const queue = [mockAppointment];
			mockGetQueue.mockResolvedValueOnce(queue);

			const result = await clinicsRepository.getQueue("clinic-1");

			expect(mockGetQueue).toHaveBeenCalledWith("clinic-1");
			expect(result).toEqual(queue);
		});

		it("propagates erro do clinicQueueApi.getQueue", async () => {
			const error = new Error("API Error");
			mockGetQueue.mockRejectedValueOnce(error);

			await expect(clinicsRepository.getQueue("clinic-1")).rejects.toThrow(
				"API Error",
			);
		});
	});
});
