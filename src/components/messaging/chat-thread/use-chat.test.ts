import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const {
	mockClientCtor,
	mockActivate,
	mockDeactivate,
	mockSubscribe,
	mockPublish,
	mockSockJs,
	clientState,
} = vi.hoisted(() => {
	return {
		mockClientCtor: vi.fn(),
		mockActivate: vi.fn(),
		mockDeactivate: vi.fn(),
		mockSubscribe: vi.fn(),
		mockPublish: vi.fn(),
		mockSockJs: vi.fn(),
		clientState: { connected: false },
	};
});

vi.mock("@stomp/stompjs", () => ({
	Client: vi.fn().mockImplementation(function MockClient(config: unknown) {
		mockClientCtor(config);
		return {
			activate: mockActivate,
			deactivate: mockDeactivate,
			subscribe: mockSubscribe,
			publish: mockPublish,
			get connected() {
				return clientState.connected;
			},
		};
	}),
}));

vi.mock("sockjs-client", () => ({
	default: mockSockJs,
}));

vi.mock("@/store/auth.store", () => ({
	useAuthStore: vi.fn(),
}));

const { renewSession } = vi.hoisted(() => ({ renewSession: vi.fn() }));
vi.mock("@/config/renew-session", () => ({ renewSession }));

function jwtWithExp(exp: number) {
	return `${btoa('{"alg":"HS512"}')}.${btoa(JSON.stringify({ exp }))}.signature`;
}
const nowSeconds = Math.floor(Date.now() / 1000);
const validToken = jwtWithExp(nowSeconds + 3600);
const expiredToken = jwtWithExp(nowSeconds - 60);

import { useAuthStore } from "@/store/auth.store";
import { useChat } from "./use-chat";

const mockUseAuthStore = vi.mocked(useAuthStore);

const message = {
	id: "m-1",
	senderId: "u-1",
	senderName: "Maria",
	content: "Olá!",
	sentAt: "2026-07-04T10:00:00Z",
	isRead: false,
};

