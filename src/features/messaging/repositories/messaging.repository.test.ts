import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/api/conversations/conversations.api", () => ({
	conversationsApi: {
		list: vi.fn(),
		getOrCreate: vi.fn(),
		getHistory: vi.fn(),
		markAsRead: vi.fn(),
	},
}));

import { conversationsApi } from "@/lib/api/conversations/conversations.api";
import { messagingRepository } from "./messaging.repository";

const mockList = vi.mocked(conversationsApi.list);
const mockGetOrCreate = vi.mocked(conversationsApi.getOrCreate);
const mockGetHistory = vi.mocked(conversationsApi.getHistory);
const mockMarkAsRead = vi.mocked(conversationsApi.markAsRead);

const mockConversation = {
	id: "conv-1",
	professionalId: "prof-1",
	patientId: "p-1",
	lastMessage: "Hello",
	lastMessageAt: "2026-05-20T10:00:00Z",
	unreadCount: 0,
};

const mockMessagesPage = {
	content: [
		{
			id: "msg-1",
			conversationId: "conv-1",
			text: "Hello",
			senderId: "prof-1",
			createdAt: "2026-05-20T10:00:00Z",
		},
	],
	totalPages: 1,
	totalElements: 1,
};

describe("messagingRepository", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	describe("list", () => {
		it("chama conversationsApi.list e retorna lista de conversas", async () => {
			const mockConversations = [mockConversation];
			mockList.mockResolvedValueOnce(mockConversations);

			const result = await messagingRepository.list();

			expect(mockList).toHaveBeenCalled();
			expect(result).toEqual(mockConversations);
		});

		it("propagates erro do conversationsApi.list", async () => {
			const error = new Error("API Error");
			mockList.mockRejectedValueOnce(error);

			await expect(messagingRepository.list()).rejects.toThrow("API Error");
		});
	});

	describe("getOrCreate", () => {
		it("chama conversationsApi.getOrCreate com o professionalId correto", async () => {
			mockGetOrCreate.mockResolvedValueOnce(mockConversation);

			const result = await messagingRepository.getOrCreate("prof-1");

			expect(mockGetOrCreate).toHaveBeenCalledWith("prof-1");
			expect(result).toEqual(mockConversation);
		});

		it("propagates erro do conversationsApi.getOrCreate", async () => {
			const error = new Error("Not Found");
			mockGetOrCreate.mockRejectedValueOnce(error);

			await expect(messagingRepository.getOrCreate("prof-1")).rejects.toThrow(
				"Not Found",
			);
		});
	});

	describe("getHistory", () => {
		it("chama conversationsApi.getHistory com id e página padrão (0)", async () => {
			mockGetHistory.mockResolvedValueOnce(mockMessagesPage);

			const result = await messagingRepository.getHistory("conv-1");

			expect(mockGetHistory).toHaveBeenCalledWith("conv-1", 0);
			expect(result).toEqual(mockMessagesPage);
		});

		it("chama conversationsApi.getHistory com id e página customizada", async () => {
			mockGetHistory.mockResolvedValueOnce(mockMessagesPage);

			const result = await messagingRepository.getHistory("conv-1", 2);

			expect(mockGetHistory).toHaveBeenCalledWith("conv-1", 2);
			expect(result).toEqual(mockMessagesPage);
		});

		it("propagates erro do conversationsApi.getHistory", async () => {
			const error = new Error("API Error");
			mockGetHistory.mockRejectedValueOnce(error);

			await expect(messagingRepository.getHistory("conv-1")).rejects.toThrow(
				"API Error",
			);
		});
	});

	describe("markAsRead", () => {
		it("chama conversationsApi.markAsRead com o id correto", async () => {
			mockMarkAsRead.mockResolvedValueOnce(undefined);

			await messagingRepository.markAsRead("conv-1");

			expect(mockMarkAsRead).toHaveBeenCalledWith("conv-1");
		});

		it("propagates erro do conversationsApi.markAsRead", async () => {
			const error = new Error("Forbidden");
			mockMarkAsRead.mockRejectedValueOnce(error);

			await expect(messagingRepository.markAsRead("conv-1")).rejects.toThrow(
				"Forbidden",
			);
		});
	});
});
