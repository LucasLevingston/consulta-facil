import { api } from "@/config/api";
import type { ApiPage } from "@/lib/schemas/professional/api-page.schema";
import type { UpdateNotificationPreferences } from "@/lib/schemas/user/notification-preferences.schema";
import type { UserResponse } from "@/lib/schemas/user/user-response.schema";

export const usersApi = {
	getAll: async (
		page = 0,
		size = 20,
		role?: string,
		q?: string,
	): Promise<ApiPage<UserResponse>> => {
		const response = await api.get<ApiPage<UserResponse>>("/users", {
			params: {
				page,
				size,
				role: role || undefined,
				q: q?.trim() || undefined,
			},
		});
		return response.data;
	},

	updateNotificationPreferences: async (
		preferences: UpdateNotificationPreferences,
	): Promise<UserResponse> => {
		const response = await api.patch<UserResponse>(
			"/users/me/notification-preferences",
			preferences,
		);
		return response.data;
	},

	exportMyData: async (): Promise<Record<string, unknown>> => {
		const response = await api.get<Record<string, unknown>>(
			"/users/me/data-export",
		);
		return response.data;
	},

	deleteMyAccount: async (): Promise<void> => {
		await api.delete("/users/me");
	},
};
