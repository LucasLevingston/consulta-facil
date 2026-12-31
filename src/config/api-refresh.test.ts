import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useAuthStore } from "@/store/auth.store";
import { useUserStore } from "@/store/useUserStore";
import { api } from "./api";

type Reply = { status: number; data?: unknown };
type Handler = (url: string, auth: string | undefined) => Reply;

const originalAdapter = api.defaults.adapter;

function useServer(handler: Handler) {
	api.defaults.adapter = async (config: InternalAxiosRequestConfig) => {
		const auth = (config.headers as unknown as Record<string, string>)
			.Authorization;
		const reply = handler(config.url ?? "", auth);
		if (reply.status >= 400) {
			throw new AxiosError("request failed", "ERR_BAD_REQUEST", config, null, {
				status: reply.status,
				statusText: "",
				headers: {},
				config,
				data: reply.data ?? {},
			});
		}
		return {
			data: reply.data,
			status: reply.status,
			statusText: "OK",
			headers: {},
			config,
		};
	};
}

const refreshUrl = () => `${api.defaults.baseURL}/auth/refresh`;

describe("renovação de sessão no cliente HTTP", () => {
	beforeEach(() => {
		localStorage.clear();
		localStorage.setItem("authToken", "old");
		localStorage.setItem("refreshToken", "rt-1");
	});

	afterEach(() => {
		api.defaults.adapter = originalAdapter;
		vi.restoreAllMocks();
		localStorage.clear();
	});

	it("renova uma vez e repete a requisição com o novo token", async () => {
		useServer((_url, auth) =>
			auth === "Bearer new"
				? { status: 200, data: { ok: true } }
				: { status: 401 },
		);
		const post = vi.spyOn(axios, "post").mockResolvedValue({
			data: { token: "new", refreshToken: "rt-2" },
		});

		const response = await api.get("/patients");

		expect(response.data).toEqual({ ok: true });
		expect(post).toHaveBeenCalledTimes(1);
		expect(post).toHaveBeenCalledWith(refreshUrl(), { refreshToken: "rt-1" });
		expect(localStorage.getItem("authToken")).toBe("new");
		expect(localStorage.getItem("refreshToken")).toBe("rt-2");
	});

	it("requisições simultâneas compartilham uma única renovação", async () => {
		useServer((_url, auth) =>
			auth === "Bearer new"
				? { status: 200, data: { ok: true } }
				: { status: 401 },
		);
		const post = vi
			.spyOn(axios, "post")
			.mockImplementation(
				() =>
					new Promise((resolve) =>
						setTimeout(
							() => resolve({ data: { token: "new", refreshToken: "rt-2" } }),
							5,
						),
					),
			);

		const responses = await Promise.all([
			api.get("/a"),
			api.get("/b"),
			api.get("/c"),
		]);

		expect(responses.map((r) => r.data)).toEqual([
			{ ok: true },
			{ ok: true },
			{ ok: true },
		]);
		expect(post).toHaveBeenCalledTimes(1);
	});

	it("encerra a sessão local quando a renovação falha", async () => {
		useServer(() => ({ status: 401 }));
		vi.spyOn(axios, "post").mockRejectedValue(new Error("refresh revoked"));

		await expect(api.get("/patients")).rejects.toMatchObject({
			response: { status: 401 },
		});

		expect(localStorage.getItem("authToken")).toBeNull();
		expect(localStorage.getItem("refreshToken")).toBeNull();
	});

	it("outra aba já renovou o token: esta aba mantém a sessão", async () => {
		useServer((_url, auth) =>
			auth === "Bearer from-other-tab"
				? { status: 200, data: { ok: true } }
				: { status: 401 },
		);
		vi.spyOn(axios, "post").mockImplementation(async () => {
			localStorage.setItem("authToken", "from-other-tab");
			localStorage.setItem("refreshToken", "rt-2");
			throw new Error("refresh already used");
		});

		const response = await api.get("/patients");

		expect(response.data).toEqual({ ok: true });
		expect(localStorage.getItem("authToken")).toBe("from-other-tab");
		expect(localStorage.getItem("refreshToken")).toBe("rt-2");
	});

	it("um 401 sem renovação zera o estado de autenticação na memória", async () => {
		useAuthStore.setState({ token: "old", isAuthenticated: true });
		useUserStore.setState({ user: { id: "u-1" } as never, token: "old" });
		localStorage.removeItem("refreshToken");
		useServer(() => ({ status: 401 }));

		await expect(api.get("/patients")).rejects.toMatchObject({
			response: { status: 401 },
		});

		expect(useAuthStore.getState().isAuthenticated).toBe(false);
		expect(useAuthStore.getState().token).toBeNull();
		expect(useUserStore.getState().user).toBeNull();
	});

	it("não entra em laço: um 401 após a renovação é repassado sem nova renovação", async () => {
		useServer(() => ({ status: 401 }));
		const post = vi.spyOn(axios, "post").mockResolvedValue({
			data: { token: "new", refreshToken: "rt-2" },
		});

		await expect(api.get("/patients")).rejects.toMatchObject({
			response: { status: 401 },
		});

		expect(post).toHaveBeenCalledTimes(1);
		expect(localStorage.getItem("authToken")).toBeNull();
	});

	it("sem refresh token, não chama a renovação e encerra a sessão", async () => {
		localStorage.removeItem("refreshToken");
		useServer(() => ({ status: 401 }));
		const post = vi.spyOn(axios, "post");

		await expect(api.get("/patients")).rejects.toMatchObject({
			response: { status: 401 },
		});

		expect(post).not.toHaveBeenCalled();
		expect(localStorage.getItem("authToken")).toBeNull();
	});

	it("rotas de /auth não disparam renovação", async () => {
		useServer(() => ({ status: 401 }));
		const post = vi.spyOn(axios, "post");

		await expect(api.post("/auth/login", {})).rejects.toMatchObject({
			response: { status: 401 },
		});

		expect(post).not.toHaveBeenCalled();
	});
});
