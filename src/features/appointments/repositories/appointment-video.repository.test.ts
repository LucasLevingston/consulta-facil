import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/api/appointments/appointment-video.api", () => ({
	appointmentVideoApi: {
		generateMeetLink: vi.fn(),
	},
}));

import { appointmentVideoApi } from "@/lib/api/appointments/appointment-video.api";
import { appointmentVideoRepository } from "./appointment-video.repository";

describe("appointmentVideoRepository", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("generateMeetLink calls api with appointment id", async () => {
		const mockResponse = {
			id: "apt-001",
			startTime: "2024-01-15T10:00:00Z",
			endTime: "2024-01-15T10:30:00Z",
			status: "SCHEDULED",
		};
		vi.mocked(appointmentVideoApi.generateMeetLink).mockResolvedValue(
			mockResponse as unknown as never,
		);

		const result = await appointmentVideoRepository.generateMeetLink("apt-001");

		expect(appointmentVideoApi.generateMeetLink).toHaveBeenCalledWith(
			"apt-001",
		);
		expect(appointmentVideoApi.generateMeetLink).toHaveBeenCalledTimes(1);
		expect(result).toEqual(mockResponse);
	});

	it("generateMeetLink returns appointment response", async () => {
		const mockResponse = {
			id: "apt-123",
			status: "CONFIRMED",
			startTime: "2024-02-20T14:00:00Z",
		};
		vi.mocked(appointmentVideoApi.generateMeetLink).mockResolvedValue(
			mockResponse as unknown as never,
		);

		const result = await appointmentVideoRepository.generateMeetLink("apt-123");

		expect(result.id).toBe("apt-123");
		expect(result.status).toBe("CONFIRMED");
	});

	it("generateMeetLink with different appointment ids", async () => {
		vi.mocked(appointmentVideoApi.generateMeetLink).mockResolvedValue({
			id: "apt-456",
		} as unknown as never);

		await appointmentVideoRepository.generateMeetLink("apt-456");

		expect(appointmentVideoApi.generateMeetLink).toHaveBeenCalledWith(
			"apt-456",
		);
	});

	it("generateMeetLink resolves promise", async () => {
		vi.mocked(appointmentVideoApi.generateMeetLink).mockResolvedValue({
			id: "apt-789",
		} as unknown as never);

		const promise = appointmentVideoRepository.generateMeetLink("apt-789");

		await expect(promise).resolves.toBeDefined();
	});

	it("generateMeetLink propagates api errors", async () => {
		const error = new Error("API Error");
		vi.mocked(appointmentVideoApi.generateMeetLink).mockRejectedValue(error);

		await expect(
			appointmentVideoRepository.generateMeetLink("apt-fail"),
		).rejects.toThrow("API Error");
	});

	it("generateMeetLink with empty string id", async () => {
		vi.mocked(appointmentVideoApi.generateMeetLink).mockResolvedValue({
			id: "",
		} as unknown as never);

		await appointmentVideoRepository.generateMeetLink("");

		expect(appointmentVideoApi.generateMeetLink).toHaveBeenCalledWith("");
	});

	it("generateMeetLink with long appointment id", async () => {
		const longId = `apt-${"x".repeat(100)}`;
		vi.mocked(appointmentVideoApi.generateMeetLink).mockResolvedValue({
			id: longId,
		} as unknown as never);

		await appointmentVideoRepository.generateMeetLink(longId);

		expect(appointmentVideoApi.generateMeetLink).toHaveBeenCalledWith(longId);
	});

	it("generateMeetLink returns all response fields", async () => {
		const mockResponse = {
			id: "apt-full",
			status: "IN_PROGRESS",
			startTime: "2024-03-10T09:00:00Z",
			endTime: "2024-03-10T09:30:00Z",
			roomId: "room-123",
			meetLink: "https://meet.example.com/room-123",
		};
		vi.mocked(appointmentVideoApi.generateMeetLink).mockResolvedValue(
			mockResponse as unknown as never,
		);

		const result =
			await appointmentVideoRepository.generateMeetLink("apt-full");

		expect(result).toHaveProperty("id");
		expect(result).toHaveProperty("status");
		expect(result).toHaveProperty("startTime");
	});
});
