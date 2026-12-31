import { describe, expect, it } from "vitest";
import { isTokenExpired } from "./is-token-expired";

const NOW = 1_800_000_000_000;
const nowSeconds = NOW / 1000;

function jwtWithPayload(payload: object) {
	return `${btoa('{"alg":"HS512"}')}.${btoa(JSON.stringify(payload))}.signature`;
}

describe("isTokenExpired", () => {
	it("é falso enquanto o token ainda está longe do vencimento", () => {
		expect(
			isTokenExpired(jwtWithPayload({ exp: nowSeconds + 3600 }), NOW),
		).toBe(false);
	});

	it("é verdadeiro depois do vencimento", () => {
		expect(isTokenExpired(jwtWithPayload({ exp: nowSeconds - 1 }), NOW)).toBe(
			true,
		);
	});

	it("é verdadeiro dentro da margem antes do vencimento", () => {
		expect(isTokenExpired(jwtWithPayload({ exp: nowSeconds + 10 }), NOW)).toBe(
			true,
		);
	});

	it("é verdadeiro quando o token não tem exp", () => {
		expect(isTokenExpired(jwtWithPayload({ sub: "u-1" }), NOW)).toBe(true);
	});

	it("é verdadeiro quando o token não pode ser lido", () => {
		expect(isTokenExpired("nao-e-jwt", NOW)).toBe(true);
	});
});
