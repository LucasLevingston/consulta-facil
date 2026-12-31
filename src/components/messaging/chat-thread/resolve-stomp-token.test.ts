import { beforeEach, describe, expect, it, vi } from "vitest";

const { renewSession } = vi.hoisted(() => ({ renewSession: vi.fn() }));
vi.mock("@/config/renew-session", () => ({ renewSession }));

import { resolveStompToken } from "./resolve-stomp-token";

function jwtWithExp(exp: number) {
	return `${btoa('{"alg":"HS512"}')}.${btoa(JSON.stringify({ exp }))}.signature`;
}

const nowSeconds = Math.floor(Date.now() / 1000);
const validToken = jwtWithExp(nowSeconds + 3600);
const expiredToken = jwtWithExp(nowSeconds - 60);

describe("resolveStompToken", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		localStorage.clear();
	});

	it("usa o token guardado enquanto ele é válido, sem renovar", async () => {
		localStorage.setItem("authToken", validToken);
		await expect(resolveStompToken("fallback")).resolves.toBe(validToken);
		expect(renewSession).not.toHaveBeenCalled();
	});

	it("renova a sessão quando o token guardado expirou", async () => {
		localStorage.setItem("authToken", expiredToken);
		renewSession.mockResolvedValueOnce("token-novo");
		await expect(resolveStompToken("fallback")).resolves.toBe("token-novo");
		expect(renewSession).toHaveBeenCalledTimes(1);
	});

	it("mantém o token guardado quando a renovação falha", async () => {
		localStorage.setItem("authToken", expiredToken);
		renewSession.mockRejectedValueOnce(new Error("401"));
		await expect(resolveStompToken("fallback")).resolves.toBe(expiredToken);
	});

	it("usa o token recebido quando nada está guardado", async () => {
		await expect(resolveStompToken(validToken)).resolves.toBe(validToken);
	});
});
