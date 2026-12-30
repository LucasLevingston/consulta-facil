import { useNotifications } from "./use-notifications";

// Invites stay pending until accepted or declined, so "mark all as read" never clears them (API rule).
export function useHasReadableUnread(): boolean {
	const { data: notifications = [] } = useNotifications();
	const inviteTypes = ["CLINIC_INVITE", "RECEPTIONIST_INVITE"];
	return notifications.some(
		(n) => n.status === "PENDING" && !inviteTypes.includes(n.type),
	);
}
