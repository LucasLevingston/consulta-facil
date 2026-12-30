import type { NotificationResponse } from "@/features/notifications";

export interface NotificationBellContentProps {
	notifications: NotificationResponse[];
	hasError: boolean;
}
