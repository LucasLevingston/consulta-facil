import type { MessagesPage } from "@/lib/api/conversations/conversations.api.types";
import type { MessageResponse } from "@/lib/schemas/messaging/message.schema";

/** Pages come newest first; the result is oldest first. */
export function flattenHistoryPages(
	pages: MessagesPage[] = [],
): MessageResponse[] {
	return pages
		.slice()
		.reverse()
		.flatMap((page) => [...page.content].reverse());
}
