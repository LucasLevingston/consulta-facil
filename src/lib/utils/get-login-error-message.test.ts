import { describe, expect, it } from "vitest";
import {
	LOGIN_INVALID_CREDENTIALS_MESSAGE,
	LOGIN_RATE_LIMITED_MESSAGE,
	LOGIN_UNAVAILABLE_MESSAGE,
} from "@/constants/login-messages";
import { getLoginErrorMessage } from "./get-login-error-message";

const httpError = (status: number) => ({ response: { status } });

describe("getLoginErrorMessage", () => {
	it("mantém a mensagem de credenciais para 401", () => {
		expect(getLoginErrorMessage(httpError(401))).toBe(
			"E-mail ou senha incorretos.",
		);
		expect(getLoginErrorMessage(httpError(401))).toBe(
			LOGIN_INVALID_CREDENTIALS_MESSAGE,
		);
	});

	it("informa limite de tentativas para 429", () => {
		expect(getLoginErrorMessage(httpError(429))).toBe(
			LOGIN_RATE_LIMITED_MESSAGE,
		);
	});

	it.each([500, 502, 503])(
		"não culpa a senha quando o servidor responde %i",
		(status) => {
			const message = getLoginErrorMessage(httpError(status));
			expect(message).toBe(LOGIN_UNAVAILABLE_MESSAGE);
			expect(message).not.toBe(LOGIN_INVALID_CREDENTIALS_MESSAGE);
		},
	);

	it("não culpa a senha quando não há resposta (falha de rede)", () => {
		const networkError = new Error("Network Error");
		expect(getLoginErrorMessage(networkError)).toBe(LOGIN_UNAVAILABLE_MESSAGE);
	});

	it.each([undefined, null, "boom", 42])(
		"usa a mensagem genérica para erro inesperado (%j)",
		(error) => {
			expect(getLoginErrorMessage(error)).toBe(LOGIN_UNAVAILABLE_MESSAGE);
		},
	);
});
