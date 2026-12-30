import type { MessageResponse } from "@/lib/schemas/messaging/message.schema";

/**
 * Joins history (oldest first) with live messages. A live message can also be in the
 * history page after a refetch, so it is dropped when its id is already listed.
 */
export function mergeChatMessages(
	history: MessageResponse[],
	live: MessageResponse[],
): MessageResponse[] {
	const seen = new Set(history.map((m) => m.id));
	const uniqueLive = live.filter((m) => {
		if (seen.has(m.id)) return false;
		seen.add(m.id);
		return true;
	});
	return [...history, ...uniqueLive];
}
