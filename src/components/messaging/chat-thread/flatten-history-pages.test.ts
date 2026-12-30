import { describe, expect, it } from "vitest";
import type { MessageResponse } from "@/lib/schemas/messaging/message.schema";
import { flattenHistoryPages } from "./flatten-history-pages";

function msg(id: string): MessageResponse {
	return {
		id,
		senderId: "u-1",
		senderName: "Maria",
		content: id,
		sentAt: "2026-07-04T10:00:00Z",
		isRead: false,
	};
}

describe("flattenHistoryPages", () => {
	it("puts the older page before the newer one, each oldest first", () => {
		// Server pages are newest first: page 0 holds m5..m4, page 1 holds m3..m2.
		const pages = [
			{
				number: 0,
				totalPages: 2,
				totalElements: 5,
				content: [msg("m5"), msg("m4")],
			},
			{
				number: 1,
				totalPages: 2,
				totalElements: 5,
				content: [msg("m3"), msg("m2")],
			},
		];
		expect(flattenHistoryPages(pages).map((m) => m.id)).toEqual([
			"m2",
			"m3",
			"m4",
			"m5",
		]);
	});

	it("returns an empty list when there are no pages", () => {
		expect(flattenHistoryPages(undefined)).toEqual([]);
	});
});
