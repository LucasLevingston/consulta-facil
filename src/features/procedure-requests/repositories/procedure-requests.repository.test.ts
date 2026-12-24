import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/api/procedure-requests/procedure-requests.api", () => ({
	procedureRequestsApi: {
		create: vi.fn(),
		getMine: vi.fn(),
		schedule: vi.fn(),
		cancel: vi.fn(),
	},
}));

import { procedureRequestsApi } from "@/lib/api/procedure-requests/procedure-requests.api";
import { procedureRequestsRepository } from "./procedure-requests.repository";

describe("procedureRequestsRepository", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("create calls api with data", async () => {
		const createData = {
			procedureName: "Ultrassom",
			clinicId: "clinic-001",
			patientId: "patient-001",
		};
		const mockResponse = {
			id: "req-001",
			...createData,
			status: "PENDING",
		};
		vi.mocked(procedureRequestsApi.create).mockResolvedValue(
			mockResponse as never,
		);

		const result = await procedureRequestsRepository.create(
			createData as never,
		);

		expect(procedureRequestsApi.create).toHaveBeenCalledWith(createData);
		expect(result).toEqual(mockResponse);
	});

	it("getMine retrieves user procedure requests", async () => {
		const mockRequests = [
			{ id: "req-001", procedureName: "Tomografia", status: "PENDING" },
			{ id: "req-002", procedureName: "Ressonância", status: "SCHEDULED" },
		];
		vi.mocked(procedureRequestsApi.getMine).mockResolvedValue(
			mockRequests as never,
		);

		const result = await procedureRequestsRepository.getMine();

		expect(procedureRequestsApi.getMine).toHaveBeenCalledTimes(1);
		expect(result).toEqual(mockRequests);
		expect(result).toHaveLength(2);
	});

	it("schedule calls api with request id and data", async () => {
		const scheduleData = {
			clinicId: "clinic-001",
			startTime: "2024-02-15T10:00:00Z",
			endTime: "2024-02-15T10:30:00Z",
		};
		const mockResponse = {
			id: "req-001",
			procedureName: "Radiografia",
			status: "SCHEDULED",
			...scheduleData,
		};
		vi.mocked(procedureRequestsApi.schedule).mockResolvedValue(
			mockResponse as never,
		);

		const result = await procedureRequestsRepository.schedule(
			"req-001",
			scheduleData as never,
		);

		expect(procedureRequestsApi.schedule).toHaveBeenCalledWith(
			"req-001",
			scheduleData,
		);
		expect(result).toEqual(mockResponse);
	});

	it("cancel calls api with request id", async () => {
		const mockResponse = {
			id: "req-001",
			procedureName: "Exame",
			status: "CANCELLED",
		};
		vi.mocked(procedureRequestsApi.cancel).mockResolvedValue(
			mockResponse as never,
		);

		const result = await procedureRequestsRepository.cancel("req-001");

		expect(procedureRequestsApi.cancel).toHaveBeenCalledWith("req-001");
		expect(result).toEqual(mockResponse);
	});

	it("getMine returns empty array", async () => {
		vi.mocked(procedureRequestsApi.getMine).mockResolvedValue([] as never);

		const result = await procedureRequestsRepository.getMine();

		expect(result).toEqual([]);
		expect(result).toHaveLength(0);
	});

	it("create propagates api errors", async () => {
		const error = new Error("Creation failed");
		vi.mocked(procedureRequestsApi.create).mockRejectedValue(error);

		await expect(
			procedureRequestsRepository.create({} as never),
		).rejects.toThrow("Creation failed");
	});

	it("schedule propagates api errors", async () => {
		const error = new Error("Schedule failed");
		vi.mocked(procedureRequestsApi.schedule).mockRejectedValue(error);

		await expect(
			procedureRequestsRepository.schedule("req-001", {} as never),
		).rejects.toThrow("Schedule failed");
	});

	it("cancel propagates api errors", async () => {
		const error = new Error("Cancellation failed");
		vi.mocked(procedureRequestsApi.cancel).mockRejectedValue(error);

		await expect(procedureRequestsRepository.cancel("req-001")).rejects.toThrow(
			"Cancellation failed",
		);
	});

	it("getMine propagates api errors", async () => {
		const error = new Error("Fetch failed");
		vi.mocked(procedureRequestsApi.getMine).mockRejectedValue(error);

		await expect(procedureRequestsRepository.getMine()).rejects.toThrow(
			"Fetch failed",
		);
	});

	it("schedule with multiple requests", async () => {
		vi.mocked(procedureRequestsApi.schedule).mockResolvedValue({
			id: "req-001",
			status: "SCHEDULED",
		} as never);

		await procedureRequestsRepository.schedule("req-001", {} as never);
		await procedureRequestsRepository.schedule("req-002", {} as never);

		expect(procedureRequestsApi.schedule).toHaveBeenCalledTimes(2);
	});

	it("all methods can be called in sequence", async () => {
		vi.mocked(procedureRequestsApi.create).mockResolvedValue({
			id: "req-001",
		} as never);
		vi.mocked(procedureRequestsApi.getMine).mockResolvedValue([] as never);
		vi.mocked(procedureRequestsApi.schedule).mockResolvedValue({
			id: "req-001",
		} as never);

		await procedureRequestsRepository.create({} as never);
		await procedureRequestsRepository.getMine();
		await procedureRequestsRepository.schedule("req-001", {} as never);

		expect(procedureRequestsApi.create).toHaveBeenCalledTimes(1);
		expect(procedureRequestsApi.getMine).toHaveBeenCalledTimes(1);
		expect(procedureRequestsApi.schedule).toHaveBeenCalledTimes(1);
	});
});
