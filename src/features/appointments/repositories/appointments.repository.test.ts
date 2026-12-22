import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/api/appointments/appointments.api", () => ({
	appointmentsCrudApi: {
		schedule: vi.fn(),
		getById: vi.fn(),
		getByPatient: vi.fn(),
		getByProfessional: vi.fn(),
		getAll: vi.fn(),
		delete: vi.fn(),
		reschedule: vi.fn(),
	},
}));

import { appointmentsCrudApi } from "@/lib/api/appointments/appointments.api";
import { appointmentsRepository } from "./appointments.repository";

const mockSchedule = vi.mocked(appointmentsCrudApi.schedule);
const mockGetById = vi.mocked(appointmentsCrudApi.getById);
const mockGetByPatient = vi.mocked(appointmentsCrudApi.getByPatient);
const mockGetByProfessional = vi.mocked(appointmentsCrudApi.getByProfessional);
const mockGetAll = vi.mocked(appointmentsCrudApi.getAll);
const mockDelete = vi.mocked(appointmentsCrudApi.delete);
const mockReschedule = vi.mocked(appointmentsCrudApi.reschedule);

const mockAppointment = {
	id: "apt-1",
	patientId: "p-1",
	professionalId: "prof-1",
	scheduledAt: "2026-05-20T10:00:00Z",
	status: "PENDING" as const,
};

const mockPage = {
	content: [mockAppointment],
	totalPages: 1,
	totalElements: 1,
};

describe("appointmentsRepository", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	describe("schedule", () => {
		it("chama appointmentsCrudApi.schedule com os dados corretos", async () => {
			const data = {
				professionalId: "prof-1",
				scheduledAt: new Date("2026-05-20T10:00:00Z"),
				modality: "IN_PERSON" as const,
			};
			mockSchedule.mockResolvedValueOnce(mockAppointment);

			const result = await appointmentsRepository.schedule(data);

			expect(mockSchedule).toHaveBeenCalledWith(data);
			expect(result).toEqual(mockAppointment);
		});

		it("propagates erro do appointmentsCrudApi.schedule", async () => {
			const error = new Error("API Error");
			mockSchedule.mockRejectedValueOnce(error);

			await expect(
				appointmentsRepository.schedule({} as never),
			).rejects.toThrow("API Error");
		});
	});

	describe("getById", () => {
		it("chama appointmentsCrudApi.getById com o id correto", async () => {
			mockGetById.mockResolvedValueOnce(mockAppointment);

			const result = await appointmentsRepository.getById("apt-1");

			expect(mockGetById).toHaveBeenCalledWith("apt-1");
			expect(result).toEqual(mockAppointment);
		});

		it("propagates erro do appointmentsCrudApi.getById", async () => {
			const error = new Error("Not Found");
			mockGetById.mockRejectedValueOnce(error);

			await expect(appointmentsRepository.getById("apt-1")).rejects.toThrow(
				"Not Found",
			);
		});
	});

	describe("getByPatient", () => {
		it("chama appointmentsCrudApi.getByPatient com valores padrão", async () => {
			mockGetByPatient.mockResolvedValueOnce(mockPage);

			const result = await appointmentsRepository.getByPatient("p-1");

			expect(mockGetByPatient).toHaveBeenCalledWith("p-1", 0, 50);
			expect(result).toEqual(mockPage);
		});

		it("chama appointmentsCrudApi.getByPatient com page e size customizados", async () => {
			mockGetByPatient.mockResolvedValueOnce(mockPage);

			const result = await appointmentsRepository.getByPatient("p-1", 2, 10);

			expect(mockGetByPatient).toHaveBeenCalledWith("p-1", 2, 10);
			expect(result).toEqual(mockPage);
		});

		it("propagates erro do appointmentsCrudApi.getByPatient", async () => {
			const error = new Error("API Error");
			mockGetByPatient.mockRejectedValueOnce(error);

			await expect(appointmentsRepository.getByPatient("p-1")).rejects.toThrow(
				"API Error",
			);
		});
	});

	describe("getByProfessional", () => {
		it("chama appointmentsCrudApi.getByProfessional com valores padrão", async () => {
			mockGetByProfessional.mockResolvedValueOnce(mockPage);

			const result = await appointmentsRepository.getByProfessional("prof-1");

			expect(mockGetByProfessional).toHaveBeenCalledWith("prof-1", 0, 50);
			expect(result).toEqual(mockPage);
		});

		it("chama appointmentsCrudApi.getByProfessional com page e size customizados", async () => {
			mockGetByProfessional.mockResolvedValueOnce(mockPage);

			const result = await appointmentsRepository.getByProfessional(
				"prof-1",
				1,
				25,
			);

			expect(mockGetByProfessional).toHaveBeenCalledWith("prof-1", 1, 25);
			expect(result).toEqual(mockPage);
		});

		it("propagates erro do appointmentsCrudApi.getByProfessional", async () => {
			const error = new Error("API Error");
			mockGetByProfessional.mockRejectedValueOnce(error);

			await expect(
				appointmentsRepository.getByProfessional("prof-1"),
			).rejects.toThrow("API Error");
		});
	});

	describe("getAll", () => {
		it("chama appointmentsCrudApi.getAll com valores padrão", async () => {
			mockGetAll.mockResolvedValueOnce(mockPage);

			const result = await appointmentsRepository.getAll();

			expect(mockGetAll).toHaveBeenCalledWith(0, 100);
			expect(result).toEqual(mockPage);
		});

		it("chama appointmentsCrudApi.getAll com page e size customizados", async () => {
			mockGetAll.mockResolvedValueOnce(mockPage);

			const result = await appointmentsRepository.getAll(3, 20);

			expect(mockGetAll).toHaveBeenCalledWith(3, 20);
			expect(result).toEqual(mockPage);
		});

		it("propagates erro do appointmentsCrudApi.getAll", async () => {
			const error = new Error("API Error");
			mockGetAll.mockRejectedValueOnce(error);

			await expect(appointmentsRepository.getAll()).rejects.toThrow(
				"API Error",
			);
		});
	});

	describe("delete", () => {
		it("chama appointmentsCrudApi.delete com o id correto", async () => {
			mockDelete.mockResolvedValueOnce(undefined);

			await appointmentsRepository.delete("apt-1");

			expect(mockDelete).toHaveBeenCalledWith("apt-1");
		});

		it("propagates erro do appointmentsCrudApi.delete", async () => {
			const error = new Error("Forbidden");
			mockDelete.mockRejectedValueOnce(error);

			await expect(appointmentsRepository.delete("apt-1")).rejects.toThrow(
				"Forbidden",
			);
		});
	});

	describe("reschedule", () => {
		it("chama appointmentsCrudApi.reschedule com id e dados corretos", async () => {
			const data = {
				scheduledAt: new Date("2026-05-21T10:00:00Z"),
				reason: "Rescheduled by patient",
			};
			const rescheduledAppointment = {
				...mockAppointment,
				scheduledAt: data.scheduledAt,
			};
			mockReschedule.mockResolvedValueOnce(rescheduledAppointment);

			const result = await appointmentsRepository.reschedule("apt-1", data);

			expect(mockReschedule).toHaveBeenCalledWith("apt-1", data);
			expect(result).toEqual(rescheduledAppointment);
		});

		it("propagates erro do appointmentsCrudApi.reschedule", async () => {
			const error = new Error("Conflict");
			mockReschedule.mockRejectedValueOnce(error);

			await expect(
				appointmentsRepository.reschedule("apt-1", {
					scheduledAt: new Date(),
					reason: "test",
				}),
			).rejects.toThrow("Conflict");
		});
	});
});
