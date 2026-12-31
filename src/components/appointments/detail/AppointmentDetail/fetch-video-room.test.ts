import { beforeEach, describe, expect, it, vi } from "vitest";

const { getToken } = vi.hoisted(() => ({ getToken: vi.fn() }));
vi.mock("@/features/video", () => ({ videoRepository: { getToken } }));

import { fetchVideoRoom } from "./fetch-video-room";

const room = {
	roomUrl: "https://demo.daily.co/appt-1",
	token: "tok-123",
	expiresAt: "2026-12-28T12:00:00Z",
};

describe("fetchVideoRoom", () => {
	beforeEach(() => vi.clearAllMocks());

	it("devolve a sala quando a API informa endereço e token", async () => {
		getToken.mockResolvedValueOnce(room);
		await expect(fetchVideoRoom("appt-1")).resolves.toEqual(room);
		expect(getToken).toHaveBeenCalledWith("appt-1");
	});

	it("falha quando a API responde sem endereço da sala", async () => {
		getToken.mockResolvedValueOnce({ ...room, roomUrl: "" });
		await expect(fetchVideoRoom("appt-1")).rejects.toThrow("indisponível");
	});

	it("falha quando a API responde sem token", async () => {
		getToken.mockResolvedValueOnce({ ...room, token: "" });
		await expect(fetchVideoRoom("appt-1")).rejects.toThrow("indisponível");
	});
});
