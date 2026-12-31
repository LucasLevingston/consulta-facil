import { describe, expect, it } from "vitest";
import type { MessageResponse } from "@/lib/schemas/messaging/message.schema";
import { mergeChatMessages } from "./merge-chat-messages";

function msg(id: string, content = id): MessageResponse {
	return {
		id,
		senderId: "u-1",
		senderName: "Maria",
		content,
		sentAt: "2026-07-04T10:00:00Z",
		isRead: false,
	};
}

describe("mergeChatMessages", () => {
	it("keeps history first and appends live messages", () => {
		const result = mergeChatMessages([msg("a"), msg("b")], [msg("c")]);
		expect(result.map((m) => m.id)).toEqual(["a", "b", "c"]);
	});

	it("drops a live message that a refetched history page already contains", () => {
		const result = mergeChatMessages([msg("a"), msg("b")], [msg("b")]);
		expect(result.map((m) => m.id)).toEqual(["a", "b"]);
	});

	it("drops repeated live messages with the same id", () => {
		const result = mergeChatMessages([], [msg("x"), msg("x"), msg("y")]);
		expect(result.map((m) => m.id)).toEqual(["x", "y"]);
	});

	it("returns an empty list when there are no messages", () => {
		expect(mergeChatMessages([], [])).toEqual([]);
	});

	it("drops a message repeated inside the history itself", () => {
		const result = mergeChatMessages([msg("a"), msg("b"), msg("a")], []);
		expect(result.map((m) => m.id)).toEqual(["a", "b"]);
	});
});
