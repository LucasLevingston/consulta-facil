import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/config/api", () => ({
	api: {
		get: vi.fn(),
		post: vi.fn(),
	},
}));

import { api } from "@/config/api";
import { videoRepository } from "./video.repository";

describe("videoRepository", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("createRoom calls api post with appointment id", async () => {
		const mockRoom = {
			id: "room-001",
			roomToken: "token-123",
			recordingUrl: null,
			status: "ACTIVE",
		};
		vi.mocked(api.post).mockResolvedValue({ data: mockRoom } as never);

		const result = await videoRepository.createRoom("apt-001");

		expect(api.post).toHaveBeenCalledWith("/appointments/apt-001/video-room");
		expect(result).toEqual(mockRoom);
	});

	it("createRoom returns video room data", async () => {
		const mockRoom = {
			id: "room-123",
			roomToken: "token-abc",
			recordingUrl: "https://recordings.example.com/room-123",
			status: "ACTIVE",
			createdAt: "2024-01-15T10:00:00Z",
		};
		vi.mocked(api.post).mockResolvedValue({ data: mockRoom } as never);

		const result = await videoRepository.createRoom("apt-456");

		expect(result.id).toBe("room-123");
		expect(result.roomToken).toBe("token-abc");
	});

	it("getToken calls api get with appointment id", async () => {
		const mockRoom = {
			id: "room-001",
			roomToken: "new-token-456",
			status: "ACTIVE",
		};
		vi.mocked(api.get).mockResolvedValue({ data: mockRoom } as never);

		const result = await videoRepository.getToken("apt-001");

		expect(api.get).toHaveBeenCalledWith(
			"/appointments/apt-001/video-room/token",
		);
		expect(result).toEqual(mockRoom);
	});

	it("getToken returns updated token", async () => {
		const mockRoom = {
			id: "room-001",
			roomToken: "new-token-updated",
			status: "ACTIVE",
			expiresAt: "2024-01-15T11:00:00Z",
		};
		vi.mocked(api.get).mockResolvedValue({ data: mockRoom } as never);

		const result = await videoRepository.getToken("apt-002");

		expect(result.roomToken).toBe("new-token-updated");
		expect(result.expiresAt).toBe("2024-01-15T11:00:00Z");
	});

	it("createRoom with different appointment ids", async () => {
		vi.mocked(api.post).mockResolvedValue({
			data: { id: "room-001" },
		} as never);

		await videoRepository.createRoom("apt-001");
		await videoRepository.createRoom("apt-002");
		await videoRepository.createRoom("apt-003");

		expect(api.post).toHaveBeenCalledTimes(3);
		expect(api.post).toHaveBeenNthCalledWith(
			1,
			"/appointments/apt-001/video-room",
		);
		expect(api.post).toHaveBeenNthCalledWith(
			2,
			"/appointments/apt-002/video-room",
		);
		expect(api.post).toHaveBeenNthCalledWith(
			3,
			"/appointments/apt-003/video-room",
		);
	});

	it("getToken with different appointment ids", async () => {
		vi.mocked(api.get).mockResolvedValue({
			data: { roomToken: "token" },
		} as never);

		await videoRepository.getToken("apt-001");
		await videoRepository.getToken("apt-002");

		expect(api.get).toHaveBeenCalledTimes(2);
		expect(api.get).toHaveBeenNthCalledWith(
			1,
			"/appointments/apt-001/video-room/token",
		);
		expect(api.get).toHaveBeenNthCalledWith(
			2,
			"/appointments/apt-002/video-room/token",
		);
	});

	it("createRoom propagates api errors", async () => {
		const error = new Error("Room creation failed");
		vi.mocked(api.post).mockRejectedValue(error);

		await expect(videoRepository.createRoom("apt-fail")).rejects.toThrow(
			"Room creation failed",
		);
	});

	it("getToken propagates api errors", async () => {
		const error = new Error("Token retrieval failed");
		vi.mocked(api.get).mockRejectedValue(error);

		await expect(videoRepository.getToken("apt-fail")).rejects.toThrow(
			"Token retrieval failed",
		);
	});

	it("createRoom returns null recording url", async () => {
		const mockRoom = {
			id: "room-001",
			roomToken: "token-123",
			recordingUrl: null,
			status: "ACTIVE",
		};
		vi.mocked(api.post).mockResolvedValue({ data: mockRoom } as never);

		const result = await videoRepository.createRoom("apt-001");

		expect(result.recordingUrl).toBeNull();
	});

	it("getToken returns expired token data", async () => {
		const mockRoom = {
			id: "room-001",
			roomToken: "expired-token",
			status: "EXPIRED",
		};
		vi.mocked(api.get).mockResolvedValue({ data: mockRoom } as never);

		const result = await videoRepository.getToken("apt-001");

		expect(result.status).toBe("EXPIRED");
	});

	it("createRoom and getToken both resolve", async () => {
		const mockRoom = { id: "room-001", roomToken: "token-123" };
		vi.mocked(api.post).mockResolvedValue({ data: mockRoom } as never);
		vi.mocked(api.get).mockResolvedValue({ data: mockRoom } as never);

		const created = await videoRepository.createRoom("apt-001");
		const retrieved = await videoRepository.getToken("apt-001");

		expect(created).toBeDefined();
		expect(retrieved).toBeDefined();
		expect(api.post).toHaveBeenCalledTimes(1);
		expect(api.get).toHaveBeenCalledTimes(1);
	});

	it("createRoom with empty appointment id", async () => {
		vi.mocked(api.post).mockResolvedValue({ data: {} } as never);

		await videoRepository.createRoom("");

		expect(api.post).toHaveBeenCalledWith("/appointments//video-room");
	});

	it("getToken with long appointment id", async () => {
		const longId = `apt-${"x".repeat(100)}`;
		vi.mocked(api.get).mockResolvedValue({ data: {} } as never);

		await videoRepository.getToken(longId);

		expect(api.get).toHaveBeenCalledWith(
			`/appointments/${longId}/video-room/token`,
		);
	});
});
