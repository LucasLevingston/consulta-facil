import type { Page } from "@playwright/test";

/**
 * Resolves once the STOMP session of the page is up. Sending before that drops the message.
 * Call it before navigating to the chat page: the socket is opened while the page loads.
 */
export function stompConnected(page: Page): Promise<unknown> {
	return page
		.waitForEvent("websocket")
		.then((ws) =>
			ws.waitForEvent("framereceived", (frame) =>
				String(frame.payload).includes("CONNECTED"),
			),
		);
}
