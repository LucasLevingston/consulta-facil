import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/api/clinics/clinic-working-hours.api", () => ({
	clinicWorkingHoursApi: {
		getClinicWorkingHours: vi.fn(),
		saveClinicWorkingHours: vi.fn(),
	},
}));

vi.mock("@/lib/api/professionals/professional-schedule.api", () => ({
	professionalScheduleApi: {
		getMySchedule: vi.fn(),
		getScheduleByProfessional: vi.fn(),
		saveMySchedule: vi.fn(),
	},
}));

import { clinicWorkingHoursApi } from "@/lib/api/clinics/clinic-working-hours.api";
import { professionalScheduleApi } from "@/lib/api/professionals/professional-schedule.api";
import { scheduleRepository } from "./schedule.repository";

describe("scheduleRepository", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("getMySchedule calls api", async () => {
		const mockSchedule = [
			{ dayOfWeek: "MONDAY", startTime: "08:00", endTime: "17:00" },
		];
		vi.mocked(professionalScheduleApi.getMySchedule).mockResolvedValue(
			mockSchedule as never,
		);

		const result = await scheduleRepository.getMySchedule();

		expect(professionalScheduleApi.getMySchedule).toHaveBeenCalledTimes(1);
		expect(result).toEqual(mockSchedule);
	});

	it("getScheduleByProfessional calls api with professional id", async () => {
		const mockSchedule = [
			{ dayOfWeek: "TUESDAY", startTime: "09:00", endTime: "18:00" },
		];
		vi.mocked(
			professionalScheduleApi.getScheduleByProfessional,
		).mockResolvedValue(mockSchedule as never);

		const result =
			await scheduleRepository.getScheduleByProfessional("prof-001");

		expect(
			professionalScheduleApi.getScheduleByProfessional,
		).toHaveBeenCalledWith("prof-001");
		expect(result).toEqual(mockSchedule);
	});

	it("saveMySchedule calls api with schedule items", async () => {
		const scheduleItems = [
			{ dayOfWeek: "MONDAY", startTime: "08:00", endTime: "17:00" },
			{ dayOfWeek: "TUESDAY", startTime: "09:00", endTime: "18:00" },
		];
		const mockResponse = scheduleItems;
		vi.mocked(professionalScheduleApi.saveMySchedule).mockResolvedValue(
			mockResponse as never,
		);

		const result = await scheduleRepository.saveMySchedule(
			scheduleItems as never,
		);

		expect(professionalScheduleApi.saveMySchedule).toHaveBeenCalledWith(
			scheduleItems,
		);
		expect(result).toEqual(mockResponse);
	});

	it("getClinicWorkingHours calls api with clinic id", async () => {
		const mockHours = [
			{ dayOfWeek: "MONDAY", startTime: "07:00", endTime: "19:00" },
		];
		vi.mocked(clinicWorkingHoursApi.getClinicWorkingHours).mockResolvedValue(
			mockHours as never,
		);

		const result = await scheduleRepository.getClinicWorkingHours("clinic-001");

		expect(clinicWorkingHoursApi.getClinicWorkingHours).toHaveBeenCalledWith(
			"clinic-001",
		);
		expect(result).toEqual(mockHours);
	});

	it("saveClinicWorkingHours calls api with clinic id and items", async () => {
		const clinicId = "clinic-001";
		const workingHours = [
			{ dayOfWeek: "MONDAY", startTime: "07:00", endTime: "19:00" },
			{ dayOfWeek: "TUESDAY", startTime: "07:00", endTime: "19:00" },
		];
		const mockResponse = workingHours;
		vi.mocked(clinicWorkingHoursApi.saveClinicWorkingHours).mockResolvedValue(
			mockResponse as never,
		);

		const result = await scheduleRepository.saveClinicWorkingHours(
			clinicId,
			workingHours as never,
		);

		expect(clinicWorkingHoursApi.saveClinicWorkingHours).toHaveBeenCalledWith(
			clinicId,
			workingHours,
		);
		expect(result).toEqual(mockResponse);
	});

	it("getMySchedule returns empty array", async () => {
		vi.mocked(professionalScheduleApi.getMySchedule).mockResolvedValue(
			[] as never,
		);

		const result = await scheduleRepository.getMySchedule();

		expect(result).toEqual([]);
		expect(result).toHaveLength(0);
	});

	it("getMySchedule propagates api errors", async () => {
		const error = new Error("Schedule fetch failed");
		vi.mocked(professionalScheduleApi.getMySchedule).mockRejectedValue(error);

		await expect(scheduleRepository.getMySchedule()).rejects.toThrow(
			"Schedule fetch failed",
		);
	});

	it("saveMySchedule propagates api errors", async () => {
		const error = new Error("Schedule save failed");
		vi.mocked(professionalScheduleApi.saveMySchedule).mockRejectedValue(error);

		await expect(
			scheduleRepository.saveMySchedule([] as never),
		).rejects.toThrow("Schedule save failed");
	});

	it("getClinicWorkingHours propagates api errors", async () => {
		const error = new Error("Clinic hours fetch failed");
		vi.mocked(clinicWorkingHoursApi.getClinicWorkingHours).mockRejectedValue(
			error,
		);

		await expect(
			scheduleRepository.getClinicWorkingHours("clinic-001"),
		).rejects.toThrow("Clinic hours fetch failed");
	});

	it("saveClinicWorkingHours propagates api errors", async () => {
		const error = new Error("Clinic hours save failed");
		vi.mocked(clinicWorkingHoursApi.saveClinicWorkingHours).mockRejectedValue(
			error,
		);

		await expect(
			scheduleRepository.saveClinicWorkingHours("clinic-001", [] as never),
		).rejects.toThrow("Clinic hours save failed");
	});

	it("all methods can be called independently", async () => {
		vi.mocked(professionalScheduleApi.getMySchedule).mockResolvedValue(
			[] as never,
		);
		vi.mocked(
			professionalScheduleApi.getScheduleByProfessional,
		).mockResolvedValue([] as never);
		vi.mocked(clinicWorkingHoursApi.getClinicWorkingHours).mockResolvedValue(
			[] as never,
		);

		await scheduleRepository.getMySchedule();
		await scheduleRepository.getScheduleByProfessional("prof-001");
		await scheduleRepository.getClinicWorkingHours("clinic-001");

		expect(professionalScheduleApi.getMySchedule).toHaveBeenCalledTimes(1);
		expect(
			professionalScheduleApi.getScheduleByProfessional,
		).toHaveBeenCalledTimes(1);
		expect(clinicWorkingHoursApi.getClinicWorkingHours).toHaveBeenCalledTimes(
			1,
		);
	});

	it("saveMySchedule with multiple schedule items", async () => {
		const scheduleItems = [
			{ dayOfWeek: "MONDAY", startTime: "08:00", endTime: "17:00" },
			{ dayOfWeek: "TUESDAY", startTime: "08:00", endTime: "17:00" },
			{ dayOfWeek: "WEDNESDAY", startTime: "08:00", endTime: "17:00" },
			{ dayOfWeek: "THURSDAY", startTime: "08:00", endTime: "17:00" },
			{ dayOfWeek: "FRIDAY", startTime: "08:00", endTime: "17:00" },
		];
		vi.mocked(professionalScheduleApi.saveMySchedule).mockResolvedValue(
			scheduleItems as never,
		);

		const result = await scheduleRepository.saveMySchedule(
			scheduleItems as never,
		);

		expect(result).toHaveLength(5);
	});
});
