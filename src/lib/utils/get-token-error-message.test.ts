import { describe, expect, it } from "vitest";
import {
	TOKEN_FLOW_RATE_LIMITED_MESSAGE,
	TOKEN_FLOW_UNAVAILABLE_MESSAGE,
} from "@/constants/token-flow-messages";
import { getTokenErrorMessage } from "./get-token-error-message";

const INVALID = "Link inválido ou expirado.";
const httpError = (status: number) => ({ response: { status } });

describe("getTokenErrorMessage", () => {
	it.each([400, 401, 403, 404, 410])(
		"usa a mensagem de link inválido para %i",
		(status) => {
			expect(getTokenErrorMessage(httpError(status), INVALID)).toBe(INVALID);
		},
	);

	it("usa a mensagem de limite para 429", () => {
		expect(getTokenErrorMessage(httpError(429), INVALID)).toBe(
			TOKEN_FLOW_RATE_LIMITED_MESSAGE,
		);
	});

	it.each([500, 502, 503])(
		"não culpa o link quando o servidor responde %i",
		(status) => {
			expect(getTokenErrorMessage(httpError(status), INVALID)).toBe(
				TOKEN_FLOW_UNAVAILABLE_MESSAGE,
			);
		},
	);

	it("não culpa o link quando não há resposta", () => {
		expect(getTokenErrorMessage(new Error("Network Error"), INVALID)).toBe(
			TOKEN_FLOW_UNAVAILABLE_MESSAGE,
		);
	});
});
