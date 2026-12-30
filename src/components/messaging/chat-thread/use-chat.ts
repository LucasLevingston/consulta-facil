"use client";

import { Client } from "@stomp/stompjs";
import { useCallback, useEffect, useRef, useState } from "react";
import SockJS from "sockjs-client";
import { env } from "@/env";
import type { MessageResponse } from "@/lib/schemas/messaging/message.schema";
import { getStoredToken } from "@/lib/utils/token-storage";
import { useAuthStore } from "@/store/auth.store";

export function useChat(
	conversationId: string | null,
	options?: {
		onReconnect?: () => void;
		onSendError?: (content: string) => void;
	},
) {
	const [messages, setMessages] = useState<MessageResponse[]>([]);
	const client = useRef<Client | null>(null);
	const token = useAuthStore((s) => s.token);
	const onReconnectRef = useRef(options?.onReconnect);
	const onSendErrorRef = useRef(options?.onSendError);
	// Sent contents not yet echoed back by the topic; a STOMP ERROR means they were rejected.
	const pending = useRef<string[]>([]);

	useEffect(() => {
		onReconnectRef.current = options?.onReconnect;
		onSendErrorRef.current = options?.onSendError;
	});

	useEffect(() => {
		if (!conversationId || !token) return;

		let connectedBefore = false;
		pending.current = [];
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
				// Messages sent while the socket was down are not replayed: the caller
				// refetches the history so they show up.
				if (connectedBefore) onReconnectRef.current?.();
				connectedBefore = true;
				stompClient.subscribe(
					`/topic/conversation.${conversationId}`,
					(msg) => {
						const data: MessageResponse = JSON.parse(msg.body);
						const echoed = pending.current.indexOf(data.content);
						if (echoed >= 0) pending.current.splice(echoed, 1);
						setMessages((prev) => [...prev, data]);
					},
				);
			},
			onStompError: (frame) => {
				console.error("STOMP error", frame);
				// The server reports a rejected message only as an ERROR frame: hand back the last unsent text.
				const rejected = pending.current.at(-1);
				pending.current = [];
				if (rejected !== undefined) onSendErrorRef.current?.(rejected);
			},
		});

		stompClient.activate();
		client.current = stompClient;

		return () => {
			stompClient.deactivate();
			client.current = null;
		};
	}, [conversationId, token]);

	/** Returns false when the message could not be sent. A rejection by the server arrives later via onSendError. */
	function sendMessage(content: string): boolean {
		if (!client.current?.connected || !conversationId) return false;
		pending.current.push(content);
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
