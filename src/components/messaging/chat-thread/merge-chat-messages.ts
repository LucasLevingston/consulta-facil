import type { MessageResponse } from "@/lib/schemas/messaging/message.schema";

/**
 * Joins history (oldest first) with live messages. Pages shift when new messages
 * arrive, so one message can show up twice in history; a live message can also be in
 * the history after a refetch. Each id is kept once, at its first position.
 */
export function mergeChatMessages(
	history: MessageResponse[],
	live: MessageResponse[],
): MessageResponse[] {
	const seen = new Set<string>();
	return [...history, ...live].filter((m) => {
		if (seen.has(m.id)) return false;
		seen.add(m.id);
		return true;
	});
}