describe("useChat", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		clientState.connected = false;
		mockUseAuthStore.mockImplementation(
			(selector: (state: { token: string | null }) => unknown) =>
				selector({ token: "token-abc" }),
		);
	});

	it("não cria conexão STOMP quando conversationId é nulo", () => {
		renderHook(() => useChat(null));
		expect(mockClientCtor).not.toHaveBeenCalled();
		expect(mockActivate).not.toHaveBeenCalled();
	});

	it("não cria conexão STOMP quando não há token", () => {
		mockUseAuthStore.mockImplementation(
			(selector: (state: { token: string | null }) => unknown) =>
				selector({ token: null }),
		);
		renderHook(() => useChat("conv-1"));
		expect(mockClientCtor).not.toHaveBeenCalled();
	});

	it("ativa o cliente STOMP com header de autorização quando conversationId e token existem", () => {
		renderHook(() => useChat("conv-1"));

		expect(mockClientCtor).toHaveBeenCalledTimes(1);
		const config = mockClientCtor.mock.calls[0][0];
		expect(config.connectHeaders).toEqual({
			Authorization: "Bearer token-abc",
		});
		expect(mockActivate).toHaveBeenCalledTimes(1);
	});

	it("webSocketFactory cria uma conexão SockJS apontando para o endpoint /ws", () => {
		renderHook(() => useChat("conv-1"));

		const config = mockClientCtor.mock.calls[0][0];
		config.webSocketFactory();
		expect(mockSockJs).toHaveBeenCalledWith(expect.stringContaining("/ws"));
	});

	it("assina o tópico da conversa e acumula mensagens recebidas", () => {
		const { result } = renderHook(() => useChat("conv-1"));
		const config = mockClientCtor.mock.calls[0][0];

		act(() => {
			config.onConnect();
		});

		expect(mockSubscribe).toHaveBeenCalledWith(
			"/topic/conversation.conv-1",
			expect.any(Function),
		);

		const subscribeCallback = mockSubscribe.mock.calls[0][1];
		act(() => {
			subscribeCallback({ body: JSON.stringify(message) });
		});

		expect(result.current.messages).toEqual([message]);
	});

	it("envia mensagem via publish quando o cliente está conectado", () => {
		clientState.connected = true;
		const { result } = renderHook(() => useChat("conv-1"));

		act(() => {
			result.current.sendMessage("Oi, tudo bem?");
		});

		expect(mockPublish).toHaveBeenCalledWith({
			destination: "/app/chat/conv-1",
			body: JSON.stringify({ content: "Oi, tudo bem?" }),
		});
	});

	it("não envia mensagem quando o cliente não está conectado", () => {
		clientState.connected = false;
		const { result } = renderHook(() => useChat("conv-1"));

		act(() => {
			result.current.sendMessage("Oi");
		});

		expect(mockPublish).not.toHaveBeenCalled();
	});

	it("resetMessages limpa o histórico de mensagens", () => {
		const { result } = renderHook(() => useChat("conv-1"));
		const config = mockClientCtor.mock.calls[0][0];

		act(() => {
			config.onConnect();
		});
		const subscribeCallback = mockSubscribe.mock.calls[0][1];
		act(() => {
			subscribeCallback({ body: JSON.stringify(message) });
		});
		expect(result.current.messages).toHaveLength(1);

		act(() => {
			result.current.resetMessages();
		});
		expect(result.current.messages).toEqual([]);
	});

	it("usa o token guardado ao reconectar enquanto ele é válido", async () => {
		localStorage.setItem("authToken", validToken);
		renderHook(() => useChat("conv-1"));
		const config = mockClientCtor.mock.calls[0][0];
		const fakeClient = { connectHeaders: {} as Record<string, string> };

		await config.beforeConnect(fakeClient);

		expect(fakeClient.connectHeaders).toEqual({
			Authorization: `Bearer ${validToken}`,
		});
		expect(renewSession).not.toHaveBeenCalled();
		localStorage.removeItem("authToken");
	});

	it("renova o token expirado antes de reconectar", async () => {
		localStorage.setItem("authToken", expiredToken);
		renewSession.mockResolvedValueOnce("token-renovado");
		renderHook(() => useChat("conv-1"));
		const config = mockClientCtor.mock.calls[0][0];
		const fakeClient = { connectHeaders: {} as Record<string, string> };

		await config.beforeConnect(fakeClient);

		expect(renewSession).toHaveBeenCalledTimes(1);
		expect(fakeClient.connectHeaders).toEqual({
			Authorization: "Bearer token-renovado",
		});
		localStorage.removeItem("authToken");
	});

	it("desativa o cliente STOMP ao desmontar", () => {
		const { unmount } = renderHook(() => useChat("conv-1"));
		unmount();
		expect(mockDeactivate).toHaveBeenCalledTimes(1);
	});

	it("não chama onReconnect na primeira conexão", () => {
		const onReconnect = vi.fn();
		renderHook(() => useChat("conv-1", { onReconnect }));
		const config = mockClientCtor.mock.calls[0][0];

		act(() => {
			config.onConnect();
		});

		expect(onReconnect).not.toHaveBeenCalled();
	});

	it("chama onReconnect e reassina o tópico ao reconectar", () => {
		const onReconnect = vi.fn();
		renderHook(() => useChat("conv-1", { onReconnect }));
		const config = mockClientCtor.mock.calls[0][0];

		act(() => {
			config.onConnect();
			config.onConnect();
		});

		expect(onReconnect).toHaveBeenCalledTimes(1);
		expect(mockSubscribe).toHaveBeenCalledTimes(2);
	});

	it("usa a versão mais recente do onReconnect sem reconectar o socket", () => {
		const first = vi.fn();
		const second = vi.fn();
		const { rerender } = renderHook(
			({ cb }: { cb: () => void }) => useChat("conv-1", { onReconnect: cb }),
			{ initialProps: { cb: first } },
		);
		rerender({ cb: second });
		const config = mockClientCtor.mock.calls[0][0];

		act(() => {
			config.onConnect();
			config.onConnect();
		});

		expect(mockActivate).toHaveBeenCalledTimes(1);
		expect(first).not.toHaveBeenCalled();
		expect(second).toHaveBeenCalledTimes(1);
	});
	it("devolve o texto ao chamar onSendError quando o servidor rejeita a mensagem", () => {
		clientState.connected = true;
		const onSendError = vi.fn();
		const { result } = renderHook(() => useChat("conv-1", { onSendError }));
		act(() => {
			result.current.sendMessage("Oi, tudo bem?");
		});

		const config = mockClientCtor.mock.calls[0][0];
		act(() => {
			config.onStompError({ headers: { message: "recusada" } });
		});

		expect(onSendError).toHaveBeenCalledWith(["Oi, tudo bem?"]);
	});

	it("não devolve o texto quando a mensagem foi ecoada pelo tópico", () => {
		clientState.connected = true;
		const onSendError = vi.fn();
		const { result } = renderHook(() => useChat("conv-1", { onSendError }));
		const config = mockClientCtor.mock.calls[0][0];
		act(() => {
			config.onConnect();
			result.current.sendMessage("Oi");
		});
		const subscribeCallback = mockSubscribe.mock.calls[0][1];
		act(() => {
			subscribeCallback({
				body: JSON.stringify({ ...message, content: "Oi" }),
			});
		});

		act(() => {
			config.onStompError({ headers: { message: "outro erro" } });
		});

		expect(onSendError).not.toHaveBeenCalled();
	});
	it("devolve todas as mensagens pendentes quando o servidor rejeita", () => {
		clientState.connected = true;
		const onSendError = vi.fn();
		const { result } = renderHook(() => useChat("conv-1", { onSendError }));
		act(() => {
			result.current.sendMessage("primeira");
			result.current.sendMessage("segunda");
		});

		const config = mockClientCtor.mock.calls[0][0];
		act(() => {
			config.onStompError({ headers: { message: "recusada" } });
		});

		expect(onSendError).toHaveBeenCalledTimes(1);
		expect(onSendError).toHaveBeenCalledWith(["primeira", "segunda"]);
	});
});
