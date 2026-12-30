"use client";

import { Client } from "@stomp/stompjs";
import { useCallback, useEffect, useRef, useState } from "react";
import SockJS from "sockjs-client";
import { env } from "@/env";
import type { MessageResponse } from "@/lib/schemas/messaging/message.schema";
import { getStoredToken } from "@/lib/utils/token-storage";
import { useAuthStore } from "@/store/auth.store";

export function useChat(conversationId: string | null) {
	const [messages, setMessages] = useState<MessageResponse[]>([]);
	const client = useRef<Client | null>(null);
	const token = useAuthStore((s) => s.token);

	useEffect(() => {
		if (!conversationId || !token) return;

		const stompClient = new Client({
			webSocketFactory: () =>
				new SockJS(`${env.NEXT_PUBLIC_API_URL}/ws`) as WebSocket,
			connectHeaders: { Authorization: `Bearer ${token}` },
			// Runs before every (re)connect. The token is read again here because
			// renewSession() only updates localStorage, not the auth store.
			beforeConnect: (c) => {
				c.connectHeaders = {
					Authorization: `Bearer ${getStoredToken() ?? token}`,
				};
			},
			onConnect: () => {
				stompClient.subscribe(
					`/topic/conversation.${conversationId}`,
					(msg) => {
						const data: MessageResponse = JSON.parse(msg.body);
						setMessages((prev) => [...prev, data]);
					},
				);
			},
			onStompError: (frame) => {
				console.error("STOMP error", frame);
			},
		});

		stompClient.activate();
		client.current = stompClient;

		return () => {
			stompClient.deactivate();
			client.current = null;
		};
	}, [conversationId, token]);

	/** Returns false when the message could not be sent, so the caller keeps the text. */
	function sendMessage(content: string): boolean {
		if (!client.current?.connected || !conversationId) return false;
		client.current.publish({
			destination: `/app/chat/${conversationId}`,
			body: JSON.stringify({ content }),
		});
		return true;
	}

	// Stable identity: ChatThread lists it as an effect dependency.
	const resetMessages = useCallback(() => setMessages([]), []);

	return { messages, sendMessage, resetMessages };
}
