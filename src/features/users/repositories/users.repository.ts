import { usersApi } from "@/lib/api/users/users.api";
import type { ApiPage } from "@/lib/schemas/professional/api-page.schema";
import type { UpdateNotificationPreferences } from "@/lib/schemas/user/notification-preferences.schema";
import type { UserResponse } from "@/lib/schemas/user/user-response.schema";

export const usersRepository = {
	getAll: (
		page = 0,
		size = 20,
		role?: string,
		q?: string,
	): Promise<ApiPage<UserResponse>> => usersApi.getAll(page, size, role, q),
	updateNotificationPreferences: (
		preferences: UpdateNotificationPreferences,
	): Promise<UserResponse> =>
		usersApi.updateNotificationPreferences(preferences),
	exportMyData: (): Promise<Record<string, unknown>> => usersApi.exportMyData(),
	deleteMyAccount: (): Promise<void> => usersApi.deleteMyAccount(),
};
