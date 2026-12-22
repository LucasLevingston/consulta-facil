import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/api/notifications/invites.api", () => ({
	invitesApi: {
		acceptInvite: vi.fn(),
		declineInvite: vi.fn(),
		sendClinicInvite: vi.fn(),
	},
}));

vi.mock("@/lib/api/notifications/notifications.api", () => ({
	notificationsApi: {
		getAll: vi.fn(),
		getUnreadCount: vi.fn(),
		markAsRead: vi.fn(),
		markAllAsRead: vi.fn(),
	},
}));

import { invitesApi } from "@/lib/api/notifications/invites.api";
import { notificationsApi } from "@/lib/api/notifications/notifications.api";
import { notificationsRepository } from "./notifications.repository";

const mockGetAll = vi.mocked(notificationsApi.getAll);
const mockGetUnreadCount = vi.mocked(notificationsApi.getUnreadCount);
const mockMarkAsRead = vi.mocked(notificationsApi.markAsRead);
const mockMarkAllAsRead = vi.mocked(notificationsApi.markAllAsRead);
const mockAcceptInvite = vi.mocked(invitesApi.acceptInvite);
const mockDeclineInvite = vi.mocked(invitesApi.declineInvite);
const mockSendClinicInvite = vi.mocked(invitesApi.sendClinicInvite);

const mockNotification = {
	id: "notif-1",
	type: "APPOINTMENT",
	message: "New appointment scheduled",
	read: false,
	createdAt: "2026-05-20T10:00:00Z",
};

describe("notificationsRepository", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	describe("getAll", () => {
		it("chama notificationsApi.getAll e retorna lista de notificações", async () => {
			const mockNotifications = [mockNotification];
			mockGetAll.mockResolvedValueOnce(mockNotifications);

			const result = await notificationsRepository.getAll();

			expect(mockGetAll).toHaveBeenCalled();
			expect(result).toEqual(mockNotifications);
		});

		it("propagates erro do notificationsApi.getAll", async () => {
			const error = new Error("API Error");
			mockGetAll.mockRejectedValueOnce(error);

			await expect(notificationsRepository.getAll()).rejects.toThrow(
				"API Error",
			);
		});
	});

	describe("getUnreadCount", () => {
		it("chama notificationsApi.getUnreadCount e retorna o número de não lidas", async () => {
			mockGetUnreadCount.mockResolvedValueOnce(5);

			const result = await notificationsRepository.getUnreadCount();

			expect(mockGetUnreadCount).toHaveBeenCalled();
			expect(result).toEqual(5);
		});

		it("propagates erro do notificationsApi.getUnreadCount", async () => {
			const error = new Error("API Error");
			mockGetUnreadCount.mockRejectedValueOnce(error);

			await expect(notificationsRepository.getUnreadCount()).rejects.toThrow(
				"API Error",
			);
		});
	});

	describe("markAsRead", () => {
		it("chama notificationsApi.markAsRead com o id correto", async () => {
			const readNotification = { ...mockNotification, read: true };
			mockMarkAsRead.mockResolvedValueOnce(readNotification);

			const result = await notificationsRepository.markAsRead("notif-1");

			expect(mockMarkAsRead).toHaveBeenCalledWith("notif-1");
			expect(result).toEqual(readNotification);
		});

		it("propagates erro do notificationsApi.markAsRead", async () => {
			const error = new Error("Not Found");
			mockMarkAsRead.mockRejectedValueOnce(error);

			await expect(
				notificationsRepository.markAsRead("notif-1"),
			).rejects.toThrow("Not Found");
		});
	});

	describe("markAllAsRead", () => {
		it("chama notificationsApi.markAllAsRead", async () => {
			mockMarkAllAsRead.mockResolvedValueOnce(undefined);

			await notificationsRepository.markAllAsRead();

			expect(mockMarkAllAsRead).toHaveBeenCalled();
		});

		it("propagates erro do notificationsApi.markAllAsRead", async () => {
			const error = new Error("API Error");
			mockMarkAllAsRead.mockRejectedValueOnce(error);

			await expect(notificationsRepository.markAllAsRead()).rejects.toThrow(
				"API Error",
			);
		});
	});

	describe("acceptInvite", () => {
		it("chama invitesApi.acceptInvite com o id correto", async () => {
			const acceptedNotification = {
				...mockNotification,
				type: "CLINIC_INVITE",
			};
			mockAcceptInvite.mockResolvedValueOnce(acceptedNotification);

			const result = await notificationsRepository.acceptInvite("notif-1");

			expect(mockAcceptInvite).toHaveBeenCalledWith("notif-1");
			expect(result).toEqual(acceptedNotification);
		});

		it("propagates erro do invitesApi.acceptInvite", async () => {
			const error = new Error("Conflict");
			mockAcceptInvite.mockRejectedValueOnce(error);

			await expect(
				notificationsRepository.acceptInvite("notif-1"),
			).rejects.toThrow("Conflict");
		});
	});

	describe("declineInvite", () => {
		it("chama invitesApi.declineInvite com o id correto", async () => {
			const declinedNotification = {
				...mockNotification,
				type: "CLINIC_INVITE",
			};
			mockDeclineInvite.mockResolvedValueOnce(declinedNotification);

			const result = await notificationsRepository.declineInvite("notif-1");

			expect(mockDeclineInvite).toHaveBeenCalledWith("notif-1");
			expect(result).toEqual(declinedNotification);
		});

		it("propagates erro do invitesApi.declineInvite", async () => {
			const error = new Error("Conflict");
			mockDeclineInvite.mockRejectedValueOnce(error);

			await expect(
				notificationsRepository.declineInvite("notif-1"),
			).rejects.toThrow("Conflict");
		});
	});

	describe("sendClinicInvite", () => {
		it("chama invitesApi.sendClinicInvite com clinicId e professionalProfileId corretos", async () => {
			mockSendClinicInvite.mockResolvedValueOnce(undefined);

			await notificationsRepository.sendClinicInvite(
				"clinic-1",
				"prof-profile-1",
			);

			expect(mockSendClinicInvite).toHaveBeenCalledWith(
				"clinic-1",
				"prof-profile-1",
			);
		});

		it("propagates erro do invitesApi.sendClinicInvite", async () => {
			const error = new Error("Forbidden");
			mockSendClinicInvite.mockRejectedValueOnce(error);

			await expect(
				notificationsRepository.sendClinicInvite("clinic-1", "prof-profile-1"),
			).rejects.toThrow("Forbidden");
		});
	});
});
