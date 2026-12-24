import { beforeEach, describe, expect, it, vi } from "vitest";
import * as examLabApiModule from "@/lib/api/exam-labs/exam-labs.api";
import * as examRequestApiModule from "@/lib/api/exam-requests/exam-requests.api";
import { examsRepository } from "./exams.repository";

vi.mock("@/lib/api/exam-labs/exam-labs.api");
vi.mock("@/lib/api/exam-requests/exam-requests.api");

describe("examsRepository", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	describe("getAllLabs", () => {
		it("should call examLabApi.getAll", async () => {
			const mockLabs = [
				{ id: "lab-1", name: "Lab A", address: "Rua 1" },
				{ id: "lab-2", name: "Lab B", address: "Rua 2" },
			];
			const mockGetAll = vi.fn().mockResolvedValue(mockLabs);
			vi.mocked(examLabApiModule.examLabApi).getAll = mockGetAll;

			const result = await examsRepository.getAllLabs();

			expect(mockGetAll).toHaveBeenCalled();
			expect(result).toHaveLength(2);
		});
	});

	describe("getLabsNearby", () => {
		it("should call examLabApi.getNearby with coordinates and default radius", async () => {
			const mockLabs = [
				{ id: "lab-nearby", name: "Nearby Lab", address: "Close" },
			];
			const mockGetNearby = vi.fn().mockResolvedValue(mockLabs);
			vi.mocked(examLabApiModule.examLabApi).getNearby = mockGetNearby;

			const result = await examsRepository.getLabsNearby(-23.55, -46.63);

			expect(mockGetNearby).toHaveBeenCalledWith(-23.55, -46.63, 50);
			expect(result).toEqual(mockLabs);
		});

		it("should call examLabApi.getNearby with custom radius", async () => {
			const mockLabs = [{ id: "lab-1", name: "Lab", address: "Somewhere" }];
			const mockGetNearby = vi.fn().mockResolvedValue(mockLabs);
			vi.mocked(examLabApiModule.examLabApi).getNearby = mockGetNearby;

			const result = await examsRepository.getLabsNearby(-23.55, -46.63, 100);

			expect(mockGetNearby).toHaveBeenCalledWith(-23.55, -46.63, 100);
			expect(result).toEqual(mockLabs);
		});
	});

	describe("getAvailableSlots", () => {
		it("should call examLabApi.getAvailableSlots with lab id and date", async () => {
			const mockSlots = [
				{ id: "slot-1", time: "09:00" },
				{ id: "slot-2", time: "10:00" },
			];
			const mockGetAvailableSlots = vi.fn().mockResolvedValue(mockSlots);
			vi.mocked(examLabApiModule.examLabApi).getAvailableSlots =
				mockGetAvailableSlots;

			const result = await examsRepository.getAvailableSlots(
				"lab-123",
				"2024-02-01",
			);

			expect(mockGetAvailableSlots).toHaveBeenCalledWith(
				"lab-123",
				"2024-02-01",
			);
			expect(result).toHaveLength(2);
		});
	});

	describe("scheduleExam", () => {
		it("should call examLabApi.scheduleExam with scheduling data", async () => {
			const mockResponse = {
				id: "schedule-123",
				status: "scheduled" as const,
			};
			const scheduleData = {
				examRequestId: "exam-123",
				examLabId: "lab-123",
				scheduledDate: "2024-02-01",
				scheduledTime: "09:00",
			};
			const mockScheduleExam = vi.fn().mockResolvedValue(mockResponse);
			vi.mocked(examLabApiModule.examLabApi).scheduleExam = mockScheduleExam;

			const result = await examsRepository.scheduleExam(scheduleData);

			expect(mockScheduleExam).toHaveBeenCalledWith(scheduleData);
			expect(result.status).toBe("scheduled");
		});

		it("should handle scheduling with notes", async () => {
			const mockResponse = {
				id: "schedule-123",
				status: "scheduled" as const,
			};
			const scheduleData = {
				examRequestId: "exam-123",
				examLabId: "lab-123",
				scheduledDate: "2024-02-01",
				scheduledTime: "09:00",
				notes: "Patient has anxiety",
			};
			const mockScheduleExam = vi.fn().mockResolvedValue(mockResponse);
			vi.mocked(examLabApiModule.examLabApi).scheduleExam = mockScheduleExam;

			const result = await examsRepository.scheduleExam(scheduleData);

			expect(mockScheduleExam).toHaveBeenCalledWith(scheduleData);
			expect(result).toEqual(mockResponse);
		});
	});

	describe("cancelScheduling", () => {
		it("should call examLabApi.cancelScheduling with scheduling id", async () => {
			const mockCancelScheduling = vi.fn().mockResolvedValue(undefined);
			vi.mocked(examLabApiModule.examLabApi).cancelScheduling =
				mockCancelScheduling;

			await examsRepository.cancelScheduling("schedule-456");

			expect(mockCancelScheduling).toHaveBeenCalledWith("schedule-456");
		});
	});

	describe("getMyExams", () => {
		it("should call examRequestApi.getMy without status filter", async () => {
			const mockExams = [
				{ id: "exam-1", status: "pending" as const },
				{ id: "exam-2", status: "completed" as const },
			];
			const mockGetMy = vi.fn().mockResolvedValue(mockExams);
			vi.mocked(examRequestApiModule.examRequestApi).getMy = mockGetMy;

			const result = await examsRepository.getMyExams();

			expect(mockGetMy).toHaveBeenCalledWith(undefined);
			expect(result).toHaveLength(2);
		});

		it("should call examRequestApi.getMy with status filter", async () => {
			const mockExams = [{ id: "exam-1", status: "pending" as const }];
			const mockGetMy = vi.fn().mockResolvedValue(mockExams);
			vi.mocked(examRequestApiModule.examRequestApi).getMy = mockGetMy;

			const result = await examsRepository.getMyExams("pending");

			expect(mockGetMy).toHaveBeenCalledWith("pending");
			expect(result).toEqual(mockExams);
		});
	});

	describe("getExamsByAppointment", () => {
		it("should call examRequestApi.getByAppointment with appointment id", async () => {
			const mockExams = [
				{ id: "exam-1", appointmentId: "appt-123", status: "pending" as const },
			];
			const mockGetByAppointment = vi.fn().mockResolvedValue(mockExams);
			vi.mocked(examRequestApiModule.examRequestApi).getByAppointment =
				mockGetByAppointment;

			const result = await examsRepository.getExamsByAppointment("appt-123");

			expect(mockGetByAppointment).toHaveBeenCalledWith("appt-123");
			expect(result).toEqual(mockExams);
		});
	});

	describe("createExamRequest", () => {
		it("should call examRequestApi.create with appointment id and data", async () => {
			const mockResponse = {
				id: "exam-123",
				appointmentId: "appt-123",
				status: "pending" as const,
			};
			const examData = {
				examType: "blood_test",
			};
			const mockCreate = vi.fn().mockResolvedValue(mockResponse);
			vi.mocked(examRequestApiModule.examRequestApi).create = mockCreate;

			const result = await examsRepository.createExamRequest(
				"appt-123",
				examData as never,
			);

			expect(mockCreate).toHaveBeenCalledWith("appt-123", examData);
			expect(result.id).toBe("exam-123");
		});
	});

	describe("uploadExamResult", () => {
		it("should call examRequestApi.upload with exam id and file", async () => {
			const file = new File(["content"], "result.pdf");
			const mockResponse = {
				id: "exam-123",
				status: "completed" as const,
			};
			const mockUpload = vi.fn().mockResolvedValue(mockResponse);
			vi.mocked(examRequestApiModule.examRequestApi).upload = mockUpload;

			const result = await examsRepository.uploadExamResult("exam-123", file);

			expect(mockUpload).toHaveBeenCalledWith("exam-123", file);
			expect(result.status).toBe("completed");
		});
	});

	describe("reviewExam", () => {
		it("should call examRequestApi.review with exam id and review data", async () => {
			const mockResponse = {
				id: "exam-123",
				status: "reviewed" as const,
			};
			const reviewData = {
				notes: "Normal results",
			};
			const mockReview = vi.fn().mockResolvedValue(mockResponse);
			vi.mocked(examRequestApiModule.examRequestApi).review = mockReview;

			const result = await examsRepository.reviewExam(
				"exam-123",
				reviewData as never,
			);

			expect(mockReview).toHaveBeenCalledWith("exam-123", reviewData);
			expect(result.status).toBe("reviewed");
		});

		it("should propagate review errors", async () => {
			const error = new Error("Exam not found");
			const mockReview = vi.fn().mockRejectedValue(error);
			vi.mocked(examRequestApiModule.examRequestApi).review = mockReview;

			await expect(
				examsRepository.reviewExam("invalid-id", {} as never),
			).rejects.toThrow("Exam not found");
		});
	});
});
